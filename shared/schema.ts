import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Demo request submissions
export const demoRequests = pgTable("demo_requests", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  email: text("email").notNull(),
  company: text("company").notNull(),
  jobTitle: text("job_title").notNull(),
  companySize: text("company_size").notNull(),
  phone: text("phone"),
  message: text("message"),
  interests: text("interests").array(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertDemoRequestSchema = createInsertSchema(demoRequests).omit({
  id: true,
  createdAt: true,
}).extend({
  email: z.string().email("Please enter a valid email address"),
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  company: z.string().min(1, "Company name is required"),
  jobTitle: z.string().min(1, "Job title is required"),
  companySize: z.string().min(1, "Please select company size"),
});

export type InsertDemoRequest = z.infer<typeof insertDemoRequestSchema>;
export type DemoRequest = typeof demoRequests.$inferSelect;

// Newsletter subscriptions
export const newsletterSubscriptions = pgTable("newsletter_subscriptions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull().unique(),
  subscribedAt: timestamp("subscribed_at").defaultNow(),
  isActive: boolean("is_active").default(true),
});

export const insertNewsletterSchema = createInsertSchema(newsletterSubscriptions).omit({
  id: true,
  subscribedAt: true,
  isActive: true,
}).extend({
  email: z.string().email("Please enter a valid email address"),
});

export type InsertNewsletter = z.infer<typeof insertNewsletterSchema>;
export type NewsletterSubscription = typeof newsletterSubscriptions.$inferSelect;

// Contact form submissions
export const contactSubmissions = pgTable("contact_submissions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull(),
  subject: text("subject").notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertContactSchema = createInsertSchema(contactSubmissions).omit({
  id: true,
  createdAt: true,
}).extend({
  email: z.string().email("Please enter a valid email address"),
  name: z.string().min(1, "Name is required"),
  subject: z.string().min(1, "Subject is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export type InsertContact = z.infer<typeof insertContactSchema>;
export type ContactSubmission = typeof contactSubmissions.$inferSelect;

// Footer enquiry submissions
export const enquirySubmissions = pgTable("enquiry_submissions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull(),
  company: text("company"),
  message: text("message").notNull(),
  enquiryType: text("enquiry_type").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertEnquirySchema = createInsertSchema(enquirySubmissions).omit({
  id: true,
  createdAt: true,
}).extend({
  email: z.string().email("Please enter a valid email address"),
  name: z.string().min(1, "Name is required"),
  message: z.string().min(1, "Message is required"),
  enquiryType: z.enum(["careers", "press", "partners", "contact", "security"]),
});

export type InsertEnquiry = z.infer<typeof insertEnquirySchema>;
export type EnquirySubmission = typeof enquirySubmissions.$inferSelect;

// Eli waitlist registrations
export const eliWaitlist = pgTable("eli_waitlist", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull(),
  company: text("company"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertEliWaitlistSchema = createInsertSchema(eliWaitlist).omit({
  id: true,
  createdAt: true,
}).extend({
  email: z.string().email("Please enter a valid email address"),
  name: z.string().min(1, "Name is required"),
});

export type InsertEliWaitlist = z.infer<typeof insertEliWaitlistSchema>;
export type EliWaitlistEntry = typeof eliWaitlist.$inferSelect;

// Eli access codes (up to 5)
export const eliAccessCodes = pgTable("eli_access_codes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  code: text("code").notNull().unique(),
  label: text("label"),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertEliAccessCodeSchema = createInsertSchema(eliAccessCodes).omit({
  id: true,
  createdAt: true,
}).extend({
  code: z.string().min(1, "Code is required"),
});

export type InsertEliAccessCode = z.infer<typeof insertEliAccessCodeSchema>;
export type EliAccessCode = typeof eliAccessCodes.$inferSelect;

// Eli access log (tracks code usage with email)
export const eliAccessLog = pgTable("eli_access_log", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  codeId: varchar("code_id").notNull(),
  codeValue: text("code_value").notNull(),
  email: text("email").notNull(),
  accessedAt: timestamp("accessed_at").defaultNow(),
});

export const insertEliAccessLogSchema = createInsertSchema(eliAccessLog).omit({
  id: true,
  accessedAt: true,
});

export type InsertEliAccessLog = z.infer<typeof insertEliAccessLogSchema>;
export type EliAccessLogEntry = typeof eliAccessLog.$inferSelect;

// PSH lead capture (offer landing pages)
export const pshLeads = pgTable("psh_leads", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  firstName: text("first_name").notNull(),
  email: text("email").notNull(),
  source: text("source").default("PSHaccounting"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertPshLeadSchema = createInsertSchema(pshLeads).omit({
  id: true,
  createdAt: true,
}).extend({
  email: z.string().email("Please enter a valid work email"),
  firstName: z.string().min(1, "First name is required"),
});

export type InsertPshLead = z.infer<typeof insertPshLeadSchema>;
export type PshLead = typeof pshLeads.$inferSelect;

// Users table (kept for compatibility)
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const cpaEventLeads = pgTable("cpa_event_leads", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  fullName: text("full_name").notNull(),
  email: text("email").notNull(),
  organisation: text("organisation").notNull(),
  roleTitle: text("role_title"),
  teamSize: text("team_size").notNull(),
  primaryInterest: text("primary_interest").array().notNull(),
  message: text("message"),
  claimDiscount: boolean("claim_discount").default(false),
  source: text("source").default("CPA-Vic-MAR26"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertCpaEventLeadSchema = createInsertSchema(cpaEventLeads).omit({
  id: true,
  createdAt: true,
}).extend({
  email: z.string().email("Please enter a valid email address"),
  fullName: z.string().min(1, "Full name is required"),
  organisation: z.string().min(1, "Organisation is required"),
  teamSize: z.string().min(1, "Team size is required"),
  primaryInterest: z.array(z.string()).min(1, "Please select at least one area of interest"),
});

export type InsertCpaEventLead = z.infer<typeof insertCpaEventLeadSchema>;
export type CpaEventLead = typeof cpaEventLeads.$inferSelect;

// Marsh partner page leads
export const marshLeads = pgTable("marsh_leads", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  fullName: text("full_name").notNull(),
  email: text("email").notNull(),
  source: text("source").default("partners/marsh"),
  honeypot: text("honeypot"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertMarshLeadSchema = createInsertSchema(marshLeads).omit({
  id: true,
  createdAt: true,
}).extend({
  email: z.string().email("Please enter a valid work email"),
  fullName: z.string().min(1, "Full name is required"),
  honeypot: z.string().optional(),
});

export type InsertMarshLead = z.infer<typeof insertMarshLeadSchema>;
export type MarshLead = typeof marshLeads.$inferSelect;

// WHG meeting requests (Wilson Hammond Group partner page)
export const WHG_MEETING_SOURCES = ["eveda", "defence"] as const;
export type WhgMeetingSource = (typeof WHG_MEETING_SOURCES)[number];

export const whgMeetingRequests = pgTable("whg_meeting_requests", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  role: text("role").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  preferredDates: text("preferred_dates").notNull(),
  notes: text("notes"),
  source: text("source").notNull().default("eveda"),
  emailSent: boolean("email_sent").default(false),
  hubspotSent: boolean("hubspot_sent").default(false),
  failureReasons: text("failure_reasons"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertWhgMeetingRequestSchema = createInsertSchema(whgMeetingRequests).omit({
  id: true,
  createdAt: true,
}).extend({
  email: z.string().email("Please enter a valid email address"),
  name: z.string().min(1, "Name is required"),
  role: z.string().min(1, "Role is required"),
  preferredDates: z.string().min(1, "Preferred dates are required"),
  source: z.enum(WHG_MEETING_SOURCES).optional(),
});

export type InsertWhgMeetingRequest = z.infer<typeof insertWhgMeetingRequestSchema>;
export type WhgMeetingRequest = typeof whgMeetingRequests.$inferSelect;
