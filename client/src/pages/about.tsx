import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Target,
  Heart,
  Lightbulb,
  Users,
  ArrowRight,
  Shield,
  Award,
  Globe,
  Briefcase,
} from "lucide-react";
import { SiLinkedin } from "react-icons/si";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { CTASection } from "@/components/cta-section";
import { FooterEnquiryModal } from "@/components/footer-enquiry-modal";
import { usePageMeta } from "@/hooks/use-page-meta";
import { useState } from "react";

import teamWadeImg from "@assets/team-wade.webp";
import teamMattImg from "@assets/team-matt.webp";
import teamNathanImg from "@assets/team-nathan.webp";
import teamAlokImg from "@assets/team-alok.webp";
import teamPetaImg from "@assets/team-peta.webp";
import teamSimonImg from "@assets/team-simon.webp";
import teamDanielImg from "@assets/team-daniel.webp";
import teamTomImg from "@assets/team-tom.webp";

const values = [
  {
    icon: Target,
    title: "Human-Centered Intelligence",
    description:
      "We believe technology should serve people, not the other way around. Every feature we build starts with the human experience.",
  },
  {
    icon: Heart,
    title: "Sustainable Performance",
    description:
      "High performance shouldn't come at the cost of wellbeing. We help organisations achieve results while caring for their people.",
  },
  {
    icon: Lightbulb,
    title: "Continuous Innovation",
    description:
      "The future of work is evolving. We're committed to staying at the forefront of AI and workforce intelligence.",
  },
  {
    icon: Shield,
    title: "Trust & Transparency",
    description:
      "We handle sensitive data with the utmost care. Privacy, security, and transparency are foundational to everything we do.",
  },
];

const team = [
  {
    name: "Wade Keenan",
    role: "Co-CEO (Product & Tech)",
    initials: "WK",
    image: teamWadeImg,
    linkedin: "https://www.linkedin.com/in/wadekeenan/",
    bio: "Entrepreneur and product innovator with a background in elite sport, mathematics and technology, specialising in building high-performance teams and systems.",
  },
  {
    name: "Matt Von der Muhl",
    role: "Co-CEO (Commercial & Ops)",
    initials: "MV",
    image: teamMattImg,
    linkedin: "https://www.linkedin.com/in/mattvondermuhll/",
    bio: "Global commercial executive leader with a proven track record in scaling, M&A and multiple exits across international technology ventures.",
  },
  {
    name: "Nathan Callaghan",
    role: "Chief People Officer",
    initials: "NC",
    image: teamNathanImg,
    linkedin: "https://www.linkedin.com/in/nathan-callaghan28/",
    bio: "People & Culture executive known for driving performance through leadership, engagement and culture, designing human-centred systems that deliver measurable results.",
  },
  {
    name: "Alok Nabi",
    role: "Chief Technology Officer",
    initials: "AN",
    image: teamAlokImg,
    linkedin: "https://www.linkedin.com/in/aloknabi/",
    bio: "Engineering and SaaS leader experienced in building secure, scalable platforms across startups and enterprise, previously with Koverd, Shadowboxer and PrecisionLender.",
  },
  {
    name: "Peta Sitcheff",
    role: "Head of Client Services",
    initials: "PS",
    image: teamPetaImg,
    linkedin: "https://www.linkedin.com/in/peta-sitcheff-20b8b483/",
    bio: "Sales and partnerships executive with 25 years in health and med-tech, recognised for values-led growth and wellbeing advocacy as a Beyond Blue ambassador.",
  },
  {
    name: "Simon Thomson",
    role: "Head of Commercial",
    initials: "ST",
    image: teamSimonImg,
    linkedin: "https://www.linkedin.com/in/simon-thomson/",
    bio: "Entrepreneur with 25 years in property and design, helping organisations align performance, culture and systems for sustainable results.",
  },
  {
    name: "Daniel Spitty",
    role: "Director - Sales Enablement",
    initials: "DS",
    image: teamDanielImg,
    linkedin: "https://www.linkedin.com/in/daniel-spitty/",
    bio: "Operations specialist and former KPMG consultant with 20 years in performance software, focused on delivery excellence and continuous improvement.",
  },
  {
    name: "Tom Boyd",
    role: "Head of Performance",
    initials: "TB",
    image: teamTomImg,
    linkedin: "https://www.linkedin.com/in/tomboyd17/",
    bio: "Leads client performance programs and champions workplace wellbeing through partnerships with WorkSafe Victoria, Movember and community foundations.",
  },
];

const milestones = [
  {
    year: "2014",
    event:
      "Founded in Melbourne by Wade Keenan with a vision to transform performance measurement",
  },
  {
    year: "2018",
    event:
      "Expanded platform with ML-powered analytics and real-time performance insights",
  },
  {
    year: "2021",
    event: "Launched EP Score methodology and integrated wellbeing metrics",
  },
  {
    year: "2023",
    event: "Released AI Intelligence Engine with 41+ billion data points",
  },
  {
    year: "2025",
    event:
      "Launched psychosocial risk management and WHS compliance automation",
  },
];

const certifications = [
  { name: "GDPR Compliant", description: "EU data protection" },
  { name: "Australian Privacy Act", description: "Local compliance" },
];

export default function About() {
  const [careersOpen, setCareersOpen] = useState(false);

  usePageMeta({
    title: "About Us | Everperform",
    description:
      "Learn about Everperform's mission to create the best signals for organisational trust. Meet our team and discover our values.",
    canonical: "https://everperform.com/about",
    ogTitle: "About Everperform",
    ogDescription:
      "Human sustainability through intelligent performance. Meet the team building the future of workforce intelligence.",
  });

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1 pt-16">
        {/* Hero */}
        <section className="py-20 md:py-28 bg-gradient-to-b from-background to-card">
          <div className="container px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto"
            >
              <Badge variant="secondary" className="mb-4">
                About Everperform
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Human Sustainability Through Intelligent Performance
              </h1>
              <p className="text-lg text-muted-foreground">
                We're on a mission to transform how organisations understand and
                support their people. By uniting performance, wellbeing, and
                compliance, we help create workplaces where people can thrive.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Mission */}
        <section className="py-12 md:py-16">
          <div className="container px-4 md:px-6">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Badge variant="secondary" className="mb-4">
                  Our Mission
                </Badge>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  We create the best signals to improve organisational trust
                </h2>
                <p className="text-muted-foreground mb-6">
                  In a world where psychosocial wellbeing is now a board-level
                  responsibility, organisations need more than dashboards—they
                  need intelligence that understands people.
                </p>
                <p className="text-muted-foreground mb-6">
                  Everperform was founded on the belief that you can't perform
                  well without feeling supported. Our AI-driven platform
                  connects the dots between performance data, wellbeing insight,
                  and compliance assurance—giving leaders the complete picture
                  they need to make better decisions.
                </p>
                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold gradient-text">$17B</div>
                    <p className="text-xs text-muted-foreground">
                      Lost annually to absenteeism
                    </p>
                  </div>
                  <div className="h-12 w-px bg-border" />
                  <div className="text-center">
                    <div className="text-3xl font-bold gradient-text">74%</div>
                    <p className="text-xs text-muted-foreground">
                      Manage risk reactively
                    </p>
                  </div>
                  <div className="h-12 w-px bg-border" />
                  <div className="text-center">
                    <div className="text-3xl font-bold gradient-text">19×</div>
                    <p className="text-xs text-muted-foreground">
                      ROI with Everperform
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <Card className="p-6 md:p-8 bg-gradient-to-br from-primary/5 to-accent/5">
                  <h3 className="text-xl font-semibold mb-6">Our Journey</h3>
                  <div className="space-y-4">
                    {milestones.map((milestone, index) => (
                      <div key={milestone.year} className="flex gap-4">
                        <div className="flex-shrink-0 w-16 text-sm font-semibold text-primary">
                          {milestone.year}
                        </div>
                        <div className="relative pl-4 border-l-2 border-primary/20 pb-4">
                          <div className="absolute -left-[5px] top-0 h-2 w-2 rounded-full bg-primary" />
                          <p className="text-sm text-muted-foreground">
                            {milestone.event}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-12 md:py-16 bg-card">
          <div className="container px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <Badge variant="secondary" className="mb-4">
                Our Values
              </Badge>
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                What guides us every day
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card
                    className="p-6 h-full hover-elevate shadow-soft transition-default text-center"
                    data-testid={`value-${value.title.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <value.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-semibold mb-2">{value.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {value.description}
                    </p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section id="team" className="py-12 md:py-16">
          <div className="container px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <Badge variant="secondary" className="mb-4">
                Leadership Team
              </Badge>
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                Meet the people behind Everperform
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Our team brings together expertise in HR, psychology, AI, and
                enterprise software to build the future of workforce
                intelligence.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              {team.map((member, index) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card
                    className="p-6 text-center hover-elevate shadow-soft transition-default"
                    data-testid={`team-${member.initials.toLowerCase()}`}
                  >
                    <Avatar className="h-20 w-20 mx-auto mb-4">
                      <AvatarImage
                        src={member.image}
                        alt={member.name}
                        className="object-cover"
                      />
                      <AvatarFallback className="bg-primary/10 text-primary text-lg">
                        {member.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex items-center justify-center gap-1.5 mb-1">
                      <h3 className="font-semibold">{member.name}</h3>
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${member.name} LinkedIn profile`}
                        data-testid={`link-linkedin-${member.initials.toLowerCase()}`}
                        className="text-[#0A66C2] hover:opacity-80 transition-opacity flex-shrink-0"
                      >
                        <SiLinkedin className="h-4 w-4" />
                      </a>
                    </div>
                    <p className="text-sm text-primary mb-3">{member.role}</p>
                    <p className="text-sm text-muted-foreground">
                      {member.bio}
                    </p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Security & Certifications */}
        <section id="security" className="py-12 md:py-16 bg-card">
          <div className="container px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <Badge variant="secondary" className="mb-4">
                Security & Compliance
              </Badge>
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                Enterprise-grade security you can trust
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                We take data protection seriously. Everperform is built on a
                foundation of security, privacy, and compliance.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6 max-w-xl mx-auto">
              {certifications.map((cert, index) => (
                <motion.div
                  key={cert.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="p-6 text-center h-full shadow-soft transition-default">
                    <Award className="h-8 w-8 text-primary mx-auto mb-3" />
                    <h3 className="font-semibold mb-1">{cert.name}</h3>
                    <p className="text-xs text-muted-foreground">
                      {cert.description}
                    </p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Careers */}
        <section id="careers" className="py-12 md:py-16">
          <div className="container px-4 md:px-6">
            <Card className="p-8 md:p-12 bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <Badge variant="secondary" className="mb-4">
                    Careers
                  </Badge>
                  <h2 className="text-2xl md:text-3xl font-bold mb-4">
                    Join us in transforming workforce intelligence
                  </h2>
                  <p className="text-muted-foreground mb-6">
                    We're looking for passionate people who want to make a real
                    impact on how organisations support their employees. If you
                    believe in our mission, we'd love to hear from you.
                  </p>
                  <div className="flex items-center gap-4">
                    <Button
                      className="gap-2"
                      data-testid="button-careers-enquiry"
                      onClick={() => setCareersOpen(true)}
                    >
                      Get in Touch
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Globe className="h-4 w-4" />
                      <span>Remote-first</span>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Card className="p-4 text-center bg-background">
                    <div className="text-2xl font-bold gradient-text mb-1">
                      30+
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Team Members
                    </p>
                  </Card>
                  <Card className="p-4 text-center bg-background">
                    <div className="text-2xl font-bold gradient-text mb-1">
                      5
                    </div>
                    <p className="text-xs text-muted-foreground">Countries</p>
                  </Card>
                  <Card className="p-4 text-center bg-background">
                    <div className="text-2xl font-bold gradient-text mb-1">
                      100%
                    </div>
                    <p className="text-xs text-muted-foreground">Remote OK</p>
                  </Card>
                  <Card className="p-4 text-center bg-background">
                    <div className="text-2xl font-bold gradient-text mb-1">
                      8
                    </div>
                    <p className="text-xs text-muted-foreground">Open Roles</p>
                  </Card>
                </div>
              </div>
            </Card>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
      <FooterEnquiryModal
        open={careersOpen}
        onOpenChange={setCareersOpen}
        enquiryType="careers"
      />
    </div>
  );
}
