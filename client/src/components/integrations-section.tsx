import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { 
  Database, 
  MessageSquare, 
  Calendar, 
  FileSpreadsheet, 
  Users, 
  Building2,
  Layers,
  Zap,
  ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

const integrations = [
  {
    name: "HRIS Systems",
    description: "Connect with BambooHR, Workday, SAP SuccessFactors, and more",
    icon: Users,
    category: "HR",
  },
  {
    name: "Communication",
    description: "Slack, Microsoft Teams, Google Workspace integration",
    icon: MessageSquare,
    category: "Communication",
  },
  {
    name: "Productivity",
    description: "Jira, Asana, Monday.com, and project management tools",
    icon: Calendar,
    category: "Productivity",
  },
  {
    name: "Finance",
    description: "Connect payroll and financial systems for complete visibility",
    icon: FileSpreadsheet,
    category: "Finance",
  },
  {
    name: "WHS Systems",
    description: "Safety platforms, incident management, and compliance tools",
    icon: Building2,
    category: "Compliance",
  },
  {
    name: "Data Warehouse",
    description: "Snowflake, BigQuery, Redshift for enterprise analytics",
    icon: Database,
    category: "Data",
  },
];

export function IntegrationsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <section ref={sectionRef} id="integrations" className="py-20 md:py-28 bg-card relative overflow-hidden">
      {/* Parallax background */}
      <motion.div 
        className="absolute inset-0 pointer-events-none"
        style={{ y: backgroundY }}
      >
        <div className="absolute top-10 left-10 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-72 h-72 bg-accent/5 rounded-full blur-3xl" />
      </motion.div>
      
      <div className="container px-4 md:px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <Badge variant="secondary" className="mb-4">Integrations</Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Connect your entire tech stack
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everperform integrates seamlessly with your existing HR, productivity, and business systems—no data silos, no manual imports.
          </p>
        </motion.div>
        
        {/* Integration Flow Visual */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto mb-12"
        >
          <Card className="p-8 relative overflow-hidden shadow-soft">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/5" />
            
            <div className="relative grid grid-cols-3 gap-4 md:gap-8 items-center">
              {/* Left: Data Sources */}
              <div className="space-y-3 relative">
                <p className="text-xs text-muted-foreground text-center mb-2">Your Systems</p>
                {[Users, MessageSquare, Calendar, FileSpreadsheet].map((Icon, i) => (
                  <motion.div
                    key={i}
                    initial={{ x: -20, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.4, delay: 0.1 * i }}
                    viewport={{ once: true }}
                    className="h-12 rounded-lg bg-muted flex items-center justify-center"
                  >
                    <Icon className="h-5 w-5 text-muted-foreground" />
                  </motion.div>
                ))}
              </div>
              
              {/* Connecting lines - Left to Center */}
              <div className="absolute left-[33%] top-1/2 -translate-y-1/2 w-[8%] hidden md:flex flex-col justify-center gap-3 ml-[0px] mr-[0px]">
                {[0, 1, 2, 3].map((i) => (
                  <motion.div
                    key={`left-line-${i}`}
                    initial={{ scaleX: 0, opacity: 0 }}
                    whileInView={{ scaleX: 1, opacity: 1 }}
                    transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                    viewport={{ once: true }}
                    className="h-[2px] bg-gradient-to-r from-muted-foreground/20 to-primary/40 origin-left"
                  />
                ))}
              </div>
              
              {/* Center: Everperform */}
              <div className="flex flex-col items-center">
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="h-24 w-24 md:h-28 md:w-28 rounded-2xl p-[2px] bg-gradient-to-br from-primary to-accent shadow-lg mb-4"
                >
                  <div className="h-full w-full rounded-[14px] bg-card flex flex-col items-center justify-center">
                    <svg width="40" height="40" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="mb-1">
                      <defs>
                        <linearGradient id="integrationLogoGradient" x1="0%" y1="100%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#3831FA" />
                          <stop offset="50%" stopColor="#5B55FB" />
                          <stop offset="100%" stopColor="#8380FC" />
                        </linearGradient>
                      </defs>
                      <circle cx="16" cy="16" r="12" stroke="url(#integrationLogoGradient)" strokeWidth="7" fill="none" />
                    </svg>
                    <span className="text-xs font-medium">Everperform</span>
                  </div>
                </motion.div>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Zap className="h-3 w-3" />
                  <span>AI Processing</span>
                </div>
              </div>
              
              {/* Connecting lines - Center to Right */}
              <div className="absolute right-[33%] top-1/2 -translate-y-1/2 w-[8%] hidden md:flex flex-col justify-center gap-3 ml-[0px] mr-[0px]">
                {[0, 1, 2, 3].map((i) => (
                  <motion.div
                    key={`right-line-${i}`}
                    initial={{ scaleX: 0, opacity: 0 }}
                    whileInView={{ scaleX: 1, opacity: 1 }}
                    transition={{ duration: 0.4, delay: 0.5 + i * 0.1 }}
                    viewport={{ once: true }}
                    className="h-[2px] bg-gradient-to-r from-primary/40 to-accent/30 origin-left"
                  />
                ))}
              </div>
              
              {/* Right: Outputs */}
              <div className="space-y-3">
                <p className="text-xs text-muted-foreground text-center mb-2">Intelligence</p>
                <motion.div
                  initial={{ x: 20, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.4, delay: 0.1 }}
                  viewport={{ once: true }}
                  className="h-12 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center px-3"
                >
                  <span className="text-xs font-medium">EP Score</span>
                </motion.div>
                <motion.div
                  initial={{ x: 20, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                  viewport={{ once: true }}
                  className="h-12 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center px-3"
                >
                  <span className="text-xs font-medium">Insights</span>
                </motion.div>
                <motion.div
                  initial={{ x: 20, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.4, delay: 0.3 }}
                  viewport={{ once: true }}
                  className="h-12 rounded-lg bg-chart-3/10 border border-chart-3/20 flex items-center justify-center px-3"
                >
                  <span className="text-xs font-medium">Compliance</span>
                </motion.div>
                <motion.div
                  initial={{ x: 20, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.4, delay: 0.4 }}
                  viewport={{ once: true }}
                  className="h-12 rounded-lg bg-chart-4/10 border border-chart-4/20 flex items-center justify-center px-3"
                >
                  <span className="text-xs font-medium">Actions</span>
                </motion.div>
              </div>
            </div>
          </Card>
        </motion.div>
        
        {/* Integration Categories */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {integrations.map((integration, index) => (
            <motion.div
              key={integration.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="p-5 h-full hover-elevate shadow-soft transition-default" data-testid={`integration-${integration.category.toLowerCase()}`}>
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <integration.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{integration.name}</h3>
                    <p className="text-sm text-muted-foreground">{integration.description}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
        
        <div className="text-center">
          <Link href="/demo">
            <Button variant="outline" className="gap-2" data-testid="button-view-integrations">
              View All Integrations
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
