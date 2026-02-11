import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertDemoRequestSchema, insertNewsletterSchema, insertContactSchema, insertEnquirySchema } from "@shared/schema";
import { z } from "zod";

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

  // Footer enquiry submission
  app.post("/api/enquiry", async (req, res) => {
    try {
      const validatedData = insertEnquirySchema.parse(req.body);
      const enquiry = await storage.createEnquiry(validatedData);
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
