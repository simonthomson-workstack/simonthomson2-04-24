import { useState, useMemo, useEffect } from "react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { 
  ArrowRight,
  ArrowLeft,
  Monitor,
  Play,
  User,
  Calendar,
  Briefcase,
  Phone,
  MessageSquare,
  Check
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertDemoRequestSchema, type InsertDemoRequest } from "@shared/schema";
import { usePageMeta } from "@/hooks/use-page-meta";
import { useSearch } from "wouter";
import posthog from 'posthog-js';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

const DEMO_STAGING_BASE = "https://v2.staging.everperform.com";
const DEMO_DEFAULT_PATH = "/demo/reports/heatmap/";

const interests = [
  { id: "performance", label: "Performance Intelligence" },
  { id: "wellbeing", label: "Wellbeing Analytics" },
  { id: "compliance", label: "WHS Compliance" },
  { id: "ai", label: "AI & Predictive Analytics" },
  { id: "roi", label: "ROI Analysis" },
];

const interestMapping: Record<string, string> = {
  performance: "performance_intelligence",
  wellbeing: "wellbeing_analytics",
  compliance: "whs_compliance",
  ai: "ai_&_predictive_analytics",
  roi: "roi_analysis",
};

interface HubSpotMeetingsEmbedProps {
  firstName?: string;
  lastName?: string;
  email?: string;
  company?: string;
  jobTitle?: string;
  companySize?: string;
  phone?: string | null;
  message?: string | null;
  interests?: string[];
}

function HubSpotMeetingsEmbed({
  firstName,
  lastName,
  email,
  company,
  jobTitle,
  companySize,
  phone,
  message,
  interests = [],
}: HubSpotMeetingsEmbedProps) {
  const meetingUrl = useMemo(() => {
    const params = new URLSearchParams();
    params.set("embed", "true");
    
    if (firstName) params.set("firstname", firstName);
    if (lastName) params.set("lastname", lastName);
    if (email) params.set("email", email);
    if (company) params.set("company", company);
    if (jobTitle) params.set("jobtitle", jobTitle);
    if (companySize) params.set("company_size", companySize);
    if (phone) params.set("phone", phone);
    if (message) params.set("additional_notes", message);
    
    const mappedInterests = interests
      .map(i => interestMapping[i])
      .filter(Boolean)
      .join(";");
    if (mappedInterests) params.set("interested_in", mappedInterests);
    
    return `https://meetings-ap1.hubspot.com/simon-thomson/website-discovery-demo-booking?${params.toString()}`;
  }, [firstName, lastName, email, company, jobTitle, companySize, phone, message, interests]);

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://static.hsappstatic.net/MeetingsEmbed/ex/MeetingsEmbedCode.js";
    script.type = "text/javascript";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <div 
      className="meetings-iframe-container min-h-[500px] rounded-lg overflow-hidden"
      data-src={meetingUrl}
      data-testid="hubspot-meetings-embed"
    />
  );
}

export default function Demo() {
  const [step, setStep] = useState<1 | 2>(1);
  const [showCalendar, setShowCalendar] = useState(false);
  const searchString = useSearch();
  const viewParam = new URLSearchParams(searchString).get("view");
  const demoBasePath = viewParam ? `/demo/${viewParam}/` : DEMO_DEFAULT_PATH;

  usePageMeta({
    title: "Try the Demo | Everperform",
    description: "Experience Everperform firsthand. Explore our interactive demo and see how our AI-powered platform transforms workforce intelligence.",
    canonical: "https://everperform.com/demo",
    ogTitle: "Try the Demo | Everperform",
    ogDescription: "Experience Everperform in action. Try our interactive demo.",
  });

  const form = useForm<InsertDemoRequest>({
    resolver: zodResolver(insertDemoRequestSchema),
    defaultValues: {
      firstName: "John",
      lastName: "Smith",
      email: "",
      company: "",
      jobTitle: "",
      companySize: "",
      phone: "",
      message: "",
      interests: [],
    },
  });

  const watchedFields = form.watch();
  
  const demoUrl = useMemo(() => {
    const baseUrl = `${DEMO_STAGING_BASE}${demoBasePath}`;
    const params = new URLSearchParams();
    
    if (watchedFields.firstName) {
      params.set("name", watchedFields.firstName);
    }
    if (watchedFields.lastName) {
      params.set("lastName", watchedFields.lastName);
    }
    if (watchedFields.company) {
      params.set("companyName", watchedFields.company);
    }
    if (watchedFields.email) {
      params.set("email", watchedFields.email);
    }
    
    const queryString = params.toString();
    return queryString ? `${baseUrl}?${queryString}` : baseUrl;
  }, [watchedFields.firstName, watchedFields.lastName, watchedFields.company, watchedFields.email, demoBasePath]);

  const canProceedToStep2 = watchedFields.firstName && watchedFields.lastName && watchedFields.email && watchedFields.company;

  const handleStep1Continue = () => {
    if (canProceedToStep2) {
      posthog.capture('demo_form_started', {
        has_first_name: !!watchedFields.firstName,
        has_company: !!watchedFields.company,
      });
      setStep(2);
    }
  };

  const canProceedToCalendar = watchedFields.jobTitle && watchedFields.companySize;

  const handleShowCalendar = () => {
    if (canProceedToCalendar) {
      posthog.capture('demo_form_submitted', {
        company_size: watchedFields.companySize,
        interests: watchedFields.interests,
        job_title: watchedFields.jobTitle,
      });
      setShowCalendar(true);
    }
  };

  const handleReset = () => {
    posthog.capture('demo_reset');
    form.reset();
    setStep(1);
    setShowCalendar(false);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1 pt-16">
        {/* Hero Header */}
        <section className="py-8 md:py-12 bg-gradient-to-b from-primary/5 to-background">
          <div className="container px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center max-w-3xl mx-auto"
            >
              <Badge variant="secondary" className="mb-4">
                Interactive Demo
              </Badge>
              <h1 className="text-3xl md:text-4xl font-bold mb-4">
                Experience Everperform
              </h1>
              <p className="text-lg text-muted-foreground">
                Fill in your details to personalise the demo, then schedule a call with our team.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Main Interactive Section */}
        <section className="py-8 md:py-12 bg-gradient-to-br from-primary/5 via-transparent to-accent/5">
          <div className="container px-4 md:px-6">
            <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
              {/* Left: Demo Preview */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="lg:col-span-2 order-2 lg:order-1"
              >
                <Card className="overflow-hidden shadow-soft">
                  {/* Demo Header */}
                  <div className="flex items-center justify-between px-4 py-3 bg-muted/50 border-b">
                    <div className="flex items-center gap-2">
                      <Monitor className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm font-medium">Live Preview</span>
                      {(watchedFields.firstName || watchedFields.lastName) && (
                        <Badge variant="secondary" className="text-xs bg-chart-2/10 text-chart-2 border-chart-2/20">
                          Personalised
                        </Badge>
                      )}
                    </div>
                  </div>
                  
                  {/* Desktop: Live iframe */}
                  <div className="relative bg-muted/20 hidden md:block" style={{ aspectRatio: '16/11' }}>
                    <iframe
                      src={demoUrl}
                      className="absolute inset-0 w-full h-full border-0"
                      title="Everperform Demo"
                      data-testid="demo-iframe"
                      sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
                    />
                  </div>

                  {/* Mobile: Blocked placeholder */}
                  <div className="relative bg-muted/10 md:hidden flex flex-col items-center justify-center text-center px-6 py-16">
                    <div className="p-4 rounded-full bg-muted/30 mb-4">
                      <Monitor className="h-8 w-8 text-muted-foreground" />
                    </div>
                    <h3 className="text-base font-semibold mb-2">Desktop Only</h3>
                    <p className="text-sm text-muted-foreground max-w-xs">
                      The live preview is best experienced on a larger screen. Please visit this page on a desktop or tablet.
                    </p>
                  </div>
                  
                  {/* Demo Footer */}
                  <div className="px-4 py-3 bg-muted/30 border-t hidden md:block">
                    <p className="text-xs text-muted-foreground text-center">
                      Type your details in the form to see them appear in the demo
                    </p>
                  </div>
                </Card>
              </motion.div>

              {/* Right: Two-Step Forms / Calendar */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="lg:col-span-1 order-1 lg:order-2 space-y-4"
              >
                {/* Step Indicator */}
                <div className="flex items-center gap-2 px-1">
                  <div className={`flex items-center gap-2 ${step === 1 ? 'text-primary' : 'text-muted-foreground'}`}>
                    <div className={`h-6 w-6 rounded-full flex items-center justify-center text-xs font-medium ${step === 1 ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                      1
                    </div>
                    <span className="text-sm font-medium">Personalise</span>
                  </div>
                  <div className="flex-1 h-px bg-border" />
                  <div className={`flex items-center gap-2 ${step === 2 ? 'text-primary' : 'text-muted-foreground'}`}>
                    <div className={`h-6 w-6 rounded-full flex items-center justify-center text-xs font-medium ${step === 2 ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                      2
                    </div>
                    <span className="text-sm font-medium">Schedule</span>
                  </div>
                </div>

                <Form {...form}>
                  <div>
                    <AnimatePresence mode="wait">
                      {/* Step 1: Personalise Demo */}
                      {step === 1 && (
                        <motion.div
                          key="step1"
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          transition={{ duration: 0.3 }}
                        >
                          <Card className="p-5 md:p-6 shadow-soft transition-default glass-card-elevated">
                            <div className="flex items-center gap-2 mb-4">
                              <User className="h-4 w-4 text-primary" />
                              <h2 className="text-lg font-semibold">Personalise Your Demo</h2>
                            </div>

                            <p className="text-sm text-muted-foreground mb-5">
                              Enter your details to see your name and company in the live demo preview.
                            </p>
                            
                            <div className="space-y-4">
                              <div className="grid grid-cols-2 gap-3">
                                <FormField
                                  control={form.control}
                                  name="firstName"
                                  render={({ field }) => (
                                    <FormItem>
                                      <FormLabel className="text-xs">First Name *</FormLabel>
                                      <FormControl>
                                        <Input placeholder="John" {...field} data-testid="input-first-name" className="h-9" />
                                      </FormControl>
                                      <FormMessage />
                                    </FormItem>
                                  )}
                                />
                                <FormField
                                  control={form.control}
                                  name="lastName"
                                  render={({ field }) => (
                                    <FormItem>
                                      <FormLabel className="text-xs">Last Name *</FormLabel>
                                      <FormControl>
                                        <Input placeholder="Smith" {...field} data-testid="input-last-name" className="h-9" />
                                      </FormControl>
                                      <FormMessage />
                                    </FormItem>
                                  )}
                                />
                              </div>
                              
                              <FormField
                                control={form.control}
                                name="email"
                                render={({ field }) => (
                                  <FormItem>
                                    <FormLabel className="text-xs">Work Email *</FormLabel>
                                    <FormControl>
                                      <Input type="email" placeholder="john@company.com" {...field} data-testid="input-email" className="h-9" />
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />

                              <FormField
                                control={form.control}
                                name="company"
                                render={({ field }) => (
                                  <FormItem>
                                    <FormLabel className="text-xs">Company Name *</FormLabel>
                                    <FormControl>
                                      <Input placeholder="Acme Corp" {...field} data-testid="input-company" className="h-9" />
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />

                              <Button 
                                type="button"
                                className="w-full gap-2" 
                                onClick={handleStep1Continue}
                                disabled={!canProceedToStep2}
                                data-testid="button-continue-step2"
                              >
                                Continue to Schedule
                                <ArrowRight className="h-4 w-4" />
                              </Button>
                            </div>
                          </Card>
                        </motion.div>
                      )}

                      {/* Step 2: Schedule Details Form, then Calendar */}
                      {step === 2 && (
                        <motion.div
                          key="step2"
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          transition={{ duration: 0.3 }}
                        >
                          <AnimatePresence mode="wait">
                            {!showCalendar ? (
                              <motion.div
                                key="schedule-form"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.3 }}
                              >
                                <Card className="p-5 md:p-6 shadow-soft transition-default glass-card-elevated">
                                  <div className="flex items-center gap-2 mb-4">
                                    <Briefcase className="h-4 w-4 text-primary" />
                                    <h2 className="text-lg font-semibold">Schedule Details</h2>
                                  </div>

                                  <p className="text-sm text-muted-foreground mb-5">
                                    Tell us a bit more so we can tailor the call to your needs.
                                  </p>

                                  <div className="space-y-4">
                                    <FormField
                                      control={form.control}
                                      name="jobTitle"
                                      render={({ field }) => (
                                        <FormItem>
                                          <FormLabel className="text-xs">Job Title *</FormLabel>
                                          <FormControl>
                                            <Input placeholder="Head of People & Culture" {...field} data-testid="input-job-title" className="h-9" />
                                          </FormControl>
                                          <FormMessage />
                                        </FormItem>
                                      )}
                                    />

                                    <FormField
                                      control={form.control}
                                      name="companySize"
                                      render={({ field }) => (
                                        <FormItem>
                                          <FormLabel className="text-xs">Company Size *</FormLabel>
                                          <Select onValueChange={field.onChange} value={field.value}>
                                            <FormControl>
                                              <SelectTrigger data-testid="select-company-size" className="h-9">
                                                <SelectValue placeholder="Select size" />
                                              </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                              <SelectItem value="1-50">1-50 employees</SelectItem>
                                              <SelectItem value="51-200">51-200 employees</SelectItem>
                                              <SelectItem value="201-500">201-500 employees</SelectItem>
                                              <SelectItem value="501-1000">501-1,000 employees</SelectItem>
                                              <SelectItem value="1001-5000">1,001-5,000 employees</SelectItem>
                                              <SelectItem value="5001+">5,001+ employees</SelectItem>
                                            </SelectContent>
                                          </Select>
                                          <FormMessage />
                                        </FormItem>
                                      )}
                                    />

                                    <FormField
                                      control={form.control}
                                      name="phone"
                                      render={({ field }) => (
                                        <FormItem>
                                          <FormLabel className="text-xs">Phone (optional)</FormLabel>
                                          <FormControl>
                                            <Input type="tel" placeholder="+61 400 000 000" {...field} value={field.value || ""} data-testid="input-phone" className="h-9" />
                                          </FormControl>
                                          <FormMessage />
                                        </FormItem>
                                      )}
                                    />

                                    <div>
                                      <FormLabel className="text-xs mb-2 block">Interested In</FormLabel>
                                      <div className="flex flex-wrap gap-2">
                                        {interests.map((interest) => {
                                          const selected = watchedFields.interests?.includes(interest.id) || false;
                                          return (
                                            <label
                                              key={interest.id}
                                              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer border transition-colors ${
                                                selected
                                                  ? "bg-primary/10 border-primary/30 text-primary"
                                                  : "bg-muted/50 border-border text-muted-foreground hover-elevate"
                                              }`}
                                              data-testid={`interest-${interest.id}`}
                                            >
                                              <Checkbox
                                                checked={selected}
                                                onCheckedChange={(checked) => {
                                                  const current = watchedFields.interests || [];
                                                  if (checked) {
                                                    form.setValue("interests", [...current, interest.id]);
                                                  } else {
                                                    form.setValue("interests", current.filter((i: string) => i !== interest.id));
                                                  }
                                                }}
                                                className="hidden"
                                              />
                                              {selected && <Check className="h-3 w-3" />}
                                              {interest.label}
                                            </label>
                                          );
                                        })}
                                      </div>
                                    </div>

                                    <FormField
                                      control={form.control}
                                      name="message"
                                      render={({ field }) => (
                                        <FormItem>
                                          <FormLabel className="text-xs">Anything else? (optional)</FormLabel>
                                          <FormControl>
                                            <Textarea 
                                              placeholder="Tell us what you'd like to discuss..." 
                                              {...field} 
                                              value={field.value || ""} 
                                              data-testid="input-message" 
                                              className="resize-none text-sm"
                                              rows={3}
                                            />
                                          </FormControl>
                                          <FormMessage />
                                        </FormItem>
                                      )}
                                    />

                                    <div className="flex gap-2">
                                      <Button
                                        type="button"
                                        variant="outline"
                                        onClick={() => setStep(1)}
                                        data-testid="button-back-step1"
                                      >
                                        <ArrowLeft className="h-4 w-4" />
                                      </Button>
                                      <Button 
                                        type="button"
                                        className="flex-1 gap-2" 
                                        onClick={handleShowCalendar}
                                        disabled={!canProceedToCalendar}
                                        data-testid="button-show-calendar"
                                      >
                                        Pick a Time
                                        <Calendar className="h-4 w-4" />
                                      </Button>
                                    </div>
                                  </div>
                                </Card>
                              </motion.div>
                            ) : (
                              <motion.div
                                key="calendar-embed"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.3 }}
                              >
                                <Card className="p-5 md:p-6 shadow-soft transition-default glass-card-elevated">
                                  <div className="text-center mb-4" data-testid="schedule-message">
                                    <div className="flex items-center justify-center gap-2 mb-2">
                                      <Calendar className="h-5 w-5 text-primary" />
                                      <h2 className="text-lg font-bold">Pick a Time, {watchedFields.firstName}!</h2>
                                    </div>
                                    <p className="text-sm text-muted-foreground">
                                      Choose a time that works for you below.
                                    </p>
                                  </div>
                                  
                                  <HubSpotMeetingsEmbed 
                                    firstName={watchedFields.firstName}
                                    lastName={watchedFields.lastName}
                                    email={watchedFields.email}
                                    company={watchedFields.company}
                                    jobTitle={watchedFields.jobTitle}
                                    companySize={watchedFields.companySize}
                                    phone={watchedFields.phone}
                                    message={watchedFields.message}
                                    interests={watchedFields.interests || []}
                                  />
                                  
                                  <div className="mt-4 flex items-center justify-between">
                                    <Button onClick={() => setShowCalendar(false)} variant="ghost" size="sm" data-testid="button-back-details">
                                      <ArrowLeft className="h-4 w-4 mr-1" />
                                      Back
                                    </Button>
                                    <Button onClick={handleReset} variant="ghost" size="sm" data-testid="button-start-over">
                                      Start Over
                                    </Button>
                                  </div>
                                </Card>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </Form>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
