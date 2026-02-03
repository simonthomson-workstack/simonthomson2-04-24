import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    quote: "Everperform transformed how we understand our workforce. We went from reactive firefighting to proactive support. The AI insights have been game-changing for our leadership team.",
    author: "Sarah Mitchell",
    role: "Chief People Officer",
    company: "Future Advisory",
    initials: "SM",
    rating: 5,
  },
  {
    quote: "The EP Score gives us a single metric to track across our entire organisation. It's become our north star for people decisions. We've seen a 40% reduction in turnover since implementing Everperform.",
    author: "James Chen",
    role: "CEO",
    company: "TechCorp Australia",
    initials: "JC",
    rating: 5,
  },
  {
    quote: "Finally, a platform that connects the dots between performance, wellbeing, and compliance. Our board now has real visibility into psychosocial risk. It's transformed our governance reporting.",
    author: "Dr. Amanda Ross",
    role: "Board Director",
    company: "Northern Health Group",
    initials: "AR",
    rating: 5,
  },
  {
    quote: "The predictive analytics caught burnout signals in our engineering team weeks before it would have become a crisis. That early warning alone paid for the platform many times over.",
    author: "Michael Torres",
    role: "VP of Engineering",
    company: "Quantum Industries",
    initials: "MT",
    rating: 5,
  },
  {
    quote: "WHS compliance used to be a nightmare of spreadsheets and manual processes. Everperform automates everything and gives us audit-ready evidence at the click of a button.",
    author: "Rebecca Liu",
    role: "Head of Compliance",
    company: "Pacific Finance",
    initials: "RL",
    rating: 5,
  },
  {
    quote: "Our managers finally have the guidance they need to support their teams effectively. The real-time insights and recommended actions have made people management so much more effective.",
    author: "David Park",
    role: "HR Director",
    company: "Horizon Group",
    initials: "DP",
    rating: 5,
  },
];

export function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <section ref={sectionRef} className="py-20 md:py-28 bg-card relative overflow-hidden">
      {/* Parallax background */}
      <motion.div 
        className="absolute inset-0 pointer-events-none"
        style={{ y: backgroundY }}
      >
        <div className="absolute top-10 right-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />
      </motion.div>
      
      <div className="container px-4 md:px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <Badge variant="secondary" className="mb-4">Customer Stories</Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Trusted by forward-thinking leaders
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See how organisations are using Everperform to transform their workforce intelligence.
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.author}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="p-6 h-full flex flex-col hover-elevate" data-testid={`testimonial-card-${index}`}>
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                  ))}
                </div>
                
                <Quote className="h-8 w-8 text-primary/20 mb-3" />
                
                <p className="text-muted-foreground flex-grow mb-6">
                  "{testimonial.quote}"
                </p>
                
                <div className="flex items-center gap-3 pt-4 border-t">
                  <Avatar>
                    <AvatarFallback className="bg-primary/10 text-primary">
                      {testimonial.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium text-sm">{testimonial.author}</p>
                    <p className="text-xs text-muted-foreground">
                      {testimonial.role}, {testimonial.company}
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
        
        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 pt-12 border-t"
        >
          <div className="text-center">
            <div className="text-4xl font-bold gradient-text mb-2">50+</div>
            <p className="text-sm text-muted-foreground">Enterprise Customers</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold gradient-text mb-2">25K+</div>
            <p className="text-sm text-muted-foreground">Employees Supported</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold gradient-text mb-2">4.9/5</div>
            <p className="text-sm text-muted-foreground">Customer Rating</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold gradient-text mb-2">98%</div>
            <p className="text-sm text-muted-foreground">Retention Rate</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
