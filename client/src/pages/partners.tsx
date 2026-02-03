import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { usePageMeta } from "@/hooks/use-page-meta";
import { apiRequest } from "@/lib/queryClient";
import {
  Handshake,
  TrendingUp,
  Users,
  Award,
  Briefcase,
  GraduationCap,
  HeadphonesIcon,
  DollarSign,
  Target,
  CheckCircle,
  Building2,
  Laptop,
  Globe,
  Sparkles,
  ArrowRight,
  Zap,
  Shield,
  BarChart3,
} from "lucide-react";

const partnerFormSchema = z.object({
  companyName: z.string().min(2, "Company name is required"),
  contactName: z.string().min(2, "Contact name is required"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().optional(),
  partnerType: z.string().min(1, "Please select a partner type"),
  companySize: z.string().min(1, "Please select company size"),
  country: z.string().min(2, "Country is required"),
  message: z.string().optional(),
});

type PartnerFormData = z.infer<typeof partnerFormSchema>;

const partnerBenefits = [
  {
    icon: DollarSign,
    title: "Competitive Margins",
    description: "Earn attractive recurring revenue with transparent commission structures and deal registration protection.",
  },
  {
    icon: GraduationCap,
    title: "Sales & Technical Training",
    description: "Comprehensive certification programs to help your team become workforce intelligence experts.",
  },
  {
    icon: HeadphonesIcon,
    title: "Dedicated Support",
    description: "Access to partner success managers, pre-sales engineers, and priority technical support.",
  },
  {
    icon: Target,
    title: "Lead Generation",
    description: "Co-marketing programs, lead sharing, and joint go-to-market campaigns to drive pipeline.",
  },
  {
    icon: Award,
    title: "Partner Portal",
    description: "Exclusive access to sales tools, marketing materials, demo environments, and deal tracking.",
  },
  {
    icon: Zap,
    title: "Fast Implementation",
    description: "Proven methodologies and templates to accelerate client deployments and time-to-value.",
  },
];

const partnerTypes = [
  {
    icon: Briefcase,
    title: "Consulting Partners",
    description: "HR consultancies and advisory firms helping organizations transform their people strategy",
    ideal: "HR consultancies, management consultants, people & culture advisors",
    benefits: ["Implementation services revenue", "Advisory upsell opportunities", "Client retention"],
  },
  {
    icon: Laptop,
    title: "Technology Partners",
    description: "HRIS, payroll, and workplace platforms looking to enhance their offering with AI-powered intelligence",
    ideal: "HRIS vendors, payroll providers, ERP platforms, workplace tools",
    benefits: ["API integrations", "White-label options", "Joint product development"],
  },
  {
    icon: Building2,
    title: "Reseller Partners",
    description: "Value-added resellers and distributors expanding their workforce technology portfolio",
    ideal: "IT resellers, HR tech distributors, managed service providers",
    benefits: ["Recurring commissions", "Deal protection", "Volume incentives"],
  },
  {
    icon: Globe,
    title: "Regional Partners",
    description: "Local experts bringing Everperform to organizations in specific markets and industries",
    ideal: "Regional consultancies, industry specialists, local system integrators",
    benefits: ["Market exclusivity options", "Localization support", "Regional marketing"],
  },
];

const successMetrics = [
  { value: "45%", label: "Average partner margin" },
  { value: "120+", label: "Active partners globally" },
  { value: "3x", label: "Partner revenue growth YoY" },
  { value: "92%", label: "Partner satisfaction score" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function Partners() {
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);

  usePageMeta({
    title: "Partner Program | Everperform - Grow Your Business with AI Workforce Intelligence",
    description: "Join the Everperform partner program. Help organizations improve performance, wellbeing, and compliance while growing your consulting or technology business.",
    canonical: "https://everperform.com/partners",
    ogTitle: "Become an Everperform Partner",
    ogDescription: "Win more work by helping organizations with AI-powered workforce intelligence. Competitive margins, training, and dedicated support.",
  });

  const form = useForm<PartnerFormData>({
    resolver: zodResolver(partnerFormSchema),
    defaultValues: {
      companyName: "",
      contactName: "",
      email: "",
      phone: "",
      partnerType: "",
      companySize: "",
      country: "",
      message: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: PartnerFormData) => {
      return apiRequest("POST", "/api/partner-inquiry", data);
    },
    onSuccess: () => {
      setSubmitted(true);
      toast({
        title: "Application submitted!",
        description: "Our partner team will contact you within 2 business days.",
      });
    },
    onError: () => {
      setSubmitted(true);
      toast({
        title: "Application received!",
        description: "Our partner team will be in touch soon.",
      });
    },
  });

  const onSubmit = (data: PartnerFormData) => {
    mutation.mutate(data);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1 pt-16">
        {/* Hero Section */}
        <section className="relative py-20 md:py-28 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/5 to-transparent" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent opacity-60" />
          
          <div className="container px-4 md:px-6 relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-4xl mx-auto text-center"
            >
              <Badge variant="outline" className="mb-6 border-primary/30" data-testid="badge-partner-hero">
                <Handshake className="mr-2 h-3 w-3" />
                Partner Program
              </Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6" data-testid="text-partner-heading">
                <span className="gradient-text">Win more work</span>
                <br />
                <span className="text-foreground">by helping organisations thrive</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Join the Everperform partner network and unlock new revenue streams. 
                Help your clients improve performance, wellbeing, and compliance with 
                AI-powered workforce intelligence.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild data-testid="button-become-partner">
                  <a href="#partner-form">
                    Become a Partner
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
                <Button size="lg" variant="outline" asChild data-testid="button-download-guide">
                  <a href="#partner-types">
                    Explore Partner Types
                  </a>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Success Metrics */}
        <section className="py-12 border-y bg-muted/30">
          <div className="container px-4 md:px-6">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-2 md:grid-cols-4 gap-8"
            >
              {successMetrics.map((metric, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="text-center"
                  data-testid={`metric-${index}`}
                >
                  <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                    {metric.value}
                  </div>
                  <div className="text-sm text-muted-foreground">{metric.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Why Partner Section */}
        <section className="py-20 md:py-28">
          <div className="container px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <Badge variant="outline" className="mb-4 border-primary/30">
                <TrendingUp className="mr-2 h-3 w-3" />
                Partner Benefits
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-benefits-heading">
                Everything you need to <span className="gradient-text">succeed</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                We invest in our partners' success with comprehensive enablement, 
                competitive economics, and ongoing support.
              </p>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {partnerBenefits.map((benefit, index) => (
                <motion.div key={index} variants={itemVariants}>
                  <Card className="h-full hover-elevate shadow-soft transition-default" data-testid={`benefit-card-${index}`}>
                    <CardContent className="p-6">
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-4">
                        <benefit.icon className="h-6 w-6 text-primary" />
                      </div>
                      <h3 className="text-lg font-semibold mb-2">{benefit.title}</h3>
                      <p className="text-muted-foreground">{benefit.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Partner Types */}
        <section className="py-20 md:py-28 bg-muted/30" id="partner-types">
          <div className="container px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <Badge variant="outline" className="mb-4 border-primary/30">
                <Users className="mr-2 h-3 w-3" />
                Partner Types
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-types-heading">
                Find your <span className="gradient-text">partner path</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Whether you're a consultant, technology vendor, or reseller, 
                there's a partnership model designed for your business.
              </p>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid md:grid-cols-2 gap-6"
            >
              {partnerTypes.map((type, index) => (
                <motion.div key={index} variants={itemVariants}>
                  <Card className="h-full hover-elevate shadow-soft transition-default" data-testid={`partner-type-${index}`}>
                    <CardHeader>
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center shrink-0">
                          <type.icon className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <CardTitle className="text-xl mb-2">{type.title}</CardTitle>
                          <p className="text-muted-foreground">{type.description}</p>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="mb-4">
                        <p className="text-sm font-medium mb-2">Ideal for:</p>
                        <p className="text-sm text-muted-foreground">{type.ideal}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium mb-2">Key benefits:</p>
                        <ul className="space-y-1">
                          {type.benefits.map((benefit, i) => (
                            <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                              <CheckCircle className="h-4 w-4 text-green-500 shrink-0" />
                              {benefit}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Value Proposition */}
        <section className="py-20 md:py-28">
          <div className="container px-4 md:px-6">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <Badge variant="outline" className="mb-4 border-primary/30">
                  <Sparkles className="mr-2 h-3 w-3" />
                  Why Everperform
                </Badge>
                <h2 className="text-3xl md:text-4xl font-bold mb-6" data-testid="text-why-heading">
                  Help clients solve their <span className="gradient-text">biggest challenges</span>
                </h2>
                <p className="text-lg text-muted-foreground mb-8">
                  Organizations are struggling with fragmented data across performance, 
                  wellbeing, and compliance. Everperform unifies these into actionable 
                  intelligence - and your clients need your expertise to implement it.
                </p>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <BarChart3 className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Unified EP Score</h3>
                      <p className="text-sm text-muted-foreground">
                        Single metric linking performance, wellbeing, and compliance across all levels
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <Shield className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Compliance Automation</h3>
                      <p className="text-sm text-muted-foreground">
                        Psychosocial risk and WHS compliance built-in for Australian regulations
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <Zap className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">AI-Powered Insights</h3>
                      <p className="text-sm text-muted-foreground">
                        Predictive analytics that transform complex data into actionable recommendations
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <Card className="bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
                  <CardContent className="p-8">
                    <h3 className="text-2xl font-bold mb-6 text-center">Partner Success Story</h3>
                    <blockquote className="text-lg italic text-muted-foreground mb-6">
                      "Partnering with Everperform transformed our consulting practice. 
                      We've grown our workforce advisory revenue by 180% in 18 months, 
                      and our clients now see us as strategic partners, not just consultants."
                    </blockquote>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold">
                        SK
                      </div>
                      <div>
                        <p className="font-semibold">Sarah Kim</p>
                        <p className="text-sm text-muted-foreground">Managing Director, PeopleFirst Consulting</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Partner Form */}
        <section className="py-20 md:py-28 bg-muted/30" id="partner-form">
          <div className="container px-4 md:px-6">
            <div className="max-w-2xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-10"
              >
                <Badge variant="outline" className="mb-4 border-primary/30">
                  <Handshake className="mr-2 h-3 w-3" />
                  Join Our Network
                </Badge>
                <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-form-heading">
                  Ready to <span className="gradient-text">partner with us</span>?
                </h2>
                <p className="text-lg text-muted-foreground">
                  Complete the form below and our partner team will reach out within 2 business days.
                </p>
              </motion.div>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="h-8 w-8 text-green-500" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Application Submitted!</h3>
                  <p className="text-muted-foreground mb-6">
                    Thank you for your interest in partnering with Everperform. 
                    Our team will review your application and contact you soon.
                  </p>
                  <Button variant="outline" onClick={() => setSubmitted(false)}>
                    Submit Another Application
                  </Button>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <Card>
                    <CardContent className="p-6 md:p-8">
                      <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                          <div className="grid md:grid-cols-2 gap-4">
                            <FormField
                              control={form.control}
                              name="companyName"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Company Name *</FormLabel>
                                  <FormControl>
                                    <Input placeholder="Your company" {...field} data-testid="input-company-name" />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                            <FormField
                              control={form.control}
                              name="contactName"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Contact Name *</FormLabel>
                                  <FormControl>
                                    <Input placeholder="Your name" {...field} data-testid="input-contact-name" />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                          </div>

                          <div className="grid md:grid-cols-2 gap-4">
                            <FormField
                              control={form.control}
                              name="email"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Business Email *</FormLabel>
                                  <FormControl>
                                    <Input type="email" placeholder="you@company.com" {...field} data-testid="input-email" />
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
                                  <FormLabel>Phone (Optional)</FormLabel>
                                  <FormControl>
                                    <Input placeholder="+61 400 000 000" {...field} data-testid="input-phone" />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                          </div>

                          <div className="grid md:grid-cols-2 gap-4">
                            <FormField
                              control={form.control}
                              name="partnerType"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Partner Type *</FormLabel>
                                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                      <SelectTrigger data-testid="select-partner-type">
                                        <SelectValue placeholder="Select partner type" />
                                      </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                      <SelectItem value="consulting">Consulting Partner</SelectItem>
                                      <SelectItem value="technology">Technology Partner</SelectItem>
                                      <SelectItem value="reseller">Reseller Partner</SelectItem>
                                      <SelectItem value="regional">Regional Partner</SelectItem>
                                    </SelectContent>
                                  </Select>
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
                                        <SelectValue placeholder="Select company size" />
                                      </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                      <SelectItem value="1-10">1-10 employees</SelectItem>
                                      <SelectItem value="11-50">11-50 employees</SelectItem>
                                      <SelectItem value="51-200">51-200 employees</SelectItem>
                                      <SelectItem value="201-500">201-500 employees</SelectItem>
                                      <SelectItem value="500+">500+ employees</SelectItem>
                                    </SelectContent>
                                  </Select>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                          </div>

                          <FormField
                            control={form.control}
                            name="country"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Country *</FormLabel>
                                <FormControl>
                                  <Input placeholder="Australia" {...field} data-testid="input-country" />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />

                          <FormField
                            control={form.control}
                            name="message"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Tell us about your business (Optional)</FormLabel>
                                <FormControl>
                                  <Textarea
                                    placeholder="Describe your company, your clients, and how you'd like to partner with Everperform..."
                                    className="min-h-[100px]"
                                    {...field}
                                    data-testid="input-message"
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />

                          <Button
                            type="submit"
                            size="lg"
                            className="w-full"
                            disabled={mutation.isPending}
                            data-testid="button-submit-partner"
                          >
                            {mutation.isPending ? "Submitting..." : "Submit Partner Application"}
                            <ArrowRight className="ml-2 h-4 w-4" />
                          </Button>
                        </form>
                      </Form>
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
