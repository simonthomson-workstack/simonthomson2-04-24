import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowRight, 
  Calendar,
  Sparkles,
  Heart,
  Stethoscope,
  Building2,
  Factory,
  Laptop,
  Landmark,
  Briefcase,
  ShoppingCart,
  GraduationCap,
  Shield,
  AlertTriangle,
  Users,
  TrendingUp,
  CheckCircle
} from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { usePageMeta } from "@/hooks/use-page-meta";

import healthcareImg from "@assets/stock_images/industry_healthcare.jpg";
import financialImg from "@assets/stock_images/industry_financial.jpg";
import manufacturingImg from "@assets/stock_images/industry_manufacturing.jpg";
import technologyImg from "@assets/stock_images/industry_technology.jpg";
import governmentImg from "@assets/stock_images/industry_government.jpg";
import professionalImg from "@assets/stock_images/industry_professional.jpg";
import retailImg from "@assets/stock_images/industry_retail.jpg";
import educationImg from "@assets/stock_images/industry_education.jpg";

const industries = [
  {
    id: "healthcare",
    name: "Healthcare",
    icon: Stethoscope,
    image: healthcareImg,
    tagline: "Protecting those who protect us",
    challenges: [
      "Staff burnout and mental health crises",
      "Patient safety incidents linked to workforce fatigue",
      "Complex regulatory compliance requirements"
    ],
    solutions: [
      "Early burnout detection through AI-powered wellbeing signals",
      "Real-time risk alerts for staffing and fatigue issues",
      "Automated compliance tracking for healthcare regulations"
    ],
    compliance: ["HIPAA", "OSHA Healthcare Standards", "Joint Commission"],
    color: "from-destructive/10 to-destructive/5"
  },
  {
    id: "financial-services",
    name: "Financial Services",
    icon: Building2,
    image: financialImg,
    tagline: "Building trust through transparency",
    challenges: [
      "High-pressure environments affecting employee wellbeing",
      "Stringent regulatory and compliance demands",
      "Risk management across distributed teams"
    ],
    solutions: [
      "Psychosocial risk monitoring for high-stress roles",
      "Unified compliance dashboards for regulatory frameworks",
      "Performance intelligence that balances productivity with wellbeing"
    ],
    compliance: ["APRA CPS 230", "ASIC Requirements", "SOX Compliance"],
    color: "from-primary/10 to-primary/5"
  },
  {
    id: "manufacturing",
    name: "Manufacturing",
    icon: Factory,
    image: manufacturingImg,
    tagline: "Safety meets productivity",
    challenges: [
      "Workplace health and safety incident prevention",
      "Psychosocial hazard management on factory floors",
      "Operational safety across multiple sites"
    ],
    solutions: [
      "Predictive safety analytics to prevent incidents before they occur",
      "WHS compliance automation and real-time monitoring",
      "Cross-site visibility into workforce wellbeing metrics"
    ],
    compliance: ["WHS Act", "ISO 45001", "SafeWork Australia"],
    color: "from-[hsl(var(--chart-4))]/10 to-[hsl(var(--chart-4))]/5"
  },
  {
    id: "technology",
    name: "Technology",
    icon: Laptop,
    image: technologyImg,
    tagline: "Retaining your greatest asset—your people",
    challenges: [
      "High turnover and talent retention in competitive markets",
      "Burnout from always-on culture and tight deadlines",
      "Remote and hybrid work wellbeing challenges"
    ],
    solutions: [
      "AI-driven retention risk prediction and intervention signals",
      "Continuous engagement monitoring for distributed teams",
      "Burnout prevention through workload and wellbeing analytics"
    ],
    compliance: ["SOC 2", "Remote Work Policies", "Data Privacy Standards"],
    color: "from-[hsl(var(--chart-2))]/10 to-[hsl(var(--chart-2))]/5"
  },
  {
    id: "government",
    name: "Government",
    icon: Landmark,
    image: governmentImg,
    tagline: "Accountable, resilient public service",
    challenges: [
      "Public sector accountability and transparency requirements",
      "Complex compliance frameworks across agencies",
      "Workforce resilience during times of change"
    ],
    solutions: [
      "Comprehensive compliance tracking for government standards",
      "Workforce resilience metrics and early intervention",
      "Transparent reporting for public accountability"
    ],
    compliance: ["Public Service Act", "WHS Regulations", "Anti-corruption Frameworks"],
    color: "from-slate-500/10 to-gray-500/10"
  },
  {
    id: "professional-services",
    name: "Professional Services",
    icon: Briefcase,
    image: professionalImg,
    tagline: "Empowering knowledge workers",
    challenges: [
      "Consultant burnout and work-life balance",
      "Maintaining client trust through consistent delivery",
      "Knowledge worker performance optimisation"
    ],
    solutions: [
      "Utilisation monitoring balanced with wellbeing indicators",
      "Client satisfaction linked to employee engagement metrics",
      "Intelligent workload distribution to prevent burnout"
    ],
    compliance: ["Professional Standards", "Industry Certifications", "Privacy Regulations"],
    color: "from-accent/10 to-accent/5"
  },
  {
    id: "retail",
    name: "Retail",
    icon: ShoppingCart,
    image: retailImg,
    tagline: "Engaged teams, exceptional experiences",
    challenges: [
      "High turnover among frontline workers",
      "Inconsistent engagement across locations",
      "Linking employee wellbeing to customer experience"
    ],
    solutions: [
      "Frontline engagement tracking and improvement signals",
      "Multi-location visibility into team health and morale",
      "Correlation analytics between staff wellbeing and sales performance"
    ],
    compliance: ["Fair Work Regulations", "Retail Industry Awards", "WHS Retail Standards"],
    color: "from-[hsl(var(--chart-3))]/10 to-[hsl(var(--chart-3))]/5"
  },
  {
    id: "education",
    name: "Education",
    icon: GraduationCap,
    image: educationImg,
    tagline: "Supporting those who shape the future",
    challenges: [
      "Teacher burnout and staff wellbeing",
      "Student safety and duty of care obligations",
      "Regulatory compliance across educational institutions"
    ],
    solutions: [
      "Staff wellbeing monitoring with early intervention alerts",
      "Compliance tracking for educational regulations",
      "Psychosocial risk management for educational environments"
    ],
    compliance: ["Education Standards", "Child Safety Regulations", "WHS Education"],
    color: "from-[hsl(var(--chart-4))]/10 to-[hsl(var(--chart-4))]/5"
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 }
  }
};

export default function Industries() {
  usePageMeta({
    title: "Industries | Everperform - AI-Powered Workforce Intelligence for Every Sector",
    description: "Discover how Everperform serves Healthcare, Financial Services, Manufacturing, Technology, Government, Professional Services, Retail, and Education with tailored workforce intelligence solutions.",
    canonical: "https://everperform.com/industries",
    ogTitle: "Industries We Serve | Everperform",
    ogDescription: "From healthcare to education, Everperform delivers AI-powered performance, wellbeing, and compliance intelligence tailored to your industry's unique challenges."
  });

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1 pt-16">
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 hero-gradient" />
          <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-primary/10 to-transparent rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-accent/10 to-transparent rounded-full blur-3xl" />
          
          <div className="container relative px-4 md:px-6 py-20 md:py-28">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-4xl mx-auto text-center"
            >
              <Badge variant="secondary" className="mb-6" data-testid="badge-industries-hero">
                Industry Solutions
              </Badge>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 leading-tight">
                Trusted across{" "}
                <span className="gradient-text">every industry</span>
              </h1>
              
              <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Everperform adapts to your sector's unique challenges, delivering AI-powered 
                performance, wellbeing, and compliance intelligence that fits your regulatory 
                landscape and workforce needs.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-primary" />
                  <span>Industry-Specific Compliance</span>
                </div>
                <div className="flex items-center gap-2">
                  <Heart className="h-4 w-4 text-primary" />
                  <span>Tailored Wellbeing Metrics</span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-primary" />
                  <span>Sector Benchmarking</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Industries Grid */}
        <section className="py-16 md:py-24">
          <div className="container px-4 md:px-6">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {industries.map((industry) => (
                <motion.div key={industry.id} variants={itemVariants}>
                  <Card 
                    className="h-full hover-elevate transition-all duration-300 overflow-hidden"
                    data-testid={`card-industry-${industry.id}`}
                  >
                    <div className="relative h-40 overflow-hidden">
                      <img
                        src={industry.image}
                        alt={`${industry.name} industry`}
                        className="w-full h-full object-cover"
                        data-testid={`img-industry-${industry.id}`}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
                      <div className="absolute bottom-3 left-4 right-4 flex items-end gap-3">
                        <div className={`inline-flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br ${industry.color} backdrop-blur-sm border border-white/20 flex-shrink-0`}>
                          <industry.icon className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <CardTitle className="text-lg leading-tight">
                            {industry.name}
                          </CardTitle>
                          <p className="text-xs text-muted-foreground italic">
                            {industry.tagline}
                          </p>
                        </div>
                      </div>
                    </div>
                    <CardContent className="space-y-6 pt-4">
                      {/* Challenges */}
                      <div>
                        <div className="flex items-center gap-2 mb-3">
                          <AlertTriangle className="h-4 w-4 text-destructive" />
                          <span className="text-sm font-medium">Key Challenges</span>
                        </div>
                        <ul className="space-y-2">
                          {industry.challenges.map((challenge, idx) => (
                            <li 
                              key={idx} 
                              className="text-sm text-muted-foreground flex items-start gap-2"
                              data-testid={`text-challenge-${industry.id}-${idx}`}
                            >
                              <span className="text-muted-foreground/50 mt-1">•</span>
                              {challenge}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Solutions */}
                      <div>
                        <div className="flex items-center gap-2 mb-3">
                          <Sparkles className="h-4 w-4 text-primary" />
                          <span className="text-sm font-medium">How Everperform Helps</span>
                        </div>
                        <ul className="space-y-2">
                          {industry.solutions.map((solution, idx) => (
                            <li 
                              key={idx} 
                              className="text-sm text-muted-foreground flex items-start gap-2"
                              data-testid={`text-solution-${industry.id}-${idx}`}
                            >
                              <CheckCircle className="h-4 w-4 text-accent flex-shrink-0 mt-0.5" />
                              {solution}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Compliance Tags */}
                      <div>
                        <div className="flex items-center gap-2 mb-3">
                          <Shield className="h-4 w-4 text-accent" />
                          <span className="text-sm font-medium">Compliance Support</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {industry.compliance.map((item, idx) => (
                            <Badge 
                              key={idx} 
                              variant="secondary" 
                              className="text-xs"
                              data-testid={`badge-compliance-${industry.id}-${idx}`}
                            >
                              {item}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 md:py-20 bg-muted/50">
          <div className="container px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Trusted by organisations across{" "}
                <span className="gradient-text">all sectors</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Our platform adapts to your industry's unique requirements while maintaining 
                the core intelligence that drives meaningful outcomes.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 md:grid-cols-4 gap-8"
            >
              <div className="text-center" data-testid="stat-industries">
                <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">8+</div>
                <p className="text-sm text-muted-foreground">Industries Served</p>
              </div>
              <div className="text-center" data-testid="stat-compliance">
                <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">50+</div>
                <p className="text-sm text-muted-foreground">Compliance Frameworks</p>
              </div>
              <div className="text-center" data-testid="stat-reduction">
                <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">40%</div>
                <p className="text-sm text-muted-foreground">Avg Risk Reduction</p>
              </div>
              <div className="text-center" data-testid="stat-satisfaction">
                <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">95%</div>
                <p className="text-sm text-muted-foreground">Client Satisfaction</p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 md:py-28 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-primary/5 to-accent/10" />
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
          
          <div className="container relative px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="max-w-3xl mx-auto text-center"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
                <Users className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium">Ready for your industry?</span>
              </div>
              
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                See how Everperform works for{" "}
                <span className="gradient-text">your sector</span>
              </h2>
              
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                Book a personalised demo and discover how our AI-powered platform addresses 
                your industry's specific challenges in performance, wellbeing, and compliance.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/demo">
                  <Button size="lg" className="w-full sm:w-auto gap-2" data-testid="button-industries-demo">
                    <Calendar className="h-4 w-4" />
                    Book an Industry Demo
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/solutions">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto gap-2" data-testid="button-industries-solutions">
                    Explore Solutions
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
              
              <p className="text-sm text-muted-foreground mt-6">
                Tailored demonstrations available for your specific industry and compliance needs.
              </p>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
