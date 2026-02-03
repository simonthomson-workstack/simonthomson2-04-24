import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { 
  Brain, 
  LineChart, 
  Shield, 
  Users, 
  Zap, 
  BarChart3,
  Bell,
  FileCheck,
  Target,
  Clock,
  Lock,
  Sparkles
} from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI Intelligence Engine",
    description: "Our proprietary AI continuously learns from every interaction, improving predictions and recommendations.",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: LineChart,
    title: "Predictive Analytics",
    description: "Forecast burnout, turnover, and performance trends weeks before they impact your organisation.",
    color: "text-chart-2",
    bgColor: "bg-chart-2/10",
  },
  {
    icon: Shield,
    title: "Compliance Automation",
    description: "Automated WHS compliance tracking with audit-ready evidence and board-level governance reports.",
    color: "text-chart-3",
    bgColor: "bg-chart-3/10",
  },
  {
    icon: Users,
    title: "Manager Guidance",
    description: "Real-time recommendations help managers support their teams with data-driven insights.",
    color: "text-chart-4",
    bgColor: "bg-chart-4/10",
  },
  {
    icon: Zap,
    title: "Continuous Monitoring",
    description: "Move beyond annual surveys to always-on intelligence that captures the pulse of your workforce.",
    color: "text-yellow-500",
    bgColor: "bg-yellow-500/10",
  },
  {
    icon: BarChart3,
    title: "Executive Dashboards",
    description: "Board-ready visualisations that translate complex data into actionable strategic insights.",
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
  },
  {
    icon: Bell,
    title: "Smart Alerts",
    description: "Proactive notifications when teams or individuals show early warning signs of issues.",
    color: "text-red-500",
    bgColor: "bg-red-500/10",
  },
  {
    icon: FileCheck,
    title: "Evidence Logging",
    description: "Automatic documentation of actions, interventions, and outcomes for complete audit trails.",
    color: "text-green-500",
    bgColor: "bg-green-500/10",
  },
  {
    icon: Target,
    title: "Goal Alignment",
    description: "Connect individual objectives to team and organisational outcomes with intelligent tracking.",
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
  },
  {
    icon: Clock,
    title: "Time Intelligence",
    description: "Understand work patterns, capacity, and sustainable performance over time.",
    color: "text-orange-500",
    bgColor: "bg-orange-500/10",
  },
  {
    icon: Lock,
    title: "Enterprise Security",
    description: "SOC 2, ISO 27001, GDPR compliant with role-based access and full audit trails.",
    color: "text-slate-500",
    bgColor: "bg-slate-500/10",
  },
  {
    icon: Sparkles,
    title: "Adaptive Learning",
    description: "The platform gets smarter over time, adapting to your organisation's unique patterns.",
    color: "text-pink-500",
    bgColor: "bg-pink-500/10",
  },
];

export function FeaturesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], [70, -70]);

  return (
    <section ref={sectionRef} className="py-20 md:py-28 relative overflow-hidden">
      {/* Parallax background */}
      <motion.div 
        className="absolute inset-0 pointer-events-none"
        style={{ y: backgroundY }}
      >
        <div className="absolute -top-20 left-1/3 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />
      </motion.div>
      
      <div className="container px-4 md:px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <Badge variant="secondary" className="mb-4">Features</Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Everything you need for workforce intelligence
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A comprehensive suite of tools designed to help you understand, support, and optimise your workforce.
          </p>
        </motion.div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              viewport={{ once: true }}
            >
              <Card className="p-5 h-full hover-elevate" data-testid={`feature-${feature.title.toLowerCase().replace(/\s+/g, '-')}`}>
                <div className={`h-10 w-10 rounded-lg ${feature.bgColor} flex items-center justify-center mb-4`}>
                  <feature.icon className={`h-5 w-5 ${feature.color}`} />
                </div>
                <h3 className="font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
