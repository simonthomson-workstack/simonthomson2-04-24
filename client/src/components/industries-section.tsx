import { Link } from "wouter";
import { motion } from "framer-motion";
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
} from "lucide-react";

const industries = [
  {
    name: "Healthcare",
    icon: Stethoscope,
    tagline: "Protecting those who protect us",
    color: "from-destructive/20 to-destructive/10",
    iconColor: "text-destructive",
  },
  {
    name: "Financial Services",
    icon: Building2,
    tagline: "Trust through transparency",
    color: "from-primary/20 to-primary/10",
    iconColor: "text-primary",
  },
  {
    name: "Manufacturing",
    icon: Factory,
    tagline: "Safety meets productivity",
    color: "from-chart-4/20 to-chart-4/10",
    iconColor: "text-chart-4",
  },
  {
    name: "Technology",
    icon: Laptop,
    tagline: "Innovation without burnout",
    color: "from-chart-1/20 to-chart-1/10",
    iconColor: "text-chart-1",
  },
  {
    name: "Government",
    icon: Landmark,
    tagline: "Public trust, private wellbeing",
    color: "from-chart-3/20 to-chart-3/10",
    iconColor: "text-chart-3",
  },
  {
    name: "Professional Services",
    icon: Briefcase,
    tagline: "Excellence through balance",
    color: "from-accent/20 to-accent/10",
    iconColor: "text-accent",
  },
  {
    name: "Retail",
    icon: ShoppingCart,
    tagline: "Engaged teams, happy customers",
    color: "from-chart-5/20 to-chart-5/10",
    iconColor: "text-chart-5",
  },
  {
    name: "Education",
    icon: GraduationCap,
    tagline: "Nurturing those who nurture",
    color: "from-chart-2/20 to-chart-2/10",
    iconColor: "text-chart-2",
  },
];

const topRow = industries.slice(0, 4);
const bottomRow = industries.slice(4);

export function IndustriesSection() {
  return (
    <section
      className="py-16 md:py-20 relative overflow-hidden"
      id="industries"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      <div className="container px-4 md:px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <Badge
            variant="outline"
            className="mb-4 border-primary/30 glass-badge"
            data-testid="badge-industries"
          >
            Industry Solutions
          </Badge>
          <h2
            className="text-3xl md:text-4xl font-bold mb-4 gradient-text"
            data-testid="text-industries-heading"
          >
            Trusted across industries
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Tailored workforce intelligence for every sector.
          </p>
        </motion.div>
      </div>

      {/* Two-Row Carousel Container */}
      <div className="relative space-y-4">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 md:w-40 z-10 pointer-events-none" style={{ background: 'linear-gradient(to right, var(--scroll-bg, hsl(var(--background))), transparent)' }} />
        <div className="absolute right-0 top-0 bottom-0 w-24 md:w-40 z-10 pointer-events-none" style={{ background: 'linear-gradient(to left, var(--scroll-bg, hsl(var(--background))), transparent)' }} />

        {/* Top row - scrolling left */}
        <motion.div
          className="flex gap-4 py-2"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 25,
              ease: "linear",
            },
          }}
        >
          {[...topRow, ...topRow, ...topRow, ...topRow].map(
            (industry, index) => (
              <Link key={`top-${industry.name}-${index}`} href="/industries">
                <Card
                  className="hover-elevate cursor-pointer group flex-shrink-0 w-64 shadow-soft transition-default glass-card"
                  data-testid={`industry-card-${industry.name.toLowerCase().replace(/\s+/g, "-")}-${index}`}
                >
                  <CardContent className="p-5">
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${industry.color} glass-badge flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <industry.icon
                        className={`h-6 w-6 ${industry.iconColor}`}
                      />
                    </div>
                    <h3 className="font-semibold mb-1">{industry.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {industry.tagline}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ),
          )}
        </motion.div>

        {/* Bottom row - scrolling right */}
        <motion.div
          className="flex gap-4 py-2"
          animate={{ x: ["-50%", "0%"] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 30,
              ease: "linear",
            },
          }}
        >
          {[...bottomRow, ...bottomRow, ...bottomRow, ...bottomRow].map(
            (industry, index) => (
              <Link key={`bottom-${industry.name}-${index}`} href="/industries">
                <Card
                  className="hover-elevate cursor-pointer group flex-shrink-0 w-64 shadow-soft transition-default glass-card"
                  data-testid={`industry-card-${industry.name.toLowerCase().replace(/\s+/g, "-")}-bottom-${index}`}
                >
                  <CardContent className="p-5">
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${industry.color} glass-badge flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <industry.icon
                        className={`h-6 w-6 ${industry.iconColor}`}
                      />
                    </div>
                    <h3 className="font-semibold mb-1">{industry.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {industry.tagline}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ),
          )}
        </motion.div>
      </div>

      <div className="container px-4 md:px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-10"
        >
          <Link href="/industries">
            <Button variant="outline" data-testid="button-view-industries">
              Explore all industries
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
