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
  Calendar, 
  CheckCircle2, 
  Clock, 
  Shield, 
  Users,
  ArrowRight,
  Sparkles,
  Loader2
} from "lucide-react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertDemoRequestSchema, type InsertDemoRequest } from "@shared/schema";
import { useMutation } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { usePageMeta } from "@/hooks/use-page-meta";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

const benefits = [
  "See the EP Score in action with live demo data",
  "Explore performance, wellbeing, and compliance dashboards",
  "Learn how AI generates predictive insights",
  "Discuss your specific use case with our team",
  "Get a custom ROI analysis for your organisation",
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

  usePageMeta({
    title: "Book a Demo | Everperform",
    description: "Schedule a personalized demo of Everperform. See how our AI-powered platform transforms performance, wellbeing, and compliance intelligence.",
    canonical: "https://everperform.com/demo",
    ogTitle: "Book a Demo | Everperform",
    ogDescription: "See Everperform in action. Book a personalized demo with our team.",
  });

  const form = useForm<InsertDemoRequest>({
    resolver: zodResolver(insertDemoRequestSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      company: "",
      jobTitle: "",
      companySize: "",
      phone: "",
      message: "",
      interests: [],
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: InsertDemoRequest) => {
      return apiRequest("POST", "/api/demo-request", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/demo-request"] });
      toast({
        title: "Demo request submitted!",
        description: "We'll be in touch within 24 hours.",
      });
      form.reset();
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

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1 pt-16">
        <section className="py-20 md:py-28">
          <div className="container px-4 md:px-6">
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              {/* Left Content */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <Badge variant="secondary" className="mb-4 gap-2">
                  <Calendar className="h-3 w-3" />
                  Book a Demo
                </Badge>
                <h1 className="text-4xl md:text-5xl font-bold mb-6">
                  See Everperform in action
                </h1>
                <p className="text-lg text-muted-foreground mb-8">
                  Book a personalised demo with our team and discover how Everperform can 
                  transform your workforce intelligence. We'll show you:
                </p>
                
                <ul className="space-y-4 mb-8">
                  {benefits.map((benefit, index) => (
                    <li key={benefit} className="flex items-start gap-3" data-testid={`benefit-${index}`}>
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
                
                <Card className="p-6 bg-muted/50">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex items-center gap-2 text-sm" data-testid="info-duration">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span>30 minute call</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm" data-testid="info-personalized">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <span>Personalised demo</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm" data-testid="info-commitment">
                      <Shield className="h-4 w-4 text-muted-foreground" />
                      <span>No commitment</span>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Our team typically responds within 24 hours. For urgent inquiries, 
                    contact us at <a href="mailto:hello@everperform.com" className="text-primary hover:underline" data-testid="link-email">hello@everperform.com</a>
                  </p>
                </Card>
              </motion.div>
              
              {/* Right Form */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <Card className="p-6 md:p-8">
                  {mutation.isSuccess ? (
                    <div className="text-center py-12" data-testid="success-message">
                      <div className="h-16 w-16 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-6">
                        <CheckCircle2 className="h-8 w-8 text-green-500" />
                      </div>
                      <h2 className="text-2xl font-bold mb-2">Thank you!</h2>
                      <p className="text-muted-foreground mb-6">
                        We've received your demo request. A member of our team will 
                        reach out within 24 hours to schedule your personalised demo.
                      </p>
                      <Button onClick={() => mutation.reset()} variant="outline" data-testid="button-submit-another">
                        Submit Another Request
                      </Button>
                    </div>
                  ) : (
                    <Form {...form}>
                      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <div className="flex items-center gap-2 mb-6">
                          <Sparkles className="h-5 w-5 text-primary" />
                          <h2 className="text-xl font-semibold">Request your demo</h2>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4">
                          <FormField
                            control={form.control}
                            name="firstName"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>First Name *</FormLabel>
                                <FormControl>
                                  <Input placeholder="John" {...field} data-testid="input-first-name" />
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
                                <FormLabel>Last Name *</FormLabel>
                                <FormControl>
                                  <Input placeholder="Smith" {...field} data-testid="input-last-name" />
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
                              <FormLabel>Work Email *</FormLabel>
                              <FormControl>
                                <Input type="email" placeholder="john@company.com" {...field} data-testid="input-email" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        
                        <FormField
                          control={form.control}
                          name="phone"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Phone Number</FormLabel>
                              <FormControl>
                                <Input type="tel" placeholder="+61 400 000 000" {...field} value={field.value || ""} data-testid="input-phone" />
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
                              <FormLabel>Company Name *</FormLabel>
                              <FormControl>
                                <Input placeholder="Acme Corp" {...field} data-testid="input-company" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        
                        <div className="grid grid-cols-2 gap-4">
                          <FormField
                            control={form.control}
                            name="jobTitle"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Job Title *</FormLabel>
                                <FormControl>
                                  <Input placeholder="HR Director" {...field} data-testid="input-job-title" />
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
                                <FormLabel>Company Size *</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                  <FormControl>
                                    <SelectTrigger data-testid="select-company-size">
                                      <SelectValue placeholder="Select size" />
                                    </SelectTrigger>
                                  </FormControl>
                                  <SelectContent>
                                    <SelectItem value="1-50">1-50 employees</SelectItem>
                                    <SelectItem value="51-200">51-200 employees</SelectItem>
                                    <SelectItem value="201-500">201-500 employees</SelectItem>
                                    <SelectItem value="501-1000">501-1,000 employees</SelectItem>
                                    <SelectItem value="1001-5000">1,001-5,000 employees</SelectItem>
                                    <SelectItem value="5000+">5,000+ employees</SelectItem>
                                  </SelectContent>
                                </Select>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>
                        
                        <div>
                          <Label className="mb-3 block">What are you most interested in?</Label>
                          <div className="grid grid-cols-2 gap-3">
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
                                <label htmlFor={interest.id} className="text-sm cursor-pointer">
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
                              <FormLabel>Anything else you'd like us to know?</FormLabel>
                              <FormControl>
                                <Textarea
                                  placeholder="Tell us about your current challenges or what you're hoping to achieve..."
                                  className="resize-none"
                                  rows={4}
                                  {...field}
                                  value={field.value || ""}
                                  data-testid="textarea-message"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        
                        <Button 
                          type="submit" 
                          className="w-full gap-2" 
                          size="lg"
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
                              Request Demo
                              <ArrowRight className="h-4 w-4" />
                            </>
                          )}
                        </Button>
                        
                        <p className="text-xs text-center text-muted-foreground">
                          By submitting this form, you agree to our{" "}
                          <a href="/privacy" className="text-primary hover:underline" data-testid="link-privacy">Privacy Policy</a>
                          {" "}and{" "}
                          <a href="/terms" className="text-primary hover:underline" data-testid="link-terms">Terms of Service</a>.
                        </p>
                      </form>
                    </Form>
                  )}
                </Card>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
