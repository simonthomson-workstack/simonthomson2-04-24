import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const journeySteps = [
  {
    id: 1,
    number: "01",
    title: "The Challenge",
    subtitle: "Where it all begins",
    description: "Managing workforce data across disconnected systems creates blind spots. Performance reviews live in one tool, wellbeing surveys in another, and compliance in spreadsheets. Your people deserve better.",
    image: "/journey/scene-1.png",
    accent: "from-red-500/20 to-orange-500/10",
  },
  {
    id: 2,
    number: "02",
    title: "Discovery",
    subtitle: "Intelligence at your fingertips",
    description: "Receive personalised insights delivered directly to your device. AI-powered recommendations help you understand what's happening across your organisation before small issues become big problems.",
    image: "/journey/scene-2.png",
    accent: "from-primary/20 to-violet-500/10",
  },
  {
    id: 3,
    number: "03",
    title: "Collaboration",
    subtitle: "Stronger together",
    description: "Work alongside your team to address challenges and celebrate wins. Real-time dashboards keep everyone aligned, while predictive analytics help you stay ahead of the curve.",
    image: "/journey/scene-3.png",
    accent: "from-blue-500/20 to-cyan-500/10",
  },
  {
    id: 4,
    number: "04",
    title: "Transformation",
    subtitle: "The shift happens",
    description: "Experience the evolution from reactive management to proactive leadership. Watch engagement rise, turnover fall, and your organisation thrive with complete visibility.",
    image: "/journey/scene-4.png",
    accent: "from-emerald-500/20 to-teal-500/10",
  },
  {
    id: 5,
    number: "05",
    title: "Complete Visibility",
    subtitle: "The EP Score",
    description: "Gain a unified view of performance, wellbeing, and compliance across your entire organisation. One score, one platform, complete clarity—this is the future of workforce intelligence.",
    image: "/journey/scene-5.png",
    accent: "from-primary/30 to-primary/5",
  },
];

function JourneyStep({ step, index }: { step: typeof journeySteps[0]; index: number }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isEven = index % 2 === 0;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const contentY = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.9, 1, 1, 0.95]);

  return (
    <section
      ref={sectionRef}
      className={`
        relative min-h-screen flex items-center py-24 md:py-32 overflow-hidden
        ${index === 0 ? "bg-slate-950" : ""}
        ${index === 1 ? "bg-slate-900" : ""}
        ${index === 2 ? "bg-slate-950" : ""}
        ${index === 3 ? "bg-slate-900" : ""}
        ${index === 4 ? "bg-slate-950" : ""}
      `}
      data-testid={`journey-step-${step.id}`}
    >
      {/* Background gradient accent */}
      <div className={`absolute inset-0 bg-gradient-to-br ${step.accent} opacity-50`} />
      
      {/* Noise texture overlay */}
      <div className="absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjMwMCIgaGVpZ2h0PSIzMDAiIGZpbHRlcj0idXJsKCNhKSIgb3BhY2l0eT0iMSIvPjwvc3ZnPg==')]" />

      {/* Decorative elements */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[150px]" />

      <div className="container relative px-4 md:px-6 z-10">
        <div className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${isEven ? "" : "lg:flex-row-reverse"}`}>
          {/* Content */}
          <motion.div
            style={{ y: contentY, opacity }}
            className={`${isEven ? "lg:order-1" : "lg:order-2"}`}
          >
            {/* Step number */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="mb-6"
            >
              <span className="text-8xl md:text-9xl font-bold text-white/5 absolute -top-8 -left-4 select-none">
                {step.number}
              </span>
              <span className="relative inline-block px-4 py-2 rounded-full text-sm font-semibold bg-primary/20 text-primary border border-primary/30">
                Step {step.number}
              </span>
            </motion.div>

            {/* Title */}
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight"
            >
              {step.title}
            </motion.h2>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-xl md:text-2xl text-primary font-medium mb-6"
            >
              {step.subtitle}
            </motion.p>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="text-lg md:text-xl text-white/70 leading-relaxed max-w-xl"
            >
              {step.description}
            </motion.p>

            {/* Decorative line */}
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="h-1 w-24 bg-gradient-to-r from-primary to-primary/30 rounded-full mt-8 origin-left"
            />
          </motion.div>

          {/* Image */}
          <motion.div
            style={{ y: imageY, scale }}
            className={`relative ${isEven ? "lg:order-2" : "lg:order-1"}`}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Glow effect behind image */}
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-primary/5 rounded-3xl blur-2xl" />
              
              {/* Image container */}
              <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                <img
                  src={step.image}
                  alt={step.title}
                  className="w-full aspect-[4/3] object-cover"
                />
                
                {/* Image overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />
              </div>

              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                viewport={{ once: true }}
                className="absolute -bottom-4 -right-4 md:-bottom-6 md:-right-6 px-5 py-3 rounded-xl bg-slate-900/90 backdrop-blur-sm border border-white/10 shadow-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-primary animate-pulse" />
                  <span className="text-sm font-medium text-white">{step.subtitle}</span>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Connector to next section */}
      {index < journeySteps.length - 1 && (
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 z-20">
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="w-12 h-12 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center backdrop-blur-sm"
          >
            <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </motion.div>
        </div>
      )}
    </section>
  );
}

export function JourneySection() {
  return (
    <div className="relative" data-testid="journey-section">
      {/* Section Header */}
      <section className="relative py-24 md:py-32 bg-slate-950 overflow-hidden">
        {/* Background elements */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-slate-950 to-slate-950" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/10 rounded-full blur-[150px]" />
        
        <div className="container relative px-4 md:px-6 z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="inline-block px-5 py-2.5 rounded-full text-sm font-semibold bg-primary/20 text-primary border border-primary/30 mb-8"
            >
              The Journey
            </motion.span>
            
            <h2 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              From Challenge
              <br />
              <span className="bg-gradient-to-r from-primary via-violet-400 to-primary bg-clip-text text-transparent">
                to Clarity
              </span>
            </h2>
            
            <p className="text-xl md:text-2xl text-white/60 max-w-2xl mx-auto">
              See how Everperform transforms the way organisations understand and support their workforce.
            </p>

            {/* Scroll indicator */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="mt-16"
            >
              <div className="flex flex-col items-center gap-3 text-white/40">
                <span className="text-sm font-medium">Scroll to explore</span>
                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Journey Steps */}
      {journeySteps.map((step, index) => (
        <JourneyStep key={step.id} step={step} index={index} />
      ))}

      {/* Final CTA Section */}
      <section className="relative py-32 bg-slate-950 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-primary/20 rounded-full blur-[200px]" />
        
        <div className="container relative px-4 md:px-6 z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
              Ready to begin your journey?
            </h3>
            <p className="text-xl text-white/60 mb-10">
              Join hundreds of organisations already transforming their workforce intelligence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/demo"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-primary text-primary-foreground font-semibold text-lg hover:bg-primary/90 transition-colors"
                data-testid="button-journey-cta-demo"
              >
                Start Your Demo
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href="/solutions"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white/10 text-white font-semibold text-lg hover:bg-white/20 transition-colors border border-white/20"
                data-testid="button-journey-cta-solutions"
              >
                Explore Solutions
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
