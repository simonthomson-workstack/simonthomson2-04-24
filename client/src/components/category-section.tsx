import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Activity, Heart, Shield, ArrowRight } from "lucide-react";

export function CategorySection() {
  return (
    <section className="py-20 md:py-28 bg-card">
      <div className="container px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Badge variant="secondary" className="mb-4">Category Defining</Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Performance, Wellbeing & Compliance Intelligence
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            A new category of workforce intelligence that unites performance data, wellbeing insight, 
            and compliance assurance into one adaptive system.
          </p>
        </motion.div>
        
        {/* EP Score + Three Pillars */}
        <div className="max-w-5xl mx-auto mb-16">
          {/* Center EP Score */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex justify-center mb-12"
          >
            <div className="h-32 w-32 md:h-40 md:w-40 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-xl">
              <div className="h-28 w-28 md:h-36 md:w-36 rounded-full bg-card flex flex-col items-center justify-center">
                <span className="text-xs text-muted-foreground">EP Score</span>
                <span className="text-3xl md:text-4xl font-bold gradient-text">87</span>
              </div>
            </div>
          </motion.div>
          
          {/* Three Pillars - Equal Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Performance */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="p-6 h-full text-center hover-elevate">
                <div className="h-14 w-14 rounded-xl bg-chart-1/10 flex items-center justify-center mx-auto mb-4">
                  <Activity className="h-7 w-7 text-chart-1" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Performance</h3>
                <p className="text-sm text-muted-foreground mb-3">Measurable Outcomes</p>
                <p className="text-sm text-muted-foreground">
                  Track productivity, goals, and team effectiveness with AI-powered analytics.
                </p>
              </Card>
            </motion.div>
            
            {/* Wellbeing */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="p-6 h-full text-center hover-elevate">
                <div className="h-14 w-14 rounded-xl bg-chart-2/10 flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-7 w-7 text-chart-2" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Wellbeing</h3>
                <p className="text-sm text-muted-foreground mb-3">Human Sustainability</p>
                <p className="text-sm text-muted-foreground">
                  Monitor engagement, prevent burnout, and support employee health proactively.
                </p>
              </Card>
            </motion.div>
            
            {/* Compliance */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <Card className="p-6 h-full text-center hover-elevate">
                <div className="h-14 w-14 rounded-xl bg-chart-3/10 flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-7 w-7 text-chart-3" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Compliance</h3>
                <p className="text-sm text-muted-foreground mb-3">Organisational Trust</p>
                <p className="text-sm text-muted-foreground">
                  Ensure WHS compliance, manage psychosocial risk, and protect your organisation.
                </p>
              </Card>
            </motion.div>
          </div>
        </div>
        
        {/* Value Props */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto"
        >
          <div className="text-center p-6 rounded-xl bg-background border">
            <h4 className="font-semibold mb-2 text-chart-1">Performance drives growth</h4>
            <p className="text-sm text-muted-foreground">
              Measurable outcomes that connect individual effort to business results.
            </p>
          </div>
          <div className="text-center p-6 rounded-xl bg-background border">
            <h4 className="font-semibold mb-2 text-chart-2">Wellbeing sustains it</h4>
            <p className="text-sm text-muted-foreground">
              You can't perform well without feeling supported. Human sustainability matters.
            </p>
          </div>
          <div className="text-center p-6 rounded-xl bg-background border">
            <h4 className="font-semibold mb-2 text-chart-3">Compliance protects it</h4>
            <p className="text-sm text-muted-foreground">
              Meeting regulatory obligations while building genuine organisational trust.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
