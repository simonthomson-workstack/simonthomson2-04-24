import { motion } from "framer-motion";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Star } from "lucide-react";

const testimonials = [
  {
    quote:
      "Everperform transformed how we understand our workforce. We went from reactive firefighting to proactive support. The AI insights have been game-changing for our leadership team.",
    author: "Sarah Mitchell",
    role: "Chief People Officer",
    company: "Future Advisory",
    initials: "SM",
    rating: 5,
  },
  {
    quote:
      "The EP Score gives us a single metric to track across our entire organisation. It's become our north star for people decisions. We've seen a 40% reduction in turnover since implementing Everperform.",
    author: "James Chen",
    role: "CEO",
    company: "TechCorp Australia",
    initials: "JC",
    rating: 5,
  },
  {
    quote:
      "Finally, a platform that connects the dots between performance, wellbeing, and compliance. Our board now has real visibility into psychosocial risk. It's transformed our governance reporting.",
    author: "Dr. Amanda Ross",
    role: "Board Director",
    company: "Northern Health Group",
    initials: "AR",
    rating: 5,
  },
  {
    quote:
      "The predictive analytics caught burnout signals in our engineering team weeks before it would have become a crisis. That early warning alone paid for the platform many times over.",
    author: "Michael Torres",
    role: "VP of Engineering",
    company: "Quantum Industries",
    initials: "MT",
    rating: 5,
  },
  {
    quote:
      "WHS compliance used to be a nightmare of spreadsheets and manual processes. Everperform automates everything and gives us audit-ready evidence at the click of a button.",
    author: "Rebecca Liu",
    role: "Head of Compliance",
    company: "Pacific Finance",
    initials: "RL",
    rating: 5,
  },
  {
    quote:
      "Our managers finally have the guidance they need to support their teams effectively. The real-time insights and recommended actions have made people management so much more effective.",
    author: "David Park",
    role: "HR Director",
    company: "Horizon Group",
    initials: "DP",
    rating: 5,
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-16 md:py-20 bg-card overflow-hidden">
      <div className="container px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <Badge variant="secondary" className="mb-4">
            Customer Stories
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Trusted by forward-thinking leaders
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See how organisations are using Everperform to transform their
            workforce intelligence.
          </p>
        </motion.div>
      </div>

      {/* Carousel Container */}
      <div className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 md:w-40 bg-gradient-to-r from-card to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 md:w-40 bg-gradient-to-l from-card to-transparent z-10 pointer-events-none" />

        {/* Scrolling container */}
        <motion.div
          className="flex gap-6 py-4 px-4"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 45,
              ease: "linear",
            },
          }}
        >
          {/* Double the testimonials for seamless loop */}
          {[...testimonials, ...testimonials].map((testimonial, index) => (
            <div
              key={`${testimonial.author}-${index}`}
              className="flex-shrink-0 w-80"
            >
              {/* Speech Bubble Card */}
              <Card
                className="p-5 relative bg-background border shadow-soft rounded-2xl rounded-bl-sm"
                data-testid={`testimonial-card-${index}`}
              >
                {/* Quote content */}
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-3.5 w-3.5 fill-yellow-500 text-yellow-500"
                    />
                  ))}
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed">
                  "{testimonial.quote}"
                </p>
              </Card>

              {/* Author info below bubble */}
              <div className="flex items-center gap-3 mt-4 ml-2">
                <Avatar className="h-10 w-10">
                  <AvatarFallback className="bg-primary/10 text-primary text-sm">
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
            </div>
          ))}
        </motion.div>
      </div>

      <div className="container px-4 md:px-6">
        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-14 pt-10 border-t"
        >
          <div className="text-center">
            <div className="text-[28px] md:text-[32px] font-bold gradient-text mb-1">
              50+
            </div>
            <p className="text-sm text-muted-foreground">
              Enterprise Customers
            </p>
          </div>
          <div className="text-center">
            <div className="text-[28px] md:text-[32px] font-bold gradient-text mb-1">
              25K+
            </div>
            <p className="text-sm text-muted-foreground">Employees Supported</p>
          </div>
          <div className="text-center">
            <div className="text-[28px] md:text-[32px] font-bold gradient-text mb-1">
              4.9/5
            </div>
            <p className="text-sm text-muted-foreground">Customer Rating</p>
          </div>
          <div className="text-center">
            <div className="text-[28px] md:text-[32px] font-bold gradient-text mb-1">
              98%
            </div>
            <p className="text-sm text-muted-foreground">Retention Rate</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
