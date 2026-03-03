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
  type InsertEliWaitlist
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
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private demoRequests: Map<string, DemoRequest>;
  private newsletterSubscriptions: Map<string, NewsletterSubscription>;
  private contactSubmissions: Map<string, ContactSubmission>;
  private enquiries: Map<string, EnquirySubmission>;
  private eliWaitlist: Map<string, EliWaitlistEntry>;

  constructor() {
    this.users = new Map();
    this.demoRequests = new Map();
    this.newsletterSubscriptions = new Map();
    this.contactSubmissions = new Map();
    this.enquiries = new Map();
    this.eliWaitlist = new Map();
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
    const demoRequest: DemoRequest = { 
      ...request, 
      id,
      createdAt: new Date(),
    };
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
}

export const storage = new MemStorage();
