import { useState, useMemo, useEffect } from "react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { 
  CheckCircle2, 
  ArrowRight,
  Loader2,
  Monitor,
  User,
  Calendar
} from "lucide-react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertDemoRequestSchema, type InsertDemoRequest } from "@shared/schema";
import { useMutation } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { usePageMeta } from "@/hooks/use-page-meta";
import { useRef } from "react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import heroBg from "@assets/download_1770234080059.jpeg";
import heroVideo from "@assets/Screen_Recording_2026-02-04_at_5.20.47_pm_1770236522820.mov";

const DEMO_BASE_URL = "https://v2.staging.everperform.com/demo/inbox/";

const trustLogos = [
  { name: "Future Advisory", initial: "FA" },
  { name: "TechCorp Australia", initial: "TC" },
  { name: "Quantum Industries", initial: "QI" },
  { name: "Northern Health", initial: "NH" },
  { name: "Pacific Finance", initial: "PF" },
  { name: "Horizon Group", initial: "HG" },
  { name: "Metro Systems", initial: "MS" },
  { name: "Coastal Energy", initial: "CE" },
  { name: "Alpine Ventures", initial: "AV" },
  { name: "Global Dynamics", initial: "GD" },
];

const interests = [
  { id: "performance", label: "Performance Intelligence" },
  { id: "wellbeing", label: "Wellbeing Analytics" },
  { id: "compliance", label: "WHS Compliance" },
  { id: "ai", label: "AI & Predictive Analytics" },
  { id: "roi", label: "ROI Analysis" },
];

export default function Demo() {
  const { toast } = useToast();
  const [step, setStep] = useState<1 | 2>(1);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });
  
  const videoScale = useTransform(scrollYProgress, [0, 0.5], [0.85, 1]);

  usePageMeta({
    title: "Try the Demo | Everperform",
    description: "Experience Everperform firsthand. Explore our interactive demo and see how our AI-powered platform transforms workforce intelligence.",
    canonical: "https://everperform.com/demo",
    ogTitle: "Try the Demo | Everperform",
    ogDescription: "Experience Everperform in action. Try our interactive demo.",
  });

  useEffect(() => {
    if (window.location.hash === "#live-preview") {
      setTimeout(() => {
        document.getElementById("live-preview")?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  }, []);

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
    return queryString ? `${DEMO_BASE_URL}?${queryString}` : DEMO_BASE_URL;
  }, [watchedFields.firstName, watchedFields.lastName, watchedFields.company, watchedFields.email]);

  const mutation = useMutation({
    mutationFn: async (data: InsertDemoRequest) => {
      return apiRequest("POST", "/api/demo-request", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/demo-request"] });
      toast({
        title: "Demo request submitted!",
        description: "We'll be in touch within 24 hours to schedule your call.",
      });
    },
    onError: () => {
      toast({
        title: "Something went wrong",
        description: "Please try again or contact us directly.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertDemoRequest) => {
    mutation.mutate(data);
  };

  const canProceedToStep2 = watchedFields.firstName && watchedFields.lastName && watchedFields.email && watchedFields.company;

  const handleStep1Continue = () => {
    if (canProceedToStep2) {
      setStep(2);
    }
  };

  const handleReset = () => {
    mutation.reset();
    form.reset();
    setStep(1);
  };

  const scrollToLivePreview = () => {
    document.getElementById("live-preview")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        {/* Hero Section with Video - Same as home page */}
        <section ref={containerRef} className="relative min-h-[100vh] flex items-center overflow-hidden">
          {/* Background image with overlay */}
          <div className="absolute inset-0">
            <img 
              src={heroBg} 
              alt="" 
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-slate-950/40" />
            <div className="absolute inset-0 bg-gradient-to-b from-slate-950/30 via-transparent to-slate-950/60" />
            <div className="absolute inset-0 opacity-[0.02] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjMwMCIgaGVpZ2h0PSIzMDAiIGZpbHRlcj0idXJsKCNhKSIgb3BhY2l0eT0iMSIvPjwvc3ZnPg==')]" />
          </div>
          
          <div className="container relative px-4 md:px-6 z-10 py-16 md:py-24">
            <div className="max-w-5xl mx-auto text-left">
              {/* Eyebrow text */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="mb-6"
              >
                <span className="inline-block px-4 py-2 rounded-full text-sm font-medium bg-white/10 text-white/90 backdrop-blur-sm border border-white/10">
                  The AI-Powered Workforce Intelligence Platform
                </span>
              </motion.div>

              {/* Main headline */}
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight mb-8 text-white leading-[1.05] text-left"
                data-testid="demo-hero-heading"
              >
                The EP Score.
                <br />
                <span className="bg-gradient-to-r from-white via-white/90 to-white/70 bg-clip-text text-transparent">
                  Complete visibility.
                </span>
                <br />
                <span className="text-white/60">
                  One platform.
                </span>
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.25 }}
                className="text-xl md:text-2xl text-white/70 mb-12 max-w-3xl leading-relaxed"
                data-testid="demo-hero-tagline"
              >
                Everperform unites performance, wellbeing, and compliance into a single AI-driven platform—giving you the complete picture of your workforce.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex flex-col sm:flex-row gap-4 justify-start mb-16"
              >
                <Button
                  size="lg"
                  variant="outline"
                  className="gap-2 border-white/30 text-white backdrop-blur-sm"
                  data-testid="button-demo-schedule"
                >
                  <span className="line-through opacity-70">Schedule a demo</span>
                </Button>
                <Button
                  size="lg"
                  variant="secondary"
                  className="gap-2"
                  onClick={scrollToLivePreview}
                  data-testid="button-demo-create"
                >
                  Create your demo
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </motion.div>

              {/* Video/Product Preview */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                style={{ scale: videoScale }}
                className="relative max-w-4xl mx-auto origin-top"
              >
                <div className="relative rounded-2xl overflow-hidden border border-white/20 shadow-2xl">
                  <video
                    src={heroVideo}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full aspect-video object-cover"
                  />
                </div>
                <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-3/4 h-40 bg-primary/30 rounded-full blur-[80px]" />
              </motion.div>

              {/* Trust Logos */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="mt-16"
              >
                <p className="text-sm text-white/60 font-medium mb-8 text-left">
                  Trusted by over 500 forward-thinking organisations
                </p>
                
                <div className="relative overflow-hidden">
                  <motion.div
                    className="flex gap-12 md:gap-16"
                    animate={{ x: ["0%", "-50%"] }}
                    transition={{
                      x: {
                        repeat: Infinity,
                        repeatType: "loop",
                        duration: 30,
                        ease: "linear",
                      },
                    }}
                  >
                    {[...trustLogos, ...trustLogos].map((logo, index) => (
                      <div
                        key={`${logo.name}-${index}`}
                        className="flex items-center gap-3 flex-shrink-0 opacity-60 hover:opacity-100 transition-opacity"
                      >
                        <div className="h-10 w-10 rounded-lg bg-white/10 backdrop-blur-sm flex items-center justify-center text-sm font-bold text-white/70 border border-white/10">
                          {logo.initial}
                        </div>
                        <span className="text-sm font-medium text-white/70 whitespace-nowrap">
                          {logo.name}
                        </span>
                      </div>
                    ))}
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Live Preview Section */}
        <section id="live-preview" className="py-16 md:py-24 bg-gradient-to-b from-background to-muted/30">
          <div className="container px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-center max-w-3xl mx-auto mb-12"
            >
              <Badge variant="secondary" className="mb-4">
                Interactive Demo
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Create Your Personalised Demo
              </h2>
              <p className="text-lg text-muted-foreground">
                Fill in your details to see your name and company in the live demo, then schedule a call with our team.
              </p>
            </motion.div>

            <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
              {/* Left: Demo Preview */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="lg:col-span-2 order-2 lg:order-1"
              >
                <Card className="overflow-hidden shadow-soft">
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
                  
                  <div className="relative bg-muted/20" style={{ aspectRatio: '16/11' }}>
                    <iframe
                      src={demoUrl}
                      className="absolute inset-0 w-full h-full border-0"
                      title="Everperform Demo"
                      data-testid="demo-iframe"
                    />
                  </div>
                  
                  <div className="px-4 py-3 bg-muted/30 border-t">
                    <p className="text-xs text-muted-foreground text-center">
                      Type your details in the form to see them appear in the demo
                    </p>
                  </div>
                </Card>
              </motion.div>

              {/* Right: Two-Step Forms */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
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
                  <form onSubmit={form.handleSubmit(onSubmit)}>
                    <AnimatePresence mode="wait">
                      {/* Step 1: Personalise Demo */}
                      {step === 1 && !mutation.isSuccess && (
                        <motion.div
                          key="step1"
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          transition={{ duration: 0.3 }}
                        >
                          <Card className="p-5 md:p-6 shadow-soft transition-default">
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

                      {/* Step 2: Schedule Demo */}
                      {step === 2 && !mutation.isSuccess && (
                        <motion.div
                          key="step2"
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          transition={{ duration: 0.3 }}
                        >
                          <Card className="p-5 md:p-6 shadow-soft transition-default">
                            <div className="flex items-center gap-2 mb-4">
                              <Calendar className="h-4 w-4 text-primary" />
                              <h2 className="text-lg font-semibold">Schedule Your Call</h2>
                            </div>

                            <p className="text-sm text-muted-foreground mb-5">
                              Tell us a bit more so we can prepare a tailored demo for you.
                            </p>
                            
                            <div className="space-y-4">
                              <div className="grid grid-cols-2 gap-3">
                                <FormField
                                  control={form.control}
                                  name="jobTitle"
                                  render={({ field }) => (
                                    <FormItem>
                                      <FormLabel className="text-xs">Job Title *</FormLabel>
                                      <FormControl>
                                        <Input placeholder="HR Director" {...field} data-testid="input-job-title" className="h-9" />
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
                                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <FormControl>
                                          <SelectTrigger data-testid="select-company-size" className="h-9">
                                            <SelectValue placeholder="Select" />
                                          </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                          <SelectItem value="1-50">1-50</SelectItem>
                                          <SelectItem value="51-200">51-200</SelectItem>
                                          <SelectItem value="201-500">201-500</SelectItem>
                                          <SelectItem value="501-1000">501-1,000</SelectItem>
                                          <SelectItem value="1001-5000">1,001-5,000</SelectItem>
                                          <SelectItem value="5000+">5,000+</SelectItem>
                                        </SelectContent>
                                      </Select>
                                      <FormMessage />
                                    </FormItem>
                                  )}
                                />
                              </div>

                              <FormField
                                control={form.control}
                                name="phone"
                                render={({ field }) => (
                                  <FormItem>
                                    <FormLabel className="text-xs">Phone (Optional)</FormLabel>
                                    <FormControl>
                                      <Input type="tel" placeholder="+61 400 000 000" {...field} value={field.value || ""} data-testid="input-phone" className="h-9" />
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />
                              
                              <div>
                                <Label className="text-xs font-medium mb-2 block">Interested in:</Label>
                                <div className="grid grid-cols-2 gap-2">
                                  {interests.map((interest) => (
                                    <div key={interest.id} className="flex items-center gap-2">
                                      <Checkbox
                                        id={interest.id}
                                        onCheckedChange={(checked) => {
                                          const current = form.getValues("interests") || [];
                                          if (checked) {
                                            form.setValue("interests", [...current, interest.id]);
                                          } else {
                                            form.setValue("interests", current.filter((i) => i !== interest.id));
                                          }
                                        }}
                                        data-testid={`checkbox-${interest.id}`}
                                      />
                                      <label htmlFor={interest.id} className="text-xs cursor-pointer">
                                        {interest.label}
                                      </label>
                                    </div>
                                  ))}
                                </div>
                              </div>
                              
                              <FormField
                                control={form.control}
                                name="message"
                                render={({ field }) => (
                                  <FormItem>
                                    <FormLabel className="text-xs">Additional Notes</FormLabel>
                                    <FormControl>
                                      <Textarea
                                        placeholder="Any specific challenges or goals..."
                                        className="resize-none text-sm"
                                        rows={2}
                                        {...field}
                                        value={field.value || ""}
                                        data-testid="textarea-message"
                                      />
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />

                              <div className="flex gap-3">
                                <Button 
                                  type="button"
                                  variant="outline"
                                  className="flex-1"
                                  onClick={() => setStep(1)}
                                  data-testid="button-back-step1"
                                >
                                  Back
                                </Button>
                                <Button 
                                  type="submit" 
                                  className="flex-1 gap-2" 
                                  disabled={mutation.isPending}
                                  data-testid="button-submit-demo"
                                >
                                  {mutation.isPending ? (
                                    <>
                                      <Loader2 className="h-4 w-4 animate-spin" />
                                      Submitting...
                                    </>
                                  ) : (
                                    <>
                                      Schedule Call
                                      <ArrowRight className="h-4 w-4" />
                                    </>
                                  )}
                                </Button>
                              </div>
                              
                              <p className="text-[10px] text-center text-muted-foreground">
                                By submitting, you agree to our{" "}
                                <a href="/privacy" className="text-primary hover:underline" data-testid="link-privacy">Privacy Policy</a>
                                {" "}and{" "}
                                <a href="/terms" className="text-primary hover:underline" data-testid="link-terms">Terms</a>.
                              </p>
                            </div>
                          </Card>
                        </motion.div>
                      )}

                      {/* Success State */}
                      {mutation.isSuccess && (
                        <motion.div
                          key="success"
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.3 }}
                        >
                          <Card className="p-5 md:p-6 shadow-soft transition-default">
                            <div className="text-center py-6" data-testid="success-message">
                              <div className="h-14 w-14 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-4">
                                <CheckCircle2 className="h-7 w-7 text-green-500" />
                              </div>
                              <h3 className="text-xl font-semibold mb-2">You're all set!</h3>
                              <p className="text-sm text-muted-foreground mb-6">
                                We'll be in touch within 24 hours to schedule your personalised demo.
                              </p>
                              <Button variant="outline" onClick={handleReset} data-testid="button-reset">
                                Start Over
                              </Button>
                            </div>
                          </Card>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </form>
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
