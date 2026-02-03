import { useRef } from "react";
import { Link } from "wouter";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Stethoscope, 
  Building2, 
  Factory, 
  Laptop, 
  Landmark, 
  Briefcase,
  ShoppingCart,
  GraduationCap,
  ArrowRight,
  Sparkles
} from "lucide-react";

const industries = [
  {
    name: "Healthcare",
    icon: Stethoscope,
    tagline: "Protecting those who protect us",
    color: "from-red-500/20 to-pink-500/20",
    iconColor: "text-red-500",
  },
  {
    name: "Financial Services",
    icon: Building2,
    tagline: "Trust through transparency",
    color: "from-blue-500/20 to-cyan-500/20",
    iconColor: "text-blue-500",
  },
  {
    name: "Manufacturing",
    icon: Factory,
    tagline: "Safety meets productivity",
    color: "from-orange-500/20 to-amber-500/20",
    iconColor: "text-orange-500",
  },
  {
    name: "Technology",
    icon: Laptop,
    tagline: "Innovation without burnout",
    color: "from-violet-500/20 to-purple-500/20",
    iconColor: "text-violet-500",
  },
  {
    name: "Government",
    icon: Landmark,
    tagline: "Public trust, private wellbeing",
    color: "from-emerald-500/20 to-teal-500/20",
    iconColor: "text-emerald-500",
  },
  {
    name: "Professional Services",
    icon: Briefcase,
    tagline: "Excellence through balance",
    color: "from-indigo-500/20 to-blue-500/20",
    iconColor: "text-indigo-500",
  },
  {
    name: "Retail",
    icon: ShoppingCart,
    tagline: "Engaged teams, happy customers",
    color: "from-pink-500/20 to-rose-500/20",
    iconColor: "text-pink-500",
  },
  {
    name: "Education",
    icon: GraduationCap,
    tagline: "Nurturing those who nurture",
    color: "from-cyan-500/20 to-sky-500/20",
    iconColor: "text-cyan-500",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
    },
  },
};

export function IndustriesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const gradientY = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section ref={sectionRef} className="py-20 md:py-28 relative overflow-hidden" id="industries">
      <motion.div 
        className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent"
        style={{ y: gradientY }}
      />
      
      <div className="container px-4 md:px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <Badge variant="outline" className="mb-4 border-primary/30" data-testid="badge-industries">
            <Sparkles className="mr-2 h-3 w-3" />
            Industry Solutions
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 gradient-text" data-testid="text-industries-heading">
            Trusted across industries
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From healthcare to technology, Everperform delivers tailored workforce intelligence 
            that addresses the unique challenges of each sector.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10"
        >
          {industries.map((industry) => (
            <motion.div key={industry.name} variants={itemVariants}>
              <Link href="/industries">
                <Card 
                  className="hover-elevate cursor-pointer group h-full"
                  data-testid={`industry-card-${industry.name.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <CardContent className="p-4 md:p-6">
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${industry.color} flex items-center justify-center mb-3 group-hover:scale-105 transition-transform`}>
                      <industry.icon className={`h-6 w-6 ${industry.iconColor}`} />
                    </div>
                    <h3 className="font-semibold text-sm md:text-base mb-1">{industry.name}</h3>
                    <p className="text-xs md:text-sm text-muted-foreground">{industry.tagline}</p>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center"
        >
          <Link href="/industries">
            <Button variant="outline" size="lg" data-testid="button-view-industries">
              Explore all industries
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
