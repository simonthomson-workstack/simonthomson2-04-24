import { motion } from "framer-motion";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { usePageMeta } from "@/hooks/use-page-meta";
import {
  GraduationCap,
  Users,
  Target,
  Mic2,
  BookOpen,
  Brain,
  Lightbulb,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Calendar,
  Clock,
  Award,
  Heart,
  Shield,
  Zap,
  MessageSquare,
  Presentation,
  Building2,
  Star,
  TrendingUp,
  HandshakeIcon,
  Compass,
  Rocket,
} from "lucide-react";

const serviceGroups = [
  {
    id: "coaching",
    title: "Coaching & Development",
    subtitle: "Personalized Growth Programs",
    description: "Transform individuals and teams with tailored coaching programs that build sustainable performance, resilience, and leadership capability.",
    icon: Users,
    color: "from-primary to-accent",
    services: [
      {
        name: "Executive Coaching",
        description: "Strategic guidance for senior leaders navigating complex challenges and driving organizational transformation.",
        features: ["Leadership resilience", "Strategic thinking", "Executive presence", "Change leadership"],
        duration: "6-12 month programs",
        format: "1:1 Sessions + Support",
      },
      {
        name: "Performance Sustainability",
        description: "Evidence-based coaching to help high performers maintain excellence without burnout.",
        features: ["Energy management", "Boundary setting", "Work-life integration", "Stress resilience"],
        duration: "4-8 sessions",
        format: "Virtual or In-Person",
      },
      {
        name: "Emerging Leaders",
        description: "Develop the next generation of leaders with foundational skills and growth mindset coaching.",
        features: ["Leadership fundamentals", "Communication skills", "Team influence", "Career navigation"],
        duration: "3-6 month programs",
        format: "Cohort or Individual",
      },
      {
        name: "Team Coaching",
        description: "Build high-performing teams through collective coaching that strengthens trust, communication, and collaboration.",
        features: ["Team dynamics", "Conflict resolution", "Shared accountability", "Psychological safety"],
        duration: "Ongoing engagement",
        format: "Group Sessions",
      },
    ],
  },
  {
    id: "training",
    title: "Training & Workshops",
    subtitle: "Experiential Learning Programs",
    description: "Practical, evidence-based training delivered by facilitators with lived experience. Our programs leave participants empowered with tools they can use immediately.",
    icon: GraduationCap,
    color: "from-primary to-primary/70",
    services: [
      {
        name: "Know Your Limits Masterclass",
        description: "Our flagship program empowering teams to proactively manage wellbeing and psychosocial safety at work.",
        features: ["Values-aligned goals", "Boundary setting", "Energy preservation", "Burnout prevention"],
        duration: "Half or Full Day",
        format: "In-Person or Virtual",
        highlight: true,
      },
      {
        name: "Sustainable Leadership",
        description: "Equip leaders with tools to model healthy behaviours, set standards, and embed accountability.",
        features: ["Values-based leadership", "Shared vulnerability", "Role modelling", "Team scaffolding"],
        duration: "Full Day Workshop",
        format: "In-Person",
      },
      {
        name: "Sales Performance Excellence",
        description: "Transform your sales culture with sustainable practices that drive results without burnout.",
        features: ["Mindset shift (C.H.A.N.G.E.S.)", "Customer boundaries", "Trusted experiences", "Effective communication"],
        duration: "Half or Full Day",
        format: "In-Person or Virtual",
      },
      {
        name: "Customer Service Resilience",
        description: "Build resilient customer-facing teams that maintain calm, build trust, and navigate difficult conversations.",
        features: ["Trust acceleration", "Calm through reactivity", "Conversation derailers", "Selfless listening"],
        duration: "Half Day",
        format: "In-Person or Virtual",
      },
      {
        name: "Psychosocial Risk Management",
        description: "Compliance-focused training on identifying, assessing, and controlling psychosocial hazards.",
        features: ["Risk identification", "Control measures", "Reporting obligations", "Continuous improvement"],
        duration: "Half Day",
        format: "In-Person or Virtual",
      },
      {
        name: "Custom Workshop Design",
        description: "Can't find what you're looking for? We design bespoke programs from our library of 30+ evidence-based lessons.",
        features: ["Needs analysis", "Custom content", "Tailored delivery", "Impact measurement"],
        duration: "Flexible",
        format: "Customized",
      },
    ],
  },
  {
    id: "advisory",
    title: "Advisory & Speaking",
    subtitle: "Strategic Guidance & Thought Leadership",
    description: "Access expert advisory services, compelling keynote speakers, and strategic consulting to drive culture change and elevate your organization's approach to people, performance, and wellbeing.",
    icon: Mic2,
    color: "from-accent to-accent/70",
    services: [
      {
        name: "Keynote Speaking",
        description: "Powerful storytelling that opens workplace conversations on mental health, performance, and sustainable success.",
        features: ["Lived experience stories", "Evidence-based insights", "Audience engagement", "Actionable takeaways"],
        topics: ["Know Your Limits", "The Case for Human Connection", "Custom Topics"],
        format: "In-Person or Virtual",
      },
      {
        name: "Lived Experience Speaking",
        description: "Authentic, vulnerable storytelling from speakers who have done the work and lived the journey.",
        features: ["Mental health awareness", "Burnout recovery stories", "Safe space facilitation", "Beyond Blue trained"],
        format: "Conferences & Events",
      },
      {
        name: "Strategic Advisory",
        description: "Partner with our experts to design and implement comprehensive wellbeing and performance strategies.",
        features: ["Strategy development", "Program design", "Implementation support", "ROI measurement"],
        duration: "Ongoing Partnership",
        format: "Retained Advisory",
      },
      {
        name: "Consulting Engagements",
        description: "Project-based consulting to solve specific challenges in culture, compliance, or capability development.",
        features: ["Diagnostic assessments", "Solution design", "Change management", "Capability building"],
        duration: "Project-Based",
        format: "On-Site & Remote",
      },
      {
        name: "Events & Facilitation",
        description: "Expert facilitation for offsites, leadership retreats, town halls, and strategic planning sessions.",
        features: ["Event design", "Agenda facilitation", "Team activities", "Outcomes capture"],
        format: "In-Person Events",
      },
      {
        name: "Panel & Media",
        description: "Thought leadership contributions for panels, podcasts, media interviews, and industry events.",
        features: ["Industry expertise", "Compelling narrative", "Media trained", "Flexible availability"],
        format: "Various Formats",
      },
    ],
  },
];

const whyEverperform = [
  {
    icon: Heart,
    title: "Lived Experience",
    description: "Our facilitators have walked the path. They bring authenticity, vulnerability, and real-world perspective to every engagement.",
  },
  {
    icon: Brain,
    title: "Evidence-Based",
    description: "Every program is grounded in research and proven methodologies. We teach what works, backed by science.",
  },
  {
    icon: Shield,
    title: "Psychosocial Focus",
    description: "We specialize in the intersection of performance, wellbeing, and compliance — helping you meet WHS obligations while driving results.",
  },
  {
    icon: Target,
    title: "Practical & Actionable",
    description: "Participants leave with tools they can use immediately. No fluff, no theory-only — just practical strategies that stick.",
  },
  {
    icon: Sparkles,
    title: "Tailored Approach",
    description: "We work closely with you to craft services that meet your specific needs, culture, and objectives.",
  },
  {
    icon: TrendingUp,
    title: "Measurable Impact",
    description: "We track outcomes and help you demonstrate ROI on your investment in people and culture.",
  },
];

const testimonials = [
  {
    quote: "Peta's session was honest and authentic. Multiple attendees said it was incredibly valuable, noting she was so genuine. They said it's the best session on mental health they have attended.",
    author: "Victoria Police",
    date: "Oct 2025",
  },
  {
    quote: "Wrapping up months of collaborative learning, led by luminary Peta Sitcheff, our leaders are equipped with the tools to encourage, grow & build their respective teams with integrity.",
    author: "Action Rehab",
    date: "2024",
  },
  {
    quote: "Working with Peta has shifted my mindset towards growth and possibility. I'm grateful for her support and dedication, which have propelled me towards achieving my goals with newfound confidence.",
    author: "Coaching Client",
    date: "2024",
  },
];

const pricingGuide = [
  { service: "Individual Coaching (4 sessions)", price: "From $2,250", note: "Tailored packages available" },
  { service: "Virtual Workshop (90 mins)", price: "From $1,750", note: "Per session" },
  { service: "Half Day In-Person", price: "From $6,500", note: "Includes materials" },
  { service: "Full Day In-Person", price: "From $9,500", note: "Includes materials" },
  { service: "Keynote Speaking (Virtual)", price: "From $2,500", note: "Plus travel if applicable" },
  { service: "Keynote Speaking (In-Person)", price: "From $4,500", note: "Plus travel expenses" },
];

const contentLibrary = [
  "Values-Aligned Goal Setting",
  "Confident Boundary Setting",
  "Energy Preservation at Work",
  "Creating Meaningful Work",
  "Humble Check-Ins",
  "Seeking Feedback & Growth",
  "Locus of Control",
  "Sustainable Selling Mindset",
  "Customer Accountability",
  "Trust-Based Leadership",
  "Shared Vulnerability",
  "Effective Communication",
  "Navigating Difficult Conversations",
  "Burnout Prevention Strategies",
  "Psychological Safety Foundations",
];

export default function Development() {
  usePageMeta({
    title: "Development Services - Learning, Coaching & Advisory | Everperform",
    description: "Transform your workforce with Everperform's development services. Executive coaching, team training, masterclasses, keynote speaking, and strategic advisory for sustainable performance.",
    canonical: "https://everperform.com/development",
  });

  return (
    <div className="min-h-screen bg-background pt-16">
      <Navigation />

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/5 to-background" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse" />

        <div className="container relative px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto text-center"
          >
            <Badge variant="outline" className="mb-4 border-primary/50" data-testid="badge-hero">
              Professional Development Services
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              <span className="gradient-text">Development</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-4">
              Know Your Limits. Sustain Your Performance.
            </p>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Practical, sustainable performance tools and strategies delivered by experts with lived experience. 
              Coaching, training, and advisory services that create mentally healthy, high-performing workplaces.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/demo">
                <Button size="lg" className="gap-2" data-testid="button-book-consultation">
                  <Calendar className="w-4 h-4" />
                  Book a Consultation
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="gap-2" data-testid="button-view-services">
                <BookOpen className="w-4 h-4" />
                Explore Services
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Service Groups */}
      {serviceGroups.map((group, groupIndex) => (
        <section 
          key={group.id} 
          id={group.id}
          className={`py-20 ${groupIndex % 2 === 1 ? 'bg-gradient-to-br from-primary/5 via-transparent to-accent/5' : ''}`}
        >
          <div className="container px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${group.color} flex items-center justify-center`}>
                  <group.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <Badge variant="outline" className="mb-1">{group.subtitle}</Badge>
                  <h2 className="text-3xl md:text-4xl font-bold">{group.title}</h2>
                </div>
              </div>
              <p className="text-lg text-muted-foreground max-w-3xl">
                {group.description}
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {group.services.map((service, index) => (
                <motion.div
                  key={service.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card 
                    className={`h-full hover-elevate glass-card ${'highlight' in service && service.highlight ? 'border-primary/50 relative overflow-hidden' : ''}`}
                    data-testid={`card-service-${service.name.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {'highlight' in service && service.highlight && (
                      <div className="absolute top-0 right-0">
                        <Badge className="rounded-none rounded-bl-lg bg-primary">Featured</Badge>
                      </div>
                    )}
                    <CardHeader>
                      <CardTitle className="text-lg">{service.name}</CardTitle>
                      <CardDescription>{service.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        {service.features.map((feature) => (
                          <div key={feature} className="flex items-center gap-2 text-sm">
                            <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                      
                      <div className="pt-4 border-t space-y-2">
                        {service.duration && (
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Clock className="w-4 h-4" />
                            <span>{service.duration}</span>
                          </div>
                        )}
                        {service.format && (
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Users className="w-4 h-4" />
                            <span>{service.format}</span>
                          </div>
                        )}
                        {'topics' in service && service.topics && (
                          <div className="flex flex-wrap gap-1 mt-2">
                            {service.topics.map((topic: string) => (
                              <Badge key={topic} variant="secondary" className="text-xs">
                                {topic}
                              </Badge>
                            ))}
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Why Everperform */}
      <section className="py-20">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why <span className="gradient-text">Everperform</span>?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              What sets our development services apart
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {whyEverperform.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex gap-4 p-4"
              >
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent glass-badge flex items-center justify-center shrink-0">
                  <item.icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gradient-to-br from-primary/5 via-transparent to-accent/5">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Client <span className="gradient-text">Testimonials</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              What our clients say about working with us
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full shadow-soft transition-default glass-card">
                  <CardContent className="p-6">
                    <div className="flex gap-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                      ))}
                    </div>
                    <p className="text-sm italic mb-4">"{testimonial.quote}"</p>
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">{testimonial.author}</span>
                      <span className="text-muted-foreground">{testimonial.date}</span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Content Library Preview */}
      <section className="py-20">
        <div className="container px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Badge variant="outline" className="mb-4">30+ Evidence-Based Lessons</Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Our <span className="gradient-text">Content Library</span>
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                Every workshop and masterclass draws from our extensive library of evidence-based content. 
                Each lesson is personally tried, tested, and designed to create lasting impact.
              </p>
              <p className="text-muted-foreground mb-6">
                We work with you to select and combine lessons that best meet your team's needs, 
                culture, and objectives — creating a tailored learning experience every time.
              </p>
              <Link href="/demo">
                <Button className="gap-2">
                  Request Custom Program
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-primary" />
                    Sample Lessons
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {contentLibrary.map((lesson) => (
                      <Badge key={lesson} variant="secondary" className="text-xs">
                        {lesson}
                      </Badge>
                    ))}
                    <Badge variant="outline" className="text-xs">
                      + 15 more...
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pricing Guide */}
      <section className="py-20 bg-gradient-to-br from-primary/5 via-transparent to-accent/5">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Investment <span className="gradient-text">Guide</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Transparent pricing for our development services
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            <Card className="glass-card">
              <CardContent className="p-6">
                <div className="space-y-4">
                  {pricingGuide.map((item, index) => (
                    <motion.div
                      key={item.service}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                      className="flex items-center justify-between py-3 border-b last:border-0"
                    >
                      <div>
                        <p className="font-medium">{item.service}</p>
                        <p className="text-sm text-muted-foreground">{item.note}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-lg">{item.price}</p>
                        <p className="text-xs text-muted-foreground">+ GST</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
                <div className="mt-6 p-4 rounded-lg bg-primary/5 border border-primary/10">
                  <p className="text-sm text-center">
                    <strong>Custom quotes available.</strong> Contact us to discuss your specific needs and receive a tailored proposal.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Booking Process */}
      <section className="py-20">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              How to <span className="gradient-text">Get Started</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { step: "1", title: "Consultation", description: "Book a free discovery call to discuss your needs and objectives", icon: MessageSquare },
              { step: "2", title: "Proposal", description: "Receive a custom proposal tailored to your requirements", icon: Compass },
              { step: "3", title: "Confirmation", description: "20% deposit secures your date. Full payment due 1 month prior", icon: HandshakeIcon },
              { step: "4", title: "Delivery", description: "Experience transformative development with ongoing support", icon: Rocket },
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-2xl font-bold gradient-text mb-2">{item.step}</div>
                <h3 className="font-semibold mb-1">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto mt-12"
          >
            <Card className="border-accent/30 bg-accent/5">
              <CardContent className="p-4 flex items-center gap-3">
                <Calendar className="w-5 h-5 text-accent shrink-0" />
                <p className="text-sm">
                  <strong>Please note:</strong> September and October book quickly due to R U OK? Day and Mental Health Awareness Month. 
                  Plan ahead to secure your preferred dates.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 via-transparent to-accent/5">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <Card className="relative overflow-hidden border-0 bg-gradient-to-br from-primary/10 via-accent/10 to-primary/5 glass-card">
              <CardContent className="p-8 md:p-12">
                <Award className="w-12 h-12 text-primary mx-auto mb-4" />
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Let's Create Something <span className="gradient-text">Together</span>
                </h2>
                <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                  Whether you're looking for individual coaching, team training, or strategic advisory, 
                  we're here to help you build a mentally healthy, high-performing workplace.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="/demo">
                    <Button size="lg" className="gap-2" data-testid="button-cta-consultation">
                      <Calendar className="w-4 h-4" />
                      Book Free Consultation
                    </Button>
                  </Link>
                  <a href="mailto:sales@everperform.com">
                    <Button size="lg" variant="outline" className="gap-2" data-testid="button-cta-email">
                      <MessageSquare className="w-4 h-4" />
                      Email Us
                    </Button>
                  </a>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
