import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertDemoRequestSchema, insertNewsletterSchema, insertContactSchema, insertEnquirySchema, insertEliWaitlistSchema, insertPshLeadSchema } from "@shared/schema";
import nodemailer from "nodemailer";
import { z } from "zod";
import { createHmac } from "crypto";

function escapeHtml(str: string): string {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

const consultationRateLimit = new Map<string, number[]>();

function generateEliToken(email: string): string {
  const secret = process.env.SESSION_SECRET || process.env.ELI_MASTER_PASSWORD || "eli-fallback-secret";
  const payload = `${email}:${Date.now()}`;
  const sig = createHmac("sha256", secret).update(payload).digest("hex").slice(0, 16);
  return Buffer.from(`${payload}:${sig}`).toString("base64");
}

function verifyEliToken(token: string): { valid: boolean; email?: string } {
  try {
    const decoded = Buffer.from(token, "base64").toString();
    const parts = decoded.split(":");
    if (parts.length < 3) return { valid: false };
    const sig = parts.pop()!;
    const payload = parts.join(":");
    const secret = process.env.SESSION_SECRET || process.env.ELI_MASTER_PASSWORD || "eli-fallback-secret";
    const expected = createHmac("sha256", secret).update(payload).digest("hex").slice(0, 16);
    if (sig !== expected) return { valid: false };
    const email = parts[0];
    return { valid: true, email };
  } catch {
    return { valid: false };
  }
}

const ogImageCache = new Map<string, { imageUrl: string | null; fetchedAt: number }>();
const OG_CACHE_TTL = 7 * 24 * 60 * 60 * 1000;
const activeFetches = new Map<string, Promise<string | null>>();

async function fetchOgImage(url: string): Promise<string | null> {
  const cached = ogImageCache.get(url);
  if (cached && Date.now() - cached.fetchedAt < OG_CACHE_TTL) {
    return cached.imageUrl;
  }

  const existing = activeFetches.get(url);
  if (existing) return existing;

  const fetchPromise = (async () => {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 5000);
      const response = await fetch(url, {
        signal: controller.signal,
        headers: {
          "User-Agent": "Mozilla/5.0 (compatible; EverperformBot/1.0)",
          "Accept": "text/html",
        },
        redirect: "follow",
      });
      clearTimeout(timeout);

      if (!response.ok) {
        ogImageCache.set(url, { imageUrl: null, fetchedAt: Date.now() });
        return null;
      }

      const html = await response.text();
      const ogMatch = html.match(/<meta[^>]*property=["']og:image["'][^>]*content=["']([^"']+)["']/i)
        || html.match(/<meta[^>]*content=["']([^"']+)["'][^>]*property=["']og:image["']/i);
      
      let imageUrl = ogMatch ? ogMatch[1] : null;
      
      if (!imageUrl) {
        const twitterMatch = html.match(/<meta[^>]*name=["']twitter:image["'][^>]*content=["']([^"']+)["']/i)
          || html.match(/<meta[^>]*content=["']([^"']+)["'][^>]*name=["']twitter:image["']/i);
        imageUrl = twitterMatch ? twitterMatch[1] : null;
      }

      if (imageUrl && imageUrl.startsWith("/")) {
        const urlObj = new URL(url);
        imageUrl = `${urlObj.origin}${imageUrl}`;
      }

      ogImageCache.set(url, { imageUrl, fetchedAt: Date.now() });
      return imageUrl;
    } catch {
      ogImageCache.set(url, { imageUrl: null, fetchedAt: Date.now() });
      return null;
    } finally {
      activeFetches.delete(url);
    }
  })();

  activeFetches.set(url, fetchPromise);
  return fetchPromise;
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Demo request submission
  app.post("/api/demo-request", async (req, res) => {
    try {
      const validatedData = insertDemoRequestSchema.parse(req.body);
      const demoRequest = await storage.createDemoRequest(validatedData);
      res.status(201).json({ success: true, id: demoRequest.id });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          success: false, 
          error: "Validation failed", 
          details: error.errors 
        });
      } else {
        console.error("Demo request error:", error);
        res.status(500).json({ success: false, error: "Internal server error" });
      }
    }
  });

  // Newsletter subscription
  app.post("/api/newsletter", async (req, res) => {
    try {
      const validatedData = insertNewsletterSchema.parse(req.body);
      const subscription = await storage.createNewsletterSubscription(validatedData);
      res.status(201).json({ success: true, id: subscription.id });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          success: false, 
          error: "Invalid email address", 
          details: error.errors 
        });
      } else {
        console.error("Newsletter subscription error:", error);
        res.status(500).json({ success: false, error: "Internal server error" });
      }
    }
  });

  // Contact form submission
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactSchema.parse(req.body);
      const contact = await storage.createContactSubmission(validatedData);
      res.status(201).json({ success: true, id: contact.id });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          success: false, 
          error: "Validation failed", 
          details: error.errors 
        });
      } else {
        console.error("Contact submission error:", error);
        res.status(500).json({ success: false, error: "Internal server error" });
      }
    }
  });

  // Footer enquiry submission - stores locally and forwards to HubSpot
  app.post("/api/enquiry", async (req, res) => {
    try {
      const validatedData = insertEnquirySchema.parse(req.body);
      const enquiry = await storage.createEnquiry(validatedData);

      const portalId = process.env.VITE_HUBSPOT_PORTAL_ID;
      const formGuid = process.env.VITE_HUBSPOT_FORM_GUID;
      const region = process.env.VITE_HUBSPOT_REGION || "ap1";

      if (portalId && formGuid) {
        const enquiryTypeMap: Record<string, string> = {
          careers: "careers_enquiry",
          press: "press_enquiry",
          partners: "partner_enquiry",
          contact: "contact_enquiry",
          security: "security_enquiry",
        };

        const hubspotFields: Array<{ name: string; value: string }> = [
          { name: "firstname", value: validatedData.name },
          { name: "email", value: validatedData.email },
          { name: "message", value: validatedData.message },
          { name: "enquiry_type", value: enquiryTypeMap[validatedData.enquiryType] || validatedData.enquiryType },
        ];

        hubspotFields.push({ name: "company", value: validatedData.company || "" });

        const hubspotUrl = `https://api.hsforms.com/submissions/v3/integration/submit/${portalId}/${formGuid}`;

        try {
          const hsRes = await fetch(hubspotUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              fields: hubspotFields,
              context: {
                pageUri: req.headers.referer || "https://everperform.com",
                pageName: "Everperform Website",
              },
            }),
          });

          if (!hsRes.ok) {
            const hsBody = await hsRes.text();
            console.error("HubSpot submission failed:", hsRes.status, hsBody);
          }
        } catch (hsErr) {
          console.error("HubSpot submission error:", hsErr);
        }
      }

      res.status(201).json({ success: true, id: enquiry.id });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          success: false, 
          error: "Validation failed", 
          details: error.errors 
        });
      } else {
        console.error("Enquiry submission error:", error);
        res.status(500).json({ success: false, error: "Internal server error" });
      }
    }
  });

  // Eli waitlist registration
  app.post("/api/eli-waitlist", async (req, res) => {
    try {
      const validatedData = insertEliWaitlistSchema.parse(req.body);
      const entry = await storage.createEliWaitlistEntry(validatedData);

      const notifyEmail = "wade.keenan@everperform.com";
      try {
        const transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST || "smtp.gmail.com",
          port: parseInt(process.env.SMTP_PORT || "587"),
          secure: false,
          auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
          },
        });

        if (process.env.SMTP_USER && process.env.SMTP_PASS) {
          await transporter.sendMail({
            from: process.env.SMTP_USER,
            to: notifyEmail,
            subject: `Eli Waitlist: ${validatedData.name} registered`,
            text: `New Eli waitlist registration:\n\nName: ${validatedData.name}\nEmail: ${validatedData.email}\nCompany: ${validatedData.company || "Not provided"}\nDate: ${new Date().toISOString()}`,
            html: `<h2>New Eli Waitlist Registration</h2><p><strong>Name:</strong> ${validatedData.name}</p><p><strong>Email:</strong> ${validatedData.email}</p><p><strong>Company:</strong> ${validatedData.company || "Not provided"}</p><p><strong>Date:</strong> ${new Date().toISOString()}</p>`,
          });
        }
      } catch (emailErr) {
        console.error("Email notification error:", emailErr);
      }

      res.status(201).json({ success: true, id: entry.id });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          success: false, 
          error: "Validation failed", 
          details: error.errors 
        });
      } else {
        console.error("Eli waitlist error:", error);
        res.status(500).json({ success: false, error: "Internal server error" });
      }
    }
  });

  // PSH lead capture (offer landing pages)
  app.post("/api/psh-lead", async (req, res) => {
    try {
      const validatedData = insertPshLeadSchema.parse(req.body);
      const lead = await storage.createPshLead(validatedData);

      const notifyEmail = "simon.thomson@everperform.com";
      try {
        const transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST || "smtp.gmail.com",
          port: parseInt(process.env.SMTP_PORT || "587"),
          secure: false,
          auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
          },
        });

        if (process.env.SMTP_USER && process.env.SMTP_PASS) {
          await transporter.sendMail({
            from: process.env.SMTP_USER,
            to: notifyEmail,
            subject: `PSH Lead: ${validatedData.firstName} (${validatedData.email})`,
            text: `New PSH assessment lead:\n\nName: ${validatedData.firstName}\nEmail: ${validatedData.email}\nSource: ${validatedData.source || "PSHaccounting"}\nDate: ${new Date().toISOString()}`,
            html: `<h2>New PSH Assessment Lead</h2><p><strong>Name:</strong> ${validatedData.firstName}</p><p><strong>Email:</strong> ${validatedData.email}</p><p><strong>Source:</strong> ${validatedData.source || "PSHaccounting"}</p><p><strong>Date:</strong> ${new Date().toISOString()}</p>`,
          });
        }
      } catch (emailErr) {
        console.error("PSH lead email notification error:", emailErr);
      }

      res.status(201).json({
        success: true,
        id: lead.id,
        message: "Thank you — we'll be in touch within 24 hours.",
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({
          success: false,
          error: "Validation failed",
          details: error.errors,
        });
      } else {
        console.error("PSH lead error:", error);
        res.status(500).json({ success: false, error: "Internal server error" });
      }
    }
  });

  // Partner consultation request
  app.post("/api/consultation-request", async (req, res) => {
    try {
      const schema = z.object({
        firstName: z.string().min(1, "First name is required"),
        lastName: z.string().min(1, "Last name is required"),
        organisation: z.string().min(1, "Organisation is required"),
        role: z.string().min(1, "Role is required"),
        email: z.string().email("Valid work email is required"),
        focusArea: z.string().min(1, "Please select a focus area"),
        message: z.string().optional(),
        source: z.string().optional(),
      });

      const data = schema.parse(req.body);

      const ip = req.ip || "unknown";
      const now = Date.now();
      const windowMs = 60 * 60 * 1000;
      const maxPerWindow = 5;
      const timestamps = (consultationRateLimit.get(ip) || []).filter(t => now - t < windowMs);
      if (timestamps.length >= maxPerWindow) {
        res.status(429).json({ success: false, error: "Too many requests. Please try again later." });
        return;
      }
      timestamps.push(now);
      consultationRateLimit.set(ip, timestamps);

      const notifyEmail = "sales@everperform.com";
      try {
        const transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST || "smtp.gmail.com",
          port: parseInt(process.env.SMTP_PORT || "587"),
          secure: false,
          auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
          },
        });

        if (process.env.SMTP_USER && process.env.SMTP_PASS) {
          const eName = escapeHtml(`${data.firstName} ${data.lastName}`);
          const eOrg = escapeHtml(data.organisation);
          const eRole = escapeHtml(data.role);
          const eEmail = escapeHtml(data.email);
          const eFocus = escapeHtml(data.focusArea);
          const eMsg = data.message ? escapeHtml(data.message) : "<em>None</em>";
          const eSource = escapeHtml(data.source || "Partner page");

          await transporter.sendMail({
            from: process.env.SMTP_USER,
            to: notifyEmail,
            replyTo: data.email,
            subject: `Consultation Request: ${data.firstName} ${data.lastName} — ${data.organisation}`,
            text: `New consultation request:\n\nName: ${data.firstName} ${data.lastName}\nOrganisation: ${data.organisation}\nRole: ${data.role}\nEmail: ${data.email}\nFocus Area: ${data.focusArea}\nAdditional Notes: ${data.message || "None"}\nSource: ${data.source || "Partner page"}\nDate: ${new Date().toISOString()}`,
            html: `<h2>New Consultation Request</h2>
              <table style="border-collapse:collapse;width:100%;max-width:600px;">
                <tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Name</td><td style="padding:8px;border-bottom:1px solid #eee;">${eName}</td></tr>
                <tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Organisation</td><td style="padding:8px;border-bottom:1px solid #eee;">${eOrg}</td></tr>
                <tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Role</td><td style="padding:8px;border-bottom:1px solid #eee;">${eRole}</td></tr>
                <tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Email</td><td style="padding:8px;border-bottom:1px solid #eee;"><a href="mailto:${eEmail}">${eEmail}</a></td></tr>
                <tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Focus Area</td><td style="padding:8px;border-bottom:1px solid #eee;">${eFocus}</td></tr>
                <tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Additional Notes</td><td style="padding:8px;border-bottom:1px solid #eee;">${eMsg}</td></tr>
                <tr><td style="padding:8px;font-weight:bold;">Source</td><td style="padding:8px;">${eSource}</td></tr>
              </table>
              <p style="color:#888;font-size:12px;margin-top:16px;">Submitted: ${new Date().toISOString()}</p>`,
          });
        }
      } catch (emailErr) {
        console.error("Consultation email notification error:", emailErr);
      }

      res.status(200).json({ success: true, message: "Thank you — we'll be in touch within one business day." });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ success: false, error: "Validation failed", details: error.errors });
      } else {
        console.error("Consultation request error:", error);
        res.status(500).json({ success: false, error: "Internal server error" });
      }
    }
  });

  // Eli access code verification
  app.post("/api/eli-access", async (req, res) => {
    try {
      const schema = z.object({
        code: z.string().min(1),
        email: z.string().email("Invalid email format"),
      });
      const parsed = schema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ success: false, error: "Valid email and code are required" });
      }
      const { code, email } = parsed.data;

      const accessCode = await storage.getEliAccessCodeByCode(code);
      if (!accessCode) {
        return res.json({ success: false, error: "Invalid access code" });
      }

      await storage.createEliAccessLog({
        codeId: accessCode.id,
        codeValue: accessCode.code,
        email,
      });

      const token = generateEliToken(email);
      res.json({ success: true, token, isAdmin: accessCode.label === "Admin" });
    } catch (error) {
      console.error("Eli access error:", error);
      res.status(500).json({ success: false, error: "Internal server error" });
    }
  });

  // Eli token verification
  app.post("/api/eli-verify-token", async (req, res) => {
    const { token } = req.body as { token: string };
    if (!token) return res.json({ valid: false });
    const result = verifyEliToken(token);
    if (!result.valid) return res.json({ valid: false });

    if (result.email) {
      try {
        await storage.createEliAccessLog({
          codeId: "token-return",
          codeValue: "Returning visit",
          email: result.email,
        });
      } catch {}
    }

    res.json({ valid: true });
  });

  // Eli admin - verify master password
  app.post("/api/eli-admin/verify", async (req, res) => {
    const { masterPassword } = req.body as { masterPassword: string };
    const expected = process.env.ELI_MASTER_PASSWORD;
    if (!expected || masterPassword !== expected) {
      return res.status(401).json({ success: false, error: "Invalid master password" });
    }
    res.json({ success: true });
  });

  // Middleware to check master password header
  const requireMasterPassword = (req: any, res: any, next: any) => {
    const masterPassword = req.headers["x-master-password"] as string;
    const expected = process.env.ELI_MASTER_PASSWORD;
    if (!expected || masterPassword !== expected) {
      return res.status(401).json({ success: false, error: "Unauthorized" });
    }
    next();
  };

  // Eli admin - get all access codes
  app.get("/api/eli-admin/codes", requireMasterPassword, async (_req, res) => {
    try {
      const codes = await storage.getEliAccessCodes();
      res.json(codes);
    } catch (error) {
      console.error("Eli admin codes error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Eli admin - create access code
  app.post("/api/eli-admin/codes", requireMasterPassword, async (req, res) => {
    try {
      const { code, label } = req.body as { code: string; label?: string };
      if (!code) {
        return res.status(400).json({ error: "Code is required" });
      }
      const accessCode = await storage.createEliAccessCode({ code, label: label || null, isActive: true });
      res.json(accessCode);
    } catch (error: any) {
      console.error("Eli admin create code error:", error);
      res.status(400).json({ error: error.message || "Failed to create code" });
    }
  });

  // Eli admin - update access code
  app.put("/api/eli-admin/codes/:id", requireMasterPassword, async (req, res) => {
    try {
      const { id } = req.params;
      const updates = req.body as Partial<{ code: string; label: string; isActive: boolean }>;
      const updated = await storage.updateEliAccessCode(id, updates);
      if (!updated) {
        return res.status(404).json({ error: "Code not found" });
      }
      res.json(updated);
    } catch (error) {
      console.error("Eli admin update code error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Eli admin - delete access code
  app.delete("/api/eli-admin/codes/:id", requireMasterPassword, async (req, res) => {
    try {
      const { id } = req.params;
      const deleted = await storage.deleteEliAccessCode(id);
      if (!deleted) {
        return res.status(404).json({ error: "Code not found" });
      }
      res.json({ success: true });
    } catch (error) {
      console.error("Eli admin delete code error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Eli admin - get access logs
  app.get("/api/eli-admin/logs", requireMasterPassword, async (_req, res) => {
    try {
      const logs = await storage.getEliAccessLogs();
      res.json(logs);
    } catch (error) {
      console.error("Eli admin logs error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.get("/api/eli-admin/waitlist", requireMasterPassword, async (_req, res) => {
    try {
      const entries = await storage.getEliWaitlistEntries();
      res.json(entries);
    } catch (error) {
      console.error("Eli admin waitlist error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Sitemap generation
  app.get("/sitemap.xml", (req, res) => {
    const baseUrl = "https://everperform.com";
    
    const routes = [
      { path: "/", priority: "1.0", changefreq: "weekly" },
      { path: "/pricing", priority: "0.8", changefreq: "monthly" },
      { path: "/solutions", priority: "0.8", changefreq: "monthly" },
      { path: "/resources", priority: "0.7", changefreq: "weekly" },
      { path: "/industries", priority: "0.8", changefreq: "monthly" },
      { path: "/partners", priority: "0.7", changefreq: "monthly" },
      { path: "/about", priority: "0.6", changefreq: "monthly" },
      { path: "/demo", priority: "0.9", changefreq: "monthly" },
      { path: "/ai-studio", priority: "0.8", changefreq: "monthly" },
      { path: "/industry-benchmarks", priority: "0.7", changefreq: "monthly" },
      { path: "/development", priority: "0.7", changefreq: "monthly" },
      { path: "/discover", priority: "0.8", changefreq: "monthly" },
      { path: "/implementation-journey", priority: "0.7", changefreq: "monthly" },
      { path: "/workforce-insights", priority: "0.7", changefreq: "monthly" },
      { path: "/performance-intelligence", priority: "0.7", changefreq: "monthly" },
      { path: "/product", priority: "0.8", changefreq: "monthly" },
    ];

    const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map(route => `  <url>
    <loc>${baseUrl}${route.path}</loc>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`).join("\n")}
</urlset>`;

    res.setHeader("Content-Type", "application/xml");
    res.send(sitemapXml);
  });

  app.post("/api/og-images", async (req, res) => {
    try {
      const { urls } = req.body as { urls: string[] };
      if (!Array.isArray(urls) || urls.length === 0) {
        return res.status(400).json({ error: "urls array required" });
      }

      const limitedUrls = urls.slice(0, 50).filter((u: string) => {
        try {
          const parsed = new URL(u);
          return parsed.protocol === "https:" || parsed.protocol === "http:";
        } catch {
          return false;
        }
      });
      const results: Record<string, string | null> = {};

      await Promise.all(
        limitedUrls.map(async (url: string) => {
          results[url] = await fetchOgImage(url);
        })
      );

      res.json(results);
    } catch (error) {
      console.error("OG image fetch error:", error);
      res.status(500).json({ error: "Failed to fetch images" });
    }
  });

  // Robots.txt generation
  app.get("/robots.txt", (req, res) => {
    const robotsTxt = `User-agent: *
Allow: /
Sitemap: https://everperform.com/sitemap.xml`;

    res.setHeader("Content-Type", "text/plain");
    res.send(robotsTxt);
  });

  return httpServer;
}
