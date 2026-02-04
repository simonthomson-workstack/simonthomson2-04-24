import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Lottie from "lottie-react";

const pulseAnimation = {
  nm: "Main Scene",
  ddd: 0,
  h: 512,
  w: 512,
  meta: { g: "@lottiefiles/creator 1.73.0" },
  layers: [
    {
      ty: 4,
      nm: "Ellipse 3",
      sr: 1,
      st: 0,
      op: 150,
      ip: 0,
      hd: false,
      ddd: 0,
      bm: 0,
      hasMask: false,
      ao: 0,
      ks: {
        a: { a: 0, k: [0, 0] },
        s: {
          a: 1,
          k: [
            { o: { x: 0.333, y: 0 }, i: { x: 0.667, y: 1 }, s: [100, 100], t: 0 },
            { o: { x: 0.167, y: 0 }, i: { x: 0.667, y: 1 }, s: [150, 150], t: 30 },
            { s: [250, 250], t: 60 },
          ],
        },
        sk: { a: 0, k: 0 },
        p: { a: 0, k: [256, 256] },
        r: { a: 0, k: 0 },
        sa: { a: 0, k: 0 },
        o: {
          a: 1,
          k: [
            { o: { x: 0.333, y: 0 }, i: { x: 0.667, y: 1 }, s: [100], t: 0 },
            { o: { x: 0.167, y: 0 }, i: { x: 0.667, y: 1 }, s: [50], t: 30 },
            { s: [0], t: 60 },
          ],
        },
      },
      shapes: [
        {
          ty: "el",
          d: 1,
          s: { a: 0, k: [100, 100] },
          p: { a: 0, k: [0, 0] },
          nm: "Ellipse Path 1",
          hd: false,
        },
        {
          ty: "fl",
          c: { a: 0, k: [0.22, 0.19, 0.98, 1] },
          o: { a: 0, k: 100 },
          r: 1,
          bm: 0,
          nm: "Fill 1",
          hd: false,
        },
      ],
      ind: 1,
    },
    {
      ty: 4,
      nm: "Ellipse 2",
      sr: 1,
      st: 0,
      op: 150,
      ip: 0,
      hd: false,
      ddd: 0,
      bm: 0,
      hasMask: false,
      ao: 0,
      ks: {
        a: { a: 0, k: [0, 0] },
        s: { a: 0, k: [100, 100] },
        sk: { a: 0, k: 0 },
        p: { a: 0, k: [256, 256] },
        r: { a: 0, k: 0 },
        sa: { a: 0, k: 0 },
        o: { a: 0, k: 100 },
      },
      shapes: [
        {
          ty: "el",
          d: 1,
          s: { a: 0, k: [50, 50] },
          p: { a: 0, k: [0, 0] },
          nm: "Ellipse Path 1",
          hd: false,
        },
        {
          ty: "fl",
          c: { a: 0, k: [0.22, 0.19, 0.98, 1] },
          o: { a: 0, k: 100 },
          r: 1,
          bm: 0,
          nm: "Fill 1",
          hd: false,
        },
      ],
      ind: 2,
    },
  ],
  v: "5.12.1",
  fr: 30,
  op: 60,
  ip: 0,
  assets: [],
};

const journeySteps = [
  {
    id: 1,
    title: "The Challenge",
    description: "Managing workforce data across disconnected systems creates blind spots and inefficiencies.",
    image: "/journey/scene-1.png",
  },
  {
    id: 2,
    title: "Discovery",
    description: "Receive personalised insights and recommendations directly to your device.",
    image: "/journey/scene-2.png",
  },
  {
    id: 3,
    title: "Collaboration",
    description: "Work together with your team to address challenges and celebrate wins.",
    image: "/journey/scene-3.png",
  },
  {
    id: 4,
    title: "Transformation",
    description: "Experience the shift from reactive management to proactive leadership.",
    image: "/journey/scene-4.png",
  },
  {
    id: 5,
    title: "Complete Visibility",
    description: "Gain a unified view of performance, wellbeing, and compliance across your organisation.",
    image: "/journey/scene-5.png",
  },
];

const ConnectorLine = ({ isActive }: { isActive: boolean }) => (
  <svg
    width="24"
    height="72"
    viewBox="0 0 24 72"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={`transition-colors duration-300 ${isActive ? "text-primary" : "text-muted-foreground/30"}`}
  >
    <defs>
      <radialGradient
        id="glow"
        cx="0"
        cy="0"
        r="1"
        gradientUnits="userSpaceOnUse"
        gradientTransform="translate(12 16) rotate(90) scale(12)"
      >
        <stop stopColor="currentColor" stopOpacity="0.28" />
        <stop offset="1" stopColor="currentColor" stopOpacity="0" />
      </radialGradient>
    </defs>
    <line x1="12" y1="10" x2="12" y2="66" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    {isActive && <circle cx="12" cy="16" r="12" fill="url(#glow)" />}
    <circle cx="12" cy="16" r="3" fill="currentColor" />
  </svg>
);

interface JourneyStepProps {
  step: typeof journeySteps[0];
  index: number;
  isActive: boolean;
  isLast: boolean;
  stepRef: (el: HTMLDivElement | null) => void;
  onActivate: () => void;
}

function JourneyStep({ step, index, isActive, isLast, stepRef, onActivate }: JourneyStepProps) {
  return (
    <div
      ref={stepRef}
      className="relative"
      role="listitem"
      aria-current={isActive ? "step" : undefined}
      data-testid={`journey-step-${step.id}`}
    >
      <button
        onClick={onActivate}
        className={`
          w-full text-left p-4 md:p-6 rounded-xl transition-all duration-300 outline-none
          focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2
          ${isActive
            ? "bg-primary/5 dark:bg-primary/10 border border-primary/20"
            : "hover:bg-muted/50 border border-transparent"
          }
        `}
        data-testid={`button-journey-step-${step.id}`}
      >
        <div className="flex items-start gap-4">
          {/* Step Number with Pulse Indicator */}
          <div className="relative flex-shrink-0">
            <div
              className={`
                w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300
                ${isActive
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground"
                }
              `}
            >
              {step.id}
            </div>
            {isActive && (
              <div className="absolute -top-2 -left-2 w-14 h-14 pointer-events-none">
                <Lottie
                  animationData={pulseAnimation}
                  loop={true}
                  className="w-full h-full"
                />
              </div>
            )}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <h3
              className={`
                text-lg md:text-xl mb-1 transition-all duration-300
                ${isActive ? "font-bold text-foreground" : "font-semibold text-muted-foreground"}
              `}
            >
              {step.title}
            </h3>
            <p
              className={`
                text-sm md:text-base transition-colors duration-300
                ${isActive ? "text-muted-foreground" : "text-muted-foreground/70"}
              `}
            >
              {step.description}
            </p>
          </div>
        </div>
      </button>

      {/* Mobile Image (shown on mobile only) */}
      <div className="lg:hidden mt-4 px-4">
        <div className="rounded-2xl overflow-hidden border border-border/50 shadow-soft">
          <img
            src={step.image}
            alt={step.title}
            className="w-full aspect-video object-cover"
          />
        </div>
      </div>

      {/* Connector Line (except for last item) */}
      {!isLast && (
        <div className="hidden lg:flex justify-center py-2">
          <ConnectorLine isActive={isActive} />
        </div>
      )}
    </div>
  );
}

export function JourneySection() {
  const [activeStep, setActiveStep] = useState(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const sectionRef = useRef<HTMLElement>(null);

  const setStepRef = useCallback((index: number) => (el: HTMLDivElement | null) => {
    stepRefs.current[index] = el;
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = stepRefs.current.findIndex((ref) => ref === entry.target);
            if (index !== -1) {
              setActiveStep(index);
            }
          }
        });
      },
      {
        root: null,
        rootMargin: "-40% 0px -40% 0px",
        threshold: 0,
      }
    );

    stepRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-16 md:py-24 bg-gradient-to-b from-background to-muted/20"
      aria-labelledby="journey-heading"
      data-testid="journey-section"
    >
      <div className="container px-4 md:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-12 md:mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full text-sm font-medium bg-primary/10 text-primary mb-4">
            The Journey
          </span>
          <h2 id="journey-heading" className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            From Challenge to Clarity
          </h2>
          <p className="text-lg text-muted-foreground">
            See how Everperform transforms the way organisations understand and support their workforce.
          </p>
        </motion.div>

        {/* Journey Content */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Left: Steps */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-0"
            role="list"
            aria-label="Journey steps"
          >
            {journeySteps.map((step, index) => (
              <JourneyStep
                key={step.id}
                step={step}
                index={index}
                isActive={activeStep === index}
                isLast={index === journeySteps.length - 1}
                stepRef={setStepRef(index)}
                onActivate={() => setActiveStep(index)}
              />
            ))}
          </motion.div>

          {/* Right: Sticky Image Card (desktop only) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="hidden lg:block"
          >
            <div className="sticky top-24">
              <div className="relative rounded-2xl overflow-hidden border border-border/50 shadow-lg bg-card">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeStep}
                    src={journeySteps[activeStep].image}
                    alt={journeySteps[activeStep].title}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4 }}
                    className="w-full aspect-[4/3] object-cover"
                  />
                </AnimatePresence>

                {/* Image overlay with step info */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6">
                  <motion.div
                    key={`label-${activeStep}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                  >
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-white/20 text-white backdrop-blur-sm mb-2">
                      Step {journeySteps[activeStep].id}
                    </span>
                    <h4 className="text-xl font-bold text-white">
                      {journeySteps[activeStep].title}
                    </h4>
                  </motion.div>
                </div>
              </div>

              {/* Step indicators */}
              <div className="flex justify-center gap-2 mt-4">
                {journeySteps.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveStep(index)}
                    className={`
                      w-2 h-2 rounded-full transition-all duration-300
                      ${activeStep === index
                        ? "w-8 bg-primary"
                        : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                      }
                    `}
                    aria-label={`Go to step ${index + 1}`}
                    data-testid={`button-journey-indicator-${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
