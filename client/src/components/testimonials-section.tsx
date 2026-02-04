import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "Everperform transformed how we understand our workforce. We went from reactive firefighting to proactive support. The AI insights have been game-changing for our leadership team—we can now predict issues before they become problems.",
    author: "Sarah Mitchell",
    role: "Chief People Officer",
    company: "Future Advisory",
    initials: "SM",
    metric: "40%",
    metricLabel: "reduction in turnover",
    bgGradient: "from-primary/20 via-primary/10 to-transparent",
  },
  {
    quote:
      "The EP Score gives us a single metric to track across our entire organisation. It's become our north star for people decisions. Board reporting has never been simpler—or more insightful.",
    author: "James Chen",
    role: "CEO",
    company: "TechCorp Australia",
    initials: "JC",
    metric: "3x",
    metricLabel: "faster reporting",
    bgGradient: "from-accent/20 via-accent/10 to-transparent",
  },
  {
    quote:
      "Finally, a platform that connects the dots between performance, wellbeing, and compliance. Our board now has real visibility into psychosocial risk. It's transformed our governance reporting completely.",
    author: "Dr. Amanda Ross",
    role: "Board Director",
    company: "Northern Health Group",
    initials: "AR",
    metric: "100%",
    metricLabel: "WHS compliance",
    bgGradient: "from-green-500/20 via-green-500/10 to-transparent",
  },
  {
    quote:
      "The predictive analytics caught burnout signals in our engineering team weeks before it would have become a crisis. That early warning alone paid for the platform many times over.",
    author: "Michael Torres",
    role: "VP of Engineering",
    company: "Quantum Industries",
    initials: "MT",
    metric: "23%",
    metricLabel: "productivity gain",
    bgGradient: "from-blue-500/20 via-blue-500/10 to-transparent",
  },
];

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const goToNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const goToPrevious = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const activeTestimonial = testimonials[activeIndex];

  return (
    <section className="py-20 md:py-28 relative overflow-hidden">
      {/* Dynamic gradient background */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className={`absolute inset-0 bg-gradient-to-br ${activeTestimonial.bgGradient}`}
        />
      </AnimatePresence>
      
      <div className="container relative px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <Badge variant="secondary" className="mb-4 glass-badge">
            Customer Stories
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Trusted by the leading
            <br />
            <span className="gradient-text">people-first teams</span>
          </h2>
        </motion.div>

        {/* Main testimonial display */}
        <div className="max-w-5xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center"
            >
              {/* Left side - Quote */}
              <div className="relative">
                <Quote className="absolute -top-6 -left-4 h-16 w-16 text-primary/10" />
                <blockquote className="text-xl md:text-2xl lg:text-3xl font-medium leading-relaxed mb-8 relative z-10">
                  "{activeTestimonial.quote}"
                </blockquote>
                
                <div className="flex items-center gap-4">
                  {/* Avatar */}
                  <div className="h-14 w-14 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-lg font-bold text-white">
                    {activeTestimonial.initials}
                  </div>
                  <div>
                    <p className="font-semibold text-lg">{activeTestimonial.author}</p>
                    <p className="text-muted-foreground">
                      {activeTestimonial.role} at {activeTestimonial.company}
                    </p>
                  </div>
                </div>
              </div>

              {/* Right side - Metric card */}
              <div className="flex justify-center lg:justify-end">
                <div className="glass-card-elevated p-8 md:p-10 rounded-2xl text-center max-w-sm">
                  <div className="text-6xl md:text-7xl lg:text-8xl font-bold gradient-text mb-2">
                    {activeTestimonial.metric}
                  </div>
                  <p className="text-lg text-muted-foreground">
                    {activeTestimonial.metricLabel}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-12">
            <Button
              variant="outline"
              size="icon"
              onClick={goToPrevious}
              className="glass-card"
              data-testid="button-testimonial-prev"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            
            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === activeIndex 
                      ? "w-8 bg-primary" 
                      : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                  }`}
                  data-testid={`button-testimonial-dot-${index}`}
                />
              ))}
            </div>
            
            <Button
              variant="outline"
              size="icon"
              onClick={goToNext}
              className="glass-card"
              data-testid="button-testimonial-next"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Company tabs below */}
        <div className="flex flex-wrap justify-center gap-4 mt-16">
          {testimonials.map((testimonial, index) => (
            <Button
              key={testimonial.company}
              variant={index === activeIndex ? "default" : "outline"}
              onClick={() => setActiveIndex(index)}
              className="rounded-full"
              data-testid={`button-testimonial-company-${index}`}
            >
              {testimonial.company}
            </Button>
          ))}
        </div>
      </div>
    </section>
  );
}
