import { getDb } from "./db";
import { whgMeetingRequests } from "@shared/schema";
import { desc } from "drizzle-orm";
import {
  type User,
  type InsertUser,
  type DemoRequest,
  type InsertDemoRequest,
  type NewsletterSubscription,
  type InsertNewsletter,
  type ContactSubmission,
  type InsertContact,
  type EnquirySubmission,
  type InsertEnquiry,
  type EliWaitlistEntry,
  type InsertEliWaitlist,
  type EliAccessCode,
  type InsertEliAccessCode,
  type EliAccessLogEntry,
  type InsertEliAccessLog,
  type PshLead,
  type InsertPshLead,
  type CpaEventLead,
  type InsertCpaEventLead,
  type MarshLead,
  type InsertMarshLead,
  type WhgMeetingRequest,
  type InsertWhgMeetingRequest,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  createDemoRequest(request: InsertDemoRequest): Promise<DemoRequest>;
  getDemoRequests(): Promise<DemoRequest[]>;

  createNewsletterSubscription(email: InsertNewsletter): Promise<NewsletterSubscription>;
  getNewsletterSubscription(email: string): Promise<NewsletterSubscription | undefined>;

  createContactSubmission(contact: InsertContact): Promise<ContactSubmission>;
  getContactSubmissions(): Promise<ContactSubmission[]>;

  createEnquiry(enquiry: InsertEnquiry): Promise<EnquirySubmission>;

  createEliWaitlistEntry(entry: InsertEliWaitlist): Promise<EliWaitlistEntry>;
  getEliWaitlistEntries(): Promise<EliWaitlistEntry[]>;

  getEliAccessCodes(): Promise<EliAccessCode[]>;
  getEliAccessCodeByCode(code: string): Promise<EliAccessCode | undefined>;
  createEliAccessCode(data: InsertEliAccessCode): Promise<EliAccessCode>;
  updateEliAccessCode(id: string, updates: Partial<InsertEliAccessCode>): Promise<EliAccessCode | undefined>;
  deleteEliAccessCode(id: string): Promise<boolean>;
  createEliAccessLog(log: InsertEliAccessLog): Promise<EliAccessLogEntry>;
  getEliAccessLogs(): Promise<EliAccessLogEntry[]>;

  createPshLead(lead: InsertPshLead): Promise<PshLead>;
  getPshLeads(): Promise<PshLead[]>;

  createCpaEventLead(lead: InsertCpaEventLead): Promise<CpaEventLead>;
  getCpaEventLeads(): Promise<CpaEventLead[]>;

  createMarshLead(lead: InsertMarshLead): Promise<MarshLead>;
  getMarshLeads(): Promise<MarshLead[]>;

  createWhgMeetingRequest(request: InsertWhgMeetingRequest): Promise<WhgMeetingRequest>;
  getWhgMeetingRequests(): Promise<WhgMeetingRequest[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private demoRequests: Map<string, DemoRequest>;
  private newsletterSubscriptions: Map<string, NewsletterSubscription>;
  private contactSubmissions: Map<string, ContactSubmission>;
  private enquiries: Map<string, EnquirySubmission>;
  private eliWaitlist: Map<string, EliWaitlistEntry>;
  private eliAccessCodes: Map<string, EliAccessCode>;
  private eliAccessLogs: Map<string, EliAccessLogEntry>;
  private pshLeads: Map<string, PshLead>;
  private cpaEventLeads: Map<string, CpaEventLead>;
  private marshLeads: Map<string, MarshLead>;
  private whgMeetingRequests: Map<string, WhgMeetingRequest>;

  constructor() {
    this.users = new Map();
    this.demoRequests = new Map();
    this.newsletterSubscriptions = new Map();
    this.contactSubmissions = new Map();
    this.enquiries = new Map();
    this.eliWaitlist = new Map();
    this.eliAccessCodes = new Map();
    this.eliAccessLogs = new Map();
    this.pshLeads = new Map();
    this.cpaEventLeads = new Map();
    this.marshLeads = new Map();
    this.whgMeetingRequests = new Map();

    const rollsId = randomUUID();
    this.eliAccessCodes.set(rollsId, {
      id: rollsId,
      code: "Rolls2026",
      label: "Rolls Performance Lab",
      isActive: true,
      createdAt: new Date(),
    });

    const adminId = randomUUID();
    this.eliAccessCodes.set(adminId, {
      id: adminId,
      code: "7Farmclose!",
      label: "Admin",
      isActive: true,
      createdAt: new Date(),
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createDemoRequest(request: InsertDemoRequest): Promise<DemoRequest> {
    const id = randomUUID();
    const demoRequest = {
      ...request,
      id,
      message: request.message ?? null,
      phone: request.phone ?? null,
      interests: request.interests ?? null,
      createdAt: new Date(),
    } as DemoRequest;
    this.demoRequests.set(id, demoRequest);
    return demoRequest;
  }

  async getDemoRequests(): Promise<DemoRequest[]> {
    return Array.from(this.demoRequests.values()).sort(
      (a, b) => (b.createdAt?.getTime() || 0) - (a.createdAt?.getTime() || 0)
    );
  }

  async createNewsletterSubscription(data: InsertNewsletter): Promise<NewsletterSubscription> {
    const existing = await this.getNewsletterSubscription(data.email);
    if (existing) {
      return existing;
    }

    const id = randomUUID();
    const subscription: NewsletterSubscription = {
      ...data,
      id,
      subscribedAt: new Date(),
      isActive: true,
    };
    this.newsletterSubscriptions.set(id, subscription);
    return subscription;
  }

  async getNewsletterSubscription(email: string): Promise<NewsletterSubscription | undefined> {
    return Array.from(this.newsletterSubscriptions.values()).find(
      (sub) => sub.email === email
    );
  }

  async createContactSubmission(contact: InsertContact): Promise<ContactSubmission> {
    const id = randomUUID();
    const submission: ContactSubmission = {
      ...contact,
      id,
      createdAt: new Date(),
    };
    this.contactSubmissions.set(id, submission);
    return submission;
  }

  async getContactSubmissions(): Promise<ContactSubmission[]> {
    return Array.from(this.contactSubmissions.values()).sort(
      (a, b) => (b.createdAt?.getTime() || 0) - (a.createdAt?.getTime() || 0)
    );
  }

  async createEnquiry(enquiry: InsertEnquiry): Promise<EnquirySubmission> {
    const id = randomUUID();
    const submission: EnquirySubmission = {
      ...enquiry,
      id,
      company: enquiry.company ?? null,
      createdAt: new Date(),
    };
    this.enquiries.set(id, submission);
    return submission;
  }
  async createEliWaitlistEntry(entry: InsertEliWaitlist): Promise<EliWaitlistEntry> {
    const id = randomUUID();
    const waitlistEntry: EliWaitlistEntry = {
      ...entry,
      id,
      company: entry.company ?? null,
      createdAt: new Date(),
    };
    this.eliWaitlist.set(id, waitlistEntry);
    return waitlistEntry;
  }

  async getEliWaitlistEntries(): Promise<EliWaitlistEntry[]> {
    return Array.from(this.eliWaitlist.values()).sort(
      (a, b) => (b.createdAt?.getTime() || 0) - (a.createdAt?.getTime() || 0)
    );
  }

  async getEliAccessCodes(): Promise<EliAccessCode[]> {
    return Array.from(this.eliAccessCodes.values()).sort(
      (a, b) => (a.createdAt?.getTime() || 0) - (b.createdAt?.getTime() || 0)
    );
  }

  async getEliAccessCodeByCode(code: string): Promise<EliAccessCode | undefined> {
    return Array.from(this.eliAccessCodes.values()).find(
      (c) => c.code === code && c.isActive
    );
  }

  async createEliAccessCode(data: InsertEliAccessCode): Promise<EliAccessCode> {
    const current = await this.getEliAccessCodes();
    if (current.length >= 5) {
      throw new Error("Maximum of 5 access codes allowed");
    }
    const existing = Array.from(this.eliAccessCodes.values()).find(c => c.code === data.code);
    if (existing) {
      throw new Error("Code already exists");
    }
    const id = randomUUID();
    const accessCode: EliAccessCode = {
      id,
      code: data.code,
      label: data.label ?? null,
      isActive: data.isActive ?? true,
      createdAt: new Date(),
    };
    this.eliAccessCodes.set(id, accessCode);
    return accessCode;
  }

  async updateEliAccessCode(id: string, updates: Partial<InsertEliAccessCode>): Promise<EliAccessCode | undefined> {
    const existing = this.eliAccessCodes.get(id);
    if (!existing) return undefined;
    const updated: EliAccessCode = {
      ...existing,
      ...(updates.code !== undefined && { code: updates.code }),
      ...(updates.label !== undefined && { label: updates.label }),
      ...(updates.isActive !== undefined && { isActive: updates.isActive }),
    };
    this.eliAccessCodes.set(id, updated);
    return updated;
  }

  async deleteEliAccessCode(id: string): Promise<boolean> {
    return this.eliAccessCodes.delete(id);
  }

  async createEliAccessLog(log: InsertEliAccessLog): Promise<EliAccessLogEntry> {
    const id = randomUUID();
    const entry: EliAccessLogEntry = {
      id,
      codeId: log.codeId,
      codeValue: log.codeValue,
      email: log.email,
      accessedAt: new Date(),
    };
    this.eliAccessLogs.set(id, entry);
    return entry;
  }

  async getEliAccessLogs(): Promise<EliAccessLogEntry[]> {
    return Array.from(this.eliAccessLogs.values()).sort(
      (a, b) => (b.accessedAt?.getTime() || 0) - (a.accessedAt?.getTime() || 0)
    );
  }

  async createPshLead(lead: InsertPshLead): Promise<PshLead> {
    const id = randomUUID();
    const pshLead: PshLead = {
      ...lead,
      id,
      source: lead.source ?? "PSHaccounting",
      createdAt: new Date(),
    };
    this.pshLeads.set(id, pshLead);
    return pshLead;
  }

  async getPshLeads(): Promise<PshLead[]> {
    return Array.from(this.pshLeads.values()).sort(
      (a, b) => (b.createdAt?.getTime() || 0) - (a.createdAt?.getTime() || 0)
    );
  }
  async createCpaEventLead(lead: InsertCpaEventLead): Promise<CpaEventLead> {
    const id = randomUUID();
    const cpaLead: CpaEventLead = {
      ...lead,
      id,
      roleTitle: lead.roleTitle ?? null,
      message: lead.message ?? null,
      claimDiscount: lead.claimDiscount ?? false,
      source: lead.source ?? "CPA-Vic-MAR26",
      createdAt: new Date(),
    };
    this.cpaEventLeads.set(id, cpaLead);
    return cpaLead;
  }

  async getCpaEventLeads(): Promise<CpaEventLead[]> {
    return Array.from(this.cpaEventLeads.values()).sort(
      (a, b) => (b.createdAt?.getTime() || 0) - (a.createdAt?.getTime() || 0)
    );
  }

  async createMarshLead(lead: InsertMarshLead): Promise<MarshLead> {
    const id = randomUUID();
    const marshLead: MarshLead = {
      id,
      fullName: lead.fullName,
      email: lead.email,
      source: lead.source ?? "partners/marsh",
      honeypot: lead.honeypot ?? null,
      createdAt: new Date(),
    };
    this.marshLeads.set(id, marshLead);
    return marshLead;
  }

  async getMarshLeads(): Promise<MarshLead[]> {
    return Array.from(this.marshLeads.values()).sort(
      (a, b) => (b.createdAt?.getTime() || 0) - (a.createdAt?.getTime() || 0)
    );
  }

  async createWhgMeetingRequest(request: InsertWhgMeetingRequest): Promise<WhgMeetingRequest> {
    const [row] = await getDb()
      .insert(whgMeetingRequests)
      .values({
        name: request.name,
        role: request.role,
        email: request.email,
        phone: request.phone ?? null,
        preferredDates: request.preferredDates,
        notes: request.notes ?? null,
        source: request.source ?? "eveda",
        emailSent: request.emailSent ?? false,
        hubspotSent: request.hubspotSent ?? false,
        failureReasons: request.failureReasons ?? null,
      })
      .returning();
    return row;
  }

  async getWhgMeetingRequests(): Promise<WhgMeetingRequest[]> {
    return await getDb()
      .select()
      .from(whgMeetingRequests)
      .orderBy(desc(whgMeetingRequests.createdAt));
  }
}

export const storage = new MemStorage();
