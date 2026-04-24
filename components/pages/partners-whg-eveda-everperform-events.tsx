"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Calendar,
  MapPin,
  Users,
  DollarSign,
  Check,
  Plus,
  Minus,
  Star,
  Heart,
  Mountain,
  Utensils,
  Trophy,
  Brain,
  Sparkles,
  ChevronDown,
  ChevronUp,
  X,
  Clock,
  Shield,
  Zap,
  Target,
  Lightbulb,
  Activity,
} from "lucide-react";

const whgLogo = "/assets/whg-lockup.png";
const evedaLogo = "/assets/Eveda_Logo_-_Blue_&_Trans_1774342674428.png";
const everperformLogo = "/assets/Everperform_Logo_White_&_Trans_1774342713551.png";

const hotSpringsImg = "/assets/stock_images/hot_springs_spa_1.jpg";
const f1RacingImg = "/assets/stock_images/f1_racing_1.jpg";
const whitewaterImg = "/assets/stock_images/whitewater_rafting_1.jpg";
const nrlImg = "/assets/stock_images/nrl_rugby_1.jpg";
const horseRacingImg = "/assets/stock_images/horse_racing_1.jpg";
const netballImg = "/assets/stock_images/netball_sport.jpg";
const aflImg = "/assets/stock_images/afl_football.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.08 } },
};

type EventCategory = "wellness" | "sport" | "nutrition" | "adventure" | "leadership" | "luxury";

interface HPPEvent {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  dateSort: string;
  duration: string;
  location: string;
  region: string;
  category: EventCategory;
  costPerPerson: number;
  groupSize: number;
  image: string;
  description: string;
  highlights: string[];
  facilitator: string;
  exclusive: boolean;
  keyThemes: string[];
  keyTakeaway: string;
  hppLink: string;
  recommendedFor: string;
}

const categoryConfig: Record<EventCategory, { label: string; color: string; bgColor: string; icon: typeof Heart }> = {
  wellness: { label: "Health & Wellness", color: "text-emerald-400", bgColor: "bg-emerald-500/15 border-emerald-500/30", icon: Heart },
  sport: { label: "High Performance Sport", color: "text-cyan-400", bgColor: "bg-cyan-500/15 border-cyan-500/30", icon: Trophy },
  nutrition: { label: "Nutrition & Science", color: "text-orange-400", bgColor: "bg-orange-500/15 border-orange-500/30", icon: Utensils },
  adventure: { label: "Adventure & Nature", color: "text-green-400", bgColor: "bg-green-500/15 border-green-500/30", icon: Mountain },
  leadership: { label: "Leadership & Mindset", color: "text-violet-400", bgColor: "bg-violet-500/15 border-violet-500/30", icon: Brain },
  luxury: { label: "Luxury Experiences", color: "text-pink-400", bgColor: "bg-pink-500/15 border-pink-500/30", icon: Star },
};

const events: HPPEvent[] = [
  {
    id: "EVT001",
    title: "Peninsula Hot Springs — Recovery & Restoration",
    subtitle: "Japanese-inspired onsen bathing & cold plunge recovery protocols",
    date: "Apr 12, 2026",
    dateSort: "2026-04-12",
    duration: "Full Day",
    location: "Peninsula Hot Springs, Mornington Peninsula VIC",
    region: "VIC",
    category: "wellness",
    costPerPerson: 450,
    groupSize: 50,
    image: hotSpringsImg,
    description: "A full day of guided recovery at Australia's premier hot springs. Experience traditional Japanese bathing rituals, contrast therapy with hot and cold plunges, guided breathwork at sunrise, and a masterclass in recovery science from sports physiologists.",
    highlights: ["Private onsen circuit", "Contrast therapy masterclass", "Guided breathwork session", "Recovery nutrition lunch"],
    facilitator: "Dr. Marc Bubbs — Sports Physiologist",
    exclusive: true,
    keyThemes: ["Recovery Science", "Stress Reduction", "Physical Restoration"],
    keyTakeaway: "Learn evidence-based recovery protocols that reduce cortisol and accelerate physical and mental restoration between high-demand periods.",
    hppLink: "Directly supports the Body pillar — optimising recovery markers, HRV, and sleep quality tracked in your EP/Body Score.",
    recommendedFor: "Leaders experiencing high physical stress, poor sleep, or elevated cortisol levels",
  },
  {
    id: "EVT002",
    title: "F1 Australian Grand Prix — Paddock Experience",
    subtitle: "Exclusive behind-the-scenes access to the Melbourne Grand Prix",
    date: "Apr 26, 2026",
    dateSort: "2026-04-26",
    duration: "Full Day",
    location: "Albert Park Circuit, Melbourne VIC",
    region: "VIC",
    category: "luxury",
    costPerPerson: 1800,
    groupSize: 20,
    image: f1RacingImg,
    description: "VIP paddock access at the Australian Grand Prix with pit lane walks, driver meet-and-greets, and a private hospitality suite. Includes a 'Performance Under Pressure' debrief with a former F1 team strategist drawing parallels between F1 and corporate high performance.",
    highlights: ["Paddock & pit lane access", "Driver meet-and-greet", "Performance Under Pressure workshop", "Champagne hospitality suite"],
    facilitator: "Former F1 Team Strategist",
    exclusive: true,
    keyThemes: ["Performing Under Pressure", "Strategic Decision-Making", "Team Coordination"],
    keyTakeaway: "Discover how F1 teams execute split-second decisions under extreme pressure and translate those frameworks to high-stakes business scenarios.",
    hppLink: "Strengthens the Mind pillar — building mental agility, composure under pressure, and strategic thinking capabilities.",
    recommendedFor: "Senior leaders managing high-pressure portfolios or large teams",
  },
  {
    id: "EVT003",
    title: "Wilsons Promontory — Wilderness Leadership Trek",
    subtitle: "2-day guided wilderness trek with SAS survival instructors",
    date: "May 2–3, 2026",
    dateSort: "2026-05-02",
    duration: "2 Days / 1 Night",
    location: "Wilsons Promontory National Park, VIC",
    region: "VIC",
    category: "adventure",
    costPerPerson: 650,
    groupSize: 30,
    image: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&h=500&fit=crop",
    description: "A 2-day immersive trek through one of Australia's most spectacular coastal national parks. Led by former SAS operators, this experience combines physical challenge with leadership development — navigation exercises, team problem-solving under pressure, and campfire resilience storytelling under the southern stars.",
    highlights: ["SAS-led navigation challenges", "Coastal summit hike", "Campfire leadership debrief", "Wild camping under stars"],
    facilitator: "Former SASR Operator & Leadership Coach",
    exclusive: false,
    keyThemes: ["Resilience", "Team Leadership", "Physical Challenge"],
    keyTakeaway: "Build mental toughness and team trust through shared physical adversity in a spectacular natural environment.",
    hppLink: "Develops both Body and Mind pillars — physical endurance paired with leadership resilience and team bonding.",
    recommendedFor: "Emerging leaders and team managers seeking to strengthen team cohesion",
  },
  {
    id: "EVT004",
    title: "AFL Behind the Scenes — Collingwood FC",
    subtitle: "Training session access, player Q&A, and high performance facility tour",
    date: "May 15, 2026",
    dateSort: "2026-05-15",
    duration: "Half Day",
    location: "Holden Centre, Olympic Park, Melbourne VIC",
    region: "VIC",
    category: "sport",
    costPerPerson: 350,
    groupSize: 50,
    image: aflImg,
    description: "Exclusive access to an AFL club's training session, high performance department, and recovery facilities. Includes a panel discussion with the head of performance, senior players, and sports psychologist on what it takes to sustain elite performance season after season.",
    highlights: ["Watch live training session", "High performance facility tour", "Player & coach panel Q&A", "Sports psychology insights"],
    facilitator: "Collingwood FC Performance Department",
    exclusive: true,
    keyThemes: ["Sustained Excellence", "Team Culture", "Sports Psychology"],
    keyTakeaway: "Understand how elite AFL clubs sustain performance across a gruelling season and apply those principles to corporate leadership.",
    hppLink: "Connects to the Mind pillar — elite mindset, engagement, and the psychology of sustained high performance.",
    recommendedFor: "Team leaders and people managers interested in building high-performance cultures",
  },
  {
    id: "EVT005",
    title: "Celebrity Chef Masterclass — Healthy Performance Cooking",
    subtitle: "Private cooking session with a leading Australian chef",
    date: "May 22, 2026",
    dateSort: "2026-05-22",
    duration: "Evening",
    location: "Private Kitchen Studio, South Yarra, Melbourne VIC",
    region: "VIC",
    category: "nutrition",
    costPerPerson: 280,
    groupSize: 25,
    image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&h=500&fit=crop",
    description: "An intimate evening with a celebrated Australian chef, learning to prepare high-performance meals that fuel both body and mind. Covers anti-inflammatory cooking, brain-boosting ingredients, and meal prep strategies for busy professionals. Includes a three-course dinner with wine pairing.",
    highlights: ["Hands-on cooking session", "Anti-inflammatory recipes", "Brain food science talk", "Three-course dinner + wine"],
    facilitator: "Leading Australian Chef & Nutritionist",
    exclusive: false,
    keyThemes: ["Performance Nutrition", "Brain Health", "Social Connection"],
    keyTakeaway: "Master practical meal preparation strategies that enhance cognitive function and physical energy for busy professionals.",
    hppLink: "Supports the Body pillar — directly impacts metabolic health, energy, and nutritional biomarkers tracked in HubX scans.",
    recommendedFor: "All participants, particularly those with elevated metabolic or nutritional risk markers",
  },
  {
    id: "EVT006",
    title: "Daylesford Spa Retreat — Mind-Body Reset",
    subtitle: "Luxury spa weekend with yoga, meditation & longevity science",
    date: "Jun 6–7, 2026",
    dateSort: "2026-06-06",
    duration: "2 Days / 1 Night",
    location: "Hepburn Bathhouse & Spa, Daylesford VIC",
    region: "VIC",
    category: "wellness",
    costPerPerson: 890,
    groupSize: 30,
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&h=500&fit=crop",
    description: "A weekend of deep restoration at one of Australia's premier mineral spa regions. Includes private mineral bathing, guided yoga and meditation sessions, a longevity science seminar on anti-aging protocols, sleep optimisation workshop, and farm-to-table organic dining.",
    highlights: ["Private mineral spa circuit", "Yoga & meditation sessions", "Longevity & anti-aging seminar", "Organic farm-to-table dining"],
    facilitator: "Dr. Rhonda Patrick (Virtual) + Local Wellness Team",
    exclusive: false,
    keyThemes: ["Longevity Science", "Sleep Optimisation", "Mindfulness"],
    keyTakeaway: "Implement evidence-based longevity and sleep protocols that measurably improve recovery, energy, and biological age markers.",
    hppLink: "Strengthens both pillars — recovery and sleep directly impact Body Score, while mindfulness improves Mind wellbeing metrics.",
    recommendedFor: "Participants showing elevated stress, poor sleep scores, or declining wellbeing trends",
  },
  {
    id: "EVT007",
    title: "Great Ocean Road — Adventure Challenge Day",
    subtitle: "Coastal hiking, abseiling & ocean swimming with Navy veterans",
    date: "Jun 20, 2026",
    dateSort: "2026-06-20",
    duration: "Full Day",
    location: "Great Ocean Road, Lorne to Apollo Bay VIC",
    region: "VIC",
    category: "adventure",
    costPerPerson: 520,
    groupSize: 40,
    image: "https://images.unsplash.com/photo-1501555088652-021faa106b9b?w=800&h=500&fit=crop",
    description: "A physically challenging day along one of Australia's most iconic coastlines. Led by former Navy Clearance Divers, the program includes coastal trail running, cliff abseiling, ocean swimming, and a debrief on mental toughness and composure under pressure.",
    highlights: ["Coastal trail challenge", "Cliff abseiling", "Ocean swimming session", "Mental toughness debrief"],
    facilitator: "Former Navy Clearance Diver Team",
    exclusive: false,
    keyThemes: ["Mental Toughness", "Composure Under Pressure", "Physical Endurance"],
    keyTakeaway: "Develop the ability to maintain composure and clear thinking during physically and mentally demanding situations.",
    hppLink: "Builds the Mind pillar — resilience, stress management, and composure under pressure directly correlate with PSH scores.",
    recommendedFor: "High-achievers in demanding roles who need to perform under sustained pressure",
  },
  {
    id: "EVT008",
    title: "NRL Origin Experience — State of Origin Live",
    subtitle: "Premium suite access to State of Origin with NRL legends",
    date: "Jun 25, 2026",
    dateSort: "2026-06-25",
    duration: "Evening",
    location: "MCG, Melbourne VIC",
    region: "VIC",
    category: "sport",
    costPerPerson: 950,
    groupSize: 30,
    image: nrlImg,
    description: "State of Origin at the MCG in a private corporate suite with retired NRL legends as hosts. Pre-game dinner, live commentary with insights from former players, and a post-game wrap focused on the psychology of elite competition and resilience.",
    highlights: ["Private corporate suite", "NRL legend hosts", "Pre-game dinner", "Post-game psychology debrief"],
    facilitator: "NRL Legends Panel",
    exclusive: true,
    keyThemes: ["Elite Competition Psychology", "Resilience", "Networking"],
    keyTakeaway: "Gain insights into the mental frameworks elite athletes use to perform under the highest competitive pressure.",
    hppLink: "Supports the Mind pillar — understanding elite psychology builds personal resilience and competitive mindset.",
    recommendedFor: "Senior executives and high-performing professionals who thrive in competitive environments",
  },
  {
    id: "EVT009",
    title: "Peptides, Nootropics & Longevity Summit",
    subtitle: "Cutting-edge science on cognitive enhancement & biological optimisation",
    date: "Jul 10, 2026",
    dateSort: "2026-07-10",
    duration: "Full Day",
    location: "Crown Conference Centre, Southbank VIC",
    region: "VIC",
    category: "nutrition",
    costPerPerson: 380,
    groupSize: 50,
    image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=800&h=500&fit=crop",
    description: "A deep-dive into the frontier of human optimisation. Leading researchers and practitioners present on therapeutic peptides, nootropic compounds, supplementation protocols, sleep science, and biological age reversal strategies. Includes personal protocol consultations.",
    highlights: ["Peptide therapy overview", "Nootropic science panel", "Sleep & recovery protocols", "1:1 protocol consultation"],
    facilitator: "Dr. Andrew Huberman (Virtual) + Local Specialists",
    exclusive: false,
    keyThemes: ["Cognitive Enhancement", "Biological Optimisation", "Sleep Science"],
    keyTakeaway: "Develop a personalised supplementation and sleep protocol backed by cutting-edge longevity science.",
    hppLink: "Directly impacts the Body pillar — optimises biomarkers, cognitive function, and biological age tracked through HubX data.",
    recommendedFor: "Data-driven professionals interested in evidence-based health optimisation",
  },
  {
    id: "EVT010",
    title: "Glamping Under the Stars — Grampians Retreat",
    subtitle: "Luxury glamping with mindfulness, stargazing & bush cooking",
    date: "Jul 18–19, 2026",
    dateSort: "2026-07-18",
    duration: "2 Days / 1 Night",
    location: "Grampians National Park, Halls Gap VIC",
    region: "VIC",
    category: "adventure",
    costPerPerson: 580,
    groupSize: 40,
    image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800&h=500&fit=crop",
    description: "A luxury glamping experience in the heart of the Grampians. Includes guided bushwalks to ancient Aboriginal rock art sites, sunset yoga on the ridgeline, bush tucker cooking with Indigenous guides, stargazing with an astronomer, and campfire storytelling sessions.",
    highlights: ["Luxury safari tent accommodation", "Aboriginal heritage walk", "Sunset ridge yoga", "Stargazing with astronomer"],
    facilitator: "Indigenous Cultural Guides + Wellness Team",
    exclusive: false,
    keyThemes: ["Mindfulness", "Cultural Connection", "Digital Detox"],
    keyTakeaway: "Reconnect with nature and Indigenous wisdom to reset perspective, reduce chronic stress, and build reflective capacity.",
    hppLink: "Addresses the Mind pillar — digital detox and nature immersion improve wellbeing, work-life balance, and stress levels.",
    recommendedFor: "Participants with high screen time, elevated stress, or declining work-life balance scores",
  },
  {
    id: "EVT011",
    title: "Swimming Australia — Elite Training Immersion",
    subtitle: "Train-with-the-best session at the Australian Institute of Sport",
    date: "Jul 31, 2026",
    dateSort: "2026-07-31",
    duration: "Half Day",
    location: "Melbourne Sports & Aquatic Centre, Albert Park VIC",
    region: "VIC",
    category: "sport",
    costPerPerson: 290,
    groupSize: 50,
    image: "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=800&h=500&fit=crop",
    description: "A morning with Swimming Australia's coaching staff and Olympic athletes. Includes a technique clinic, insights into periodisation and peaking strategies, recovery protocols, and a panel discussion on maintaining motivation and mental health in elite sport.",
    highlights: ["Swim technique clinic", "Olympic athlete panel", "Periodisation masterclass", "Recovery protocol demo"],
    facilitator: "Swimming Australia High Performance Unit",
    exclusive: true,
    keyThemes: ["Periodisation", "Motivation", "Mental Health in Elite Sport"],
    keyTakeaway: "Learn how Olympic athletes structure training cycles and maintain mental health under extreme performance demands.",
    hppLink: "Bridges Body and Mind — periodisation principles apply to managing energy and workload across business cycles.",
    recommendedFor: "Leaders managing cyclical high-demand periods like end of financial year or lending peaks",
  },
  {
    id: "EVT012",
    title: "Body Composition & Nutrition Design Lab",
    subtitle: "Personalised nutrition planning with leading dietitians and food scientists",
    date: "Aug 7, 2026",
    dateSort: "2026-08-07",
    duration: "Full Day",
    location: "Baker Heart & Diabetes Institute, Melbourne VIC",
    region: "VIC",
    category: "nutrition",
    costPerPerson: 420,
    groupSize: 50,
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&h=500&fit=crop",
    description: "A hands-on day at one of Australia's leading research institutes. Participants undergo body composition analysis (DEXA scan), receive personalised macro breakdowns, learn meal design principles from sports dietitians, and explore the science of the brain-body connection through food.",
    highlights: ["DEXA body composition scan", "Personalised macro plan", "Meal design workshop", "Brain-body nutrition talk"],
    facilitator: "Baker Institute Dietitians & Sports Scientists",
    exclusive: false,
    keyThemes: ["Body Composition", "Personalised Nutrition", "Brain-Body Connection"],
    keyTakeaway: "Receive personalised nutrition and body composition insights backed by clinical data from a leading Australian research institute.",
    hppLink: "Core Body pillar experience — DEXA data integrates directly with HubX scan results to create a complete physical profile.",
    recommendedFor: "All participants, especially those with body composition or metabolic health flags",
  },
  {
    id: "EVT013",
    title: "Survivor Stories — SAS & Veteran Resilience Night",
    subtitle: "An evening of lived experience stories from Australia's most resilient",
    date: "Aug 20, 2026",
    dateSort: "2026-08-20",
    duration: "Evening",
    location: "Shrine of Remembrance, Melbourne VIC",
    region: "VIC",
    category: "leadership",
    costPerPerson: 220,
    groupSize: 50,
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&h=500&fit=crop",
    description: "A deeply moving evening at Melbourne's Shrine of Remembrance. Hear firsthand accounts from SAS veterans, emergency service survivors, and individuals who have overcome extreme adversity. Facilitated discussion on personal discipline, purpose, post-traumatic growth, and what it means to serve.",
    highlights: ["SAS veteran keynote", "First responder panel", "Post-traumatic growth discussion", "Private Shrine access"],
    facilitator: "Commando Welfare Trust + Guest Veterans",
    exclusive: true,
    keyThemes: ["Post-Traumatic Growth", "Purpose & Discipline", "Emotional Resilience"],
    keyTakeaway: "Draw on lived experiences of Australia's most resilient individuals to build personal purpose, discipline, and emotional strength.",
    hppLink: "Core Mind pillar experience — directly addresses resilience, psychological safety, and emotional wellbeing dimensions.",
    recommendedFor: "All participants, particularly those navigating personal or professional adversity",
  },
  {
    id: "EVT014",
    title: "Netball Australia — Team Dynamics Masterclass",
    subtitle: "How elite netball teams build trust, communication, and cohesion",
    date: "Sep 4, 2026",
    dateSort: "2026-09-04",
    duration: "Half Day",
    location: "Melbourne Arena, Olympic Park VIC",
    region: "VIC",
    category: "sport",
    costPerPerson: 310,
    groupSize: 50,
    image: netballImg,
    description: "An interactive workshop with Netball Australia's high performance team. Explores how elite netball squads build trust and communication under pressure, with direct parallels to corporate team dynamics. Includes live training observation and team-building challenges.",
    highlights: ["Live training observation", "Team dynamics workshop", "Diamonds player Q&A", "Corporate parallels session"],
    facilitator: "Netball Australia High Performance",
    exclusive: true,
    keyThemes: ["Team Trust", "Communication Under Pressure", "Cohesion"],
    keyTakeaway: "Apply elite netball team dynamics frameworks to build stronger trust, communication, and cohesion in your corporate teams.",
    hppLink: "Supports the Mind pillar — work relationships, engagement, and psychosocial safety are directly measurable outcomes.",
    recommendedFor: "People managers and team leaders building or restructuring teams",
  },
  {
    id: "EVT015",
    title: "Whitsundays Scuba & Reef Restoration",
    subtitle: "Great Barrier Reef diving with marine biologists",
    date: "Sep 12–14, 2026",
    dateSort: "2026-09-12",
    duration: "3 Days / 2 Nights",
    location: "Hamilton Island & Great Barrier Reef, QLD",
    region: "QLD",
    category: "adventure",
    costPerPerson: 2400,
    groupSize: 20,
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&h=500&fit=crop",
    description: "A transformative 3-day experience on the Great Barrier Reef. Includes guided scuba diving with marine biologists, coral reef restoration participation, sunset sailing, and reflective sessions on environmental stewardship and purpose-driven leadership.",
    highlights: ["Guided reef scuba diving", "Coral restoration project", "Sunset sailing experience", "Environmental leadership talks"],
    facilitator: "Reef Restoration Foundation + Marine Biologists",
    exclusive: true,
    keyThemes: ["Environmental Stewardship", "Purpose-Driven Leadership", "Awe & Restoration"],
    keyTakeaway: "Experience the transformative power of environmental stewardship while building purpose-driven leadership perspectives.",
    hppLink: "Balances both pillars — physical activity improves Body metrics, while awe and purpose strengthen Mind wellbeing scores.",
    recommendedFor: "Senior leaders seeking deeper purpose alignment and those ready for a transformative experience",
  },
  {
    id: "EVT016",
    title: "High Performance Leadership — Business Titans Panel",
    subtitle: "Intimate fireside chat with Australia's top business leaders",
    date: "Sep 25, 2026",
    dateSort: "2026-09-25",
    duration: "Evening",
    location: "The Langham, Southbank, Melbourne VIC",
    region: "VIC",
    category: "leadership",
    costPerPerson: 380,
    groupSize: 50,
    image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&h=500&fit=crop",
    description: "An intimate evening at The Langham with a panel of Australia's most successful business leaders. Topics include personal discipline, decision-making under uncertainty, building high-performance cultures, and balancing ambition with wellbeing. Followed by networking dinner.",
    highlights: ["CEO panel discussion", "Leadership Q&A", "Networking dinner", "Personal discipline insights"],
    facilitator: "Curated Panel of Australian CEOs",
    exclusive: true,
    keyThemes: ["Decision-Making", "High-Performance Culture", "Ambition & Wellbeing"],
    keyTakeaway: "Learn from Australia's top business leaders how to build high-performance cultures while protecting personal wellbeing.",
    hppLink: "Addresses the Mind pillar — balancing ambition with wellbeing is critical to sustainable engagement and work-life balance.",
    recommendedFor: "Executive-level participants and aspiring senior leaders",
  },
  {
    id: "EVT017",
    title: "Triathlon Training Camp — Sprint Distance",
    subtitle: "Learn to tri with Ironman athletes and elite coaches",
    date: "Oct 3–4, 2026",
    dateSort: "2026-10-03",
    duration: "2 Days / 1 Night",
    location: "Torquay Surf Beach & You Yangs, VIC",
    region: "VIC",
    category: "sport",
    costPerPerson: 580,
    groupSize: 35,
    image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?w=800&h=500&fit=crop",
    description: "A weekend triathlon training camp for all levels, led by professional Ironman athletes. Covers open water swimming technique, cycling efficiency, running form, and race-day mental strategies. Culminates in a friendly team sprint triathlon on Sunday morning.",
    highlights: ["Open water swim coaching", "Cycling skills session", "Run form clinic", "Team sprint triathlon"],
    facilitator: "Professional Ironman Athletes & Coaches",
    exclusive: false,
    keyThemes: ["Multi-Discipline Fitness", "Goal Setting", "Mental Strategy"],
    keyTakeaway: "Build multi-discipline fitness while learning structured goal-setting and race-day mental strategies applicable to business.",
    hppLink: "Core Body pillar experience — cardiovascular fitness, VO2 max, and activity metrics all directly tracked in your health profile.",
    recommendedFor: "Fitness-motivated participants looking for a structured physical challenge",
  },
  {
    id: "EVT018",
    title: "Melbourne Cup Carnival — Luxury Race Day",
    subtitle: "The Birdcage experience with connections to racing's elite",
    date: "Nov 3, 2026",
    dateSort: "2026-11-03",
    duration: "Full Day",
    location: "Flemington Racecourse, Melbourne VIC",
    region: "VIC",
    category: "luxury",
    costPerPerson: 1500,
    groupSize: 30,
    image: horseRacingImg,
    description: "The ultimate Melbourne Cup experience in The Birdcage marquee precinct. Includes premium dining, champagne service, celebrity stylist consultations, and access to the exclusive enclosure with connections to racing industry leaders and celebrities.",
    highlights: ["Birdcage marquee access", "Premium dining & champagne", "Celebrity connections", "Stylist consultations"],
    facilitator: "Premium Events Team",
    exclusive: true,
    keyThemes: ["Networking", "Reward & Recognition", "Cultural Experience"],
    keyTakeaway: "Strengthen professional networks and celebrate team achievements in one of Australia's most iconic social occasions.",
    hppLink: "Supports the Mind pillar — social connection, recognition, and reward are key drivers of engagement and work relationships.",
    recommendedFor: "Top performers deserving of recognition and those who benefit from expanded professional networks",
  },
  {
    id: "EVT019",
    title: "Yoga & Sauna Ritual — Immersive Wellness Morning",
    subtitle: "Infrared sauna, yin yoga, and cold exposure with breath coaches",
    date: "Nov 14, 2026",
    dateSort: "2026-11-14",
    duration: "Half Day",
    location: "Found — Bathhouse, Kew, Melbourne VIC",
    region: "VIC",
    category: "wellness",
    costPerPerson: 180,
    groupSize: 30,
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&h=500&fit=crop",
    description: "A morning of guided wellness rituals. Begin with sunrise yin yoga, transition through infrared sauna circuits, guided Wim Hof-style cold exposure, and finish with a breathwork session. Includes a light organic breakfast and take-home wellness protocol.",
    highlights: ["Sunrise yin yoga", "Infrared sauna circuit", "Wim Hof cold exposure", "Breathwork & organic breakfast"],
    facilitator: "Certified Wim Hof Method Instructor",
    exclusive: false,
    keyThemes: ["Cold Exposure", "Breathwork", "Nervous System Regulation"],
    keyTakeaway: "Master practical breathwork and cold exposure techniques that regulate the nervous system and build daily resilience habits.",
    hppLink: "Supports both pillars — cold exposure and breathwork improve HRV and recovery (Body) while reducing stress levels (Mind).",
    recommendedFor: "All participants, especially those with elevated stress or low HRV readings",
  },
  {
    id: "EVT020",
    title: "Culinary Innovation — Private Restaurant Opening",
    subtitle: "Exclusive first-night access to Melbourne's newest fine dining concept",
    date: "Nov 28, 2026",
    dateSort: "2026-11-28",
    duration: "Evening",
    location: "Private Venue, Flinders Lane, Melbourne VIC",
    region: "VIC",
    category: "luxury",
    costPerPerson: 480,
    groupSize: 25,
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=500&fit=crop",
    description: "Be among the very first to experience Melbourne's most anticipated restaurant opening. A 7-course tasting menu paired with rare wines, direct interaction with the head chef, and behind-the-scenes kitchen tour. An exclusive night celebrating food as performance fuel.",
    highlights: ["7-course tasting menu", "Rare wine pairing", "Meet the head chef", "Kitchen tour access"],
    facilitator: "Award-Winning Head Chef",
    exclusive: true,
    keyThemes: ["Performance Nutrition", "Sensory Experience", "Exclusivity"],
    keyTakeaway: "Experience food as performance fuel through a world-class culinary lens, reinforcing the nutrition-performance connection.",
    hppLink: "Bridges both pillars — nutrition science supports Body metrics, while exclusive social experiences boost Mind engagement scores.",
    recommendedFor: "Food-enthusiast professionals and those exploring the nutrition-performance connection",
  },
  {
    id: "EVT021",
    title: "White Water Rafting — Mitta Mitta River Challenge",
    subtitle: "Grade 3–4 rapids with former Olympic kayakers",
    date: "Dec 5, 2026",
    dateSort: "2026-12-05",
    duration: "Full Day",
    location: "Mitta Mitta River, North East VIC",
    region: "VIC",
    category: "adventure",
    costPerPerson: 390,
    groupSize: 30,
    image: whitewaterImg,
    description: "An adrenaline-fueled day on Grade 3-4 rapids with former Olympic kayaking athletes as guides. The experience combines physical challenge with lessons in reading risk, making split-second decisions, and trusting your team — all highly transferable to corporate performance.",
    highlights: ["Grade 3-4 rapids adventure", "Olympic kayaker guides", "Risk & decision-making debrief", "Riverside BBQ lunch"],
    facilitator: "Former Olympic Kayaking Team",
    exclusive: false,
    keyThemes: ["Risk Assessment", "Split-Second Decisions", "Team Trust"],
    keyTakeaway: "Develop rapid decision-making and risk assessment skills in a high-adrenaline environment that mirrors business pressure.",
    hppLink: "Builds the Mind pillar — decision-making under pressure, team trust, and resilience are directly measured in psychosocial assessments.",
    recommendedFor: "Decision-makers in fast-paced roles and teams that need to build deeper trust",
  },
  {
    id: "EVT022",
    title: "NBL Behind the Scenes — Melbourne United",
    subtitle: "Courtside access, player training, and basketball performance science",
    date: "Dec 12, 2026",
    dateSort: "2026-12-12",
    duration: "Half Day",
    location: "John Cain Arena, Melbourne VIC",
    region: "VIC",
    category: "sport",
    costPerPerson: 280,
    groupSize: 50,
    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800&h=500&fit=crop",
    description: "Go behind the scenes with Melbourne United for a morning of basketball performance science. Includes watching a training session courtside, sports science lab tour, player Q&A, and a workshop on how basketball's fast-paced decision-making translates to business leadership.",
    highlights: ["Courtside training access", "Sports science lab tour", "Player panel Q&A", "Decision-making workshop"],
    facilitator: "Melbourne United Performance Team",
    exclusive: true,
    keyThemes: ["Fast-Paced Decision-Making", "Sports Science", "Leadership Agility"],
    keyTakeaway: "Translate basketball's rapid decision-making and sports science innovations into practical business leadership tools.",
    hppLink: "Connects to both pillars — sports science insights enhance Body understanding, while decision agility strengthens Mind performance.",
    recommendedFor: "Leaders in dynamic, fast-changing business environments",
  },
  {
    id: "EVT023",
    title: "End of Year Summit — Reflection & Goal Setting",
    subtitle: "Year-end retreat with psychologists and peak performance coaches",
    date: "Dec 18–19, 2026",
    dateSort: "2026-12-18",
    duration: "2 Days / 1 Night",
    location: "Jackalope Hotel, Mornington Peninsula VIC",
    region: "VIC",
    category: "leadership",
    costPerPerson: 950,
    groupSize: 50,
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&h=500&fit=crop",
    description: "A luxurious year-end retreat at one of Australia's most architecturally stunning boutique hotels. Facilitated reflection on the year's growth, personal goal-setting for 2027, psychologist-led resilience workshops, and a celebration dinner recognising the cohort's achievements.",
    highlights: ["Guided year-in-review", "2027 goal-setting workshop", "Resilience psychology session", "Black-tie celebration dinner"],
    facilitator: "Performance Psychologists & Executive Coaches",
    exclusive: true,
    keyThemes: ["Reflection & Growth", "Goal Setting", "Resilience Psychology"],
    keyTakeaway: "Consolidate a year of growth with guided reflection, set meaningful 2027 goals, and celebrate the cohort's collective achievements.",
    hppLink: "Capstone Mind pillar experience — reflection, goal-setting, and psychological resilience form the foundation for sustained high performance.",
    recommendedFor: "All participants — this is the culminating event that ties the entire HPP program together",
  },
];

function GlassCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-white/[0.04] backdrop-blur-xl border border-white/[0.08] rounded-2xl ${className}`}>
      {children}
    </div>
  );
}

export default function PartnersWhgEvedaEvents() {
  const [selectedEvents, setSelectedEvents] = useState<Set<string>>(new Set());
  const [activeCategory, setActiveCategory] = useState<EventCategory | "all">("all");
  const [expandedEvent, setExpandedEvent] = useState<string | null>(null);
  const [budgetLimit, setBudgetLimit] = useState<number>(15000);
  const [showBudgetBuilder, setShowBudgetBuilder] = useState(false);

  const filteredEvents = useMemo(() => {
    if (activeCategory === "all") return events;
    return events.filter((e) => e.category === activeCategory);
  }, [activeCategory]);

  const selectedList = useMemo(() => events.filter((e) => selectedEvents.has(e.id)), [selectedEvents]);
  const totalCost = useMemo(() => selectedList.reduce((sum, e) => sum + e.costPerPerson, 0), [selectedList]);
  const totalDays = useMemo(() => {
    return selectedList.reduce((sum, e) => {
      if (e.duration.includes("3 Days")) return sum + 3;
      if (e.duration.includes("2 Days")) return sum + 2;
      return sum + 1;
    }, 0);
  }, [selectedList]);

  const toggleEvent = (id: string) => {
    setSelectedEvents((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const budgetRemaining = budgetLimit - totalCost;
  const budgetPct = Math.min(100, (totalCost / budgetLimit) * 100);

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <header className="sticky top-0 z-50 bg-[#0a0e17]/80 backdrop-blur-xl border-b border-white/[0.06]">
        <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-3 flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <img src={whgLogo} alt="Wilson Hammond Group" className="h-7 w-auto" />
            <span className="text-white/20 text-xs">×</span>
            <img src={evedaLogo} alt="Eveda" className="h-7 w-auto" />
            <span className="text-white/20 text-xs">×</span>
            <img src={everperformLogo} alt="Everperform" className="h-4 w-auto" />
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-1 mr-2">
              <Link href="/partners/whg/eveda-X-everperform/">
                <span className="text-xs text-white/40 hover:text-white/70 cursor-pointer transition-colors px-2 py-1" data-testid="nav-back-hpp">← Overview</span>
              </Link>
              <Link href="/partners/whg/eveda-X-everperform/performer/">
                <span className="text-xs text-white/50 hover:text-cyan-300 hover:bg-cyan-500/10 px-3 py-1.5 rounded-lg cursor-pointer transition-colors" data-testid="nav-performer">Performer</span>
              </Link>
              <Link href="/partners/whg/eveda-X-everperform/coach/">
                <span className="text-xs text-white/50 hover:text-cyan-300 hover:bg-cyan-500/10 px-3 py-1.5 rounded-lg cursor-pointer transition-colors" data-testid="nav-coach">Coach</span>
              </Link>
              <Link href="/partners/whg/eveda-X-everperform/events/">
                <span className="text-xs font-medium text-cyan-300 bg-cyan-500/15 border border-cyan-500/30 px-3 py-1.5 rounded-lg cursor-pointer" data-testid="nav-events">Events</span>
              </Link>
            </div>
            <button
              onClick={() => setShowBudgetBuilder(!showBudgetBuilder)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-violet-500/15 text-violet-400 text-xs font-medium border border-violet-500/30 hover:bg-violet-500/25 transition-colors"
              data-testid="button-toggle-budget"
            >
              <DollarSign className="h-3.5 w-3.5" />
              {selectedEvents.size > 0 ? `${selectedEvents.size} selected — $${totalCost.toLocaleString()}/pp` : "Budget Builder"}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-[1400px] mx-auto px-4 md:px-8 py-8 md:py-12 space-y-8">
        <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
          <motion.div variants={fadeUp}>
            <div className="flex items-center gap-2 mb-3">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-gradient-to-r from-violet-500/20 to-cyan-500/20 border border-violet-500/30 text-violet-300">
                Money Can't Buy
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-white/[0.06] border border-white/[0.1] text-white/40">
                2026 Calendar
              </span>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold mb-3">
              <span className="bg-gradient-to-r from-violet-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                Experience Calendar
              </span>
            </h1>
            <p className="text-white/50 max-w-3xl text-sm md:text-base leading-relaxed">
              Curated experiences designed to connect WHG's High Performance Professionals with world-class health experts, elite athletes, thought leaders, and transformative adventures. Select events to build a personalised calendar and manage your per-person budget.
            </p>
          </motion.div>
        </motion.section>

        {showBudgetBuilder && (
          <motion.section initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
            <GlassCard className="p-5 border-violet-500/20">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold flex items-center gap-2">
                  <DollarSign className="h-5 w-5 text-violet-400" />
                  Budget Builder
                </h2>
                <button onClick={() => setShowBudgetBuilder(false)} className="text-white/30 hover:text-white/60" data-testid="button-close-budget">
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-5">
                <div className="bg-white/[0.04] rounded-xl p-3 text-center">
                  <p className="text-2xl font-bold text-white">{selectedEvents.size}</p>
                  <p className="text-[10px] text-white/40 mt-1">Events Selected</p>
                </div>
                <div className="bg-white/[0.04] rounded-xl p-3 text-center">
                  <p className="text-2xl font-bold text-cyan-400">{totalDays}</p>
                  <p className="text-[10px] text-white/40 mt-1">Total Days</p>
                </div>
                <div className="bg-white/[0.04] rounded-xl p-3 text-center">
                  <p className="text-2xl font-bold text-violet-400">${totalCost.toLocaleString()}</p>
                  <p className="text-[10px] text-white/40 mt-1">Cost Per Person</p>
                </div>
                <div className="bg-white/[0.04] rounded-xl p-3 text-center">
                  <p className={`text-2xl font-bold ${budgetRemaining >= 0 ? "text-emerald-400" : "text-red-400"}`}>${Math.abs(budgetRemaining).toLocaleString()}</p>
                  <p className="text-[10px] text-white/40 mt-1">{budgetRemaining >= 0 ? "Remaining" : "Over Budget"}</p>
                </div>
                <div className="bg-white/[0.04] rounded-xl p-3 text-center">
                  <p className="text-2xl font-bold text-orange-400">${(totalCost * 50).toLocaleString()}</p>
                  <p className="text-[10px] text-white/40 mt-1">Total (50 people)</p>
                </div>
              </div>

              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-white/50">Per-Person Budget</span>
                  <div className="flex items-center gap-2">
                    <button onClick={() => setBudgetLimit((b) => Math.max(1000, b - 1000))} className="w-6 h-6 rounded-lg bg-white/[0.06] flex items-center justify-center text-white/40 hover:text-white/70" data-testid="button-budget-decrease">
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="text-sm font-bold text-white w-20 text-center">${budgetLimit.toLocaleString()}</span>
                    <button onClick={() => setBudgetLimit((b) => b + 1000)} className="w-6 h-6 rounded-lg bg-white/[0.06] flex items-center justify-center text-white/40 hover:text-white/70" data-testid="button-budget-increase">
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                </div>
                <div className="h-2 bg-white/[0.06] rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${budgetPct > 100 ? "bg-red-500" : budgetPct > 80 ? "bg-orange-500" : "bg-emerald-500"}`}
                    style={{ width: `${Math.min(100, budgetPct)}%` }}
                  />
                </div>
              </div>

              {selectedList.length > 0 && (
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  <p className="text-xs text-white/40 font-medium">Selected Events:</p>
                  {selectedList
                    .sort((a, b) => a.dateSort.localeCompare(b.dateSort))
                    .map((evt) => (
                      <div key={evt.id} className="flex items-center justify-between bg-white/[0.03] rounded-lg px-3 py-2">
                        <div className="flex items-center gap-2">
                          <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded border ${categoryConfig[evt.category].bgColor}`}>
                            {categoryConfig[evt.category].label.split(" ")[0]}
                          </span>
                          <span className="text-xs text-white/80">{evt.title.split(" — ")[0]}</span>
                          <span className="text-[10px] text-white/30">{evt.date}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-xs font-medium text-white/60">${evt.costPerPerson.toLocaleString()}</span>
                          <button
                            onClick={() => toggleEvent(evt.id)}
                            className="text-red-400/60 hover:text-red-400 transition-colors"
                            data-testid={`button-remove-${evt.id}`}
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                </div>
              )}
            </GlassCard>
          </motion.section>
        )}

        <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
          <motion.div variants={fadeUp}>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setActiveCategory("all")}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors ${activeCategory === "all" ? "bg-white/[0.1] border-white/[0.2] text-white" : "bg-white/[0.03] border-white/[0.06] text-white/40 hover:text-white/60"}`}
                data-testid="filter-all"
              >
                All Events ({events.length})
              </button>
              {(Object.keys(categoryConfig) as EventCategory[]).map((cat) => {
                const cfg = categoryConfig[cat];
                const count = events.filter((e) => e.category === cat).length;
                const IconComp = cfg.icon;
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors flex items-center gap-1.5 ${activeCategory === cat ? `${cfg.bgColor} ${cfg.color}` : "bg-white/[0.03] border-white/[0.06] text-white/40 hover:text-white/60"}`}
                    data-testid={`filter-${cat}`}
                  >
                    <IconComp className="h-3 w-3" />
                    {cfg.label} ({count})
                  </button>
                );
              })}
            </div>
          </motion.div>
        </motion.section>

        <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={stagger}>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {filteredEvents.map((evt) => {
              const isSelected = selectedEvents.has(evt.id);
              const isExpanded = expandedEvent === evt.id;
              const cfg = categoryConfig[evt.category];
              const overBudget = !isSelected && totalCost + evt.costPerPerson > budgetLimit;

              return (
                <motion.div key={evt.id} variants={fadeUp}>
                  <div
                    className={`rounded-2xl overflow-hidden border transition-all ${isSelected ? "border-violet-500/40 ring-1 ring-violet-500/20" : "border-white/[0.08] hover:border-white/[0.15]"}`}
                    data-testid={`event-card-${evt.id}`}
                  >
                    <div className="relative h-44 overflow-hidden">
                      <img
                        src={evt.image}
                        alt={evt.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e17] via-[#0a0e17]/30 to-transparent" />

                      <div className="absolute top-3 left-3 flex items-center gap-2">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border backdrop-blur-sm ${cfg.bgColor} ${cfg.color}`}>
                          {cfg.label}
                        </span>
                        {evt.exclusive && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full border bg-amber-500/15 border-amber-500/30 text-amber-400 backdrop-blur-sm flex items-center gap-1">
                            <Sparkles className="h-2.5 w-2.5" /> Exclusive
                          </span>
                        )}
                      </div>

                      <button
                        onClick={(e) => { e.stopPropagation(); toggleEvent(evt.id); }}
                        className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-sm transition-all ${isSelected ? "bg-violet-500 text-white" : "bg-black/40 text-white/60 hover:bg-black/60 hover:text-white"}`}
                        data-testid={`button-select-${evt.id}`}
                      >
                        {isSelected ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                      </button>

                      <div className="absolute bottom-3 left-3 right-3">
                        <h3 className="text-sm font-bold text-white leading-tight">{evt.title}</h3>
                      </div>
                    </div>

                    <div className="bg-white/[0.03] p-4">
                      <p className="text-xs text-white/50 mb-3">{evt.subtitle}</p>

                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {evt.keyThemes.map((theme) => (
                          <span key={theme} className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-white/[0.06] border border-white/[0.08] text-white/50">
                            {theme}
                          </span>
                        ))}
                      </div>

                      <div className="space-y-2 mb-3">
                        <div className="flex items-start gap-1.5 text-[11px] text-white/50">
                          <Lightbulb className="h-3 w-3 text-amber-400/60 shrink-0 mt-0.5" />
                          <span className="leading-snug">{evt.keyTakeaway}</span>
                        </div>
                        <div className="flex items-start gap-1.5 text-[11px] text-white/50">
                          <Activity className="h-3 w-3 text-cyan-400/60 shrink-0 mt-0.5" />
                          <span className="leading-snug">{evt.hppLink}</span>
                        </div>
                        <div className="flex items-start gap-1.5 text-[11px] text-white/50">
                          <Target className="h-3 w-3 text-violet-400/60 shrink-0 mt-0.5" />
                          <span className="leading-snug">{evt.recommendedFor}</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-[11px] text-white/40 mb-3">
                        <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {evt.date}</span>
                        <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {evt.duration}</span>
                        <span className="flex items-center gap-1"><Users className="h-3 w-3" /> {evt.groupSize} pax</span>
                      </div>

                      <div className="flex items-center gap-1.5 text-[11px] text-white/40 mb-3">
                        <MapPin className="h-3 w-3 shrink-0" />
                        <span className="truncate">{evt.location}</span>
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-lg font-bold text-white">${evt.costPerPerson.toLocaleString()}</span>
                          <span className="text-[10px] text-white/30 ml-1">per person</span>
                          {overBudget && (
                            <span className="text-[10px] text-red-400 ml-2">Over budget</span>
                          )}
                        </div>
                        <button
                          onClick={() => setExpandedEvent(isExpanded ? null : evt.id)}
                          className="text-xs text-white/40 hover:text-white/70 flex items-center gap-1 transition-colors"
                          data-testid={`button-details-${evt.id}`}
                        >
                          Details {isExpanded ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
                        </button>
                      </div>

                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="mt-4 pt-4 border-t border-white/[0.06] space-y-3"
                          data-testid={`detail-panel-${evt.id}`}
                        >
                          <p className="text-xs text-white/60 leading-relaxed">{evt.description}</p>

                          <div>
                            <p className="text-[10px] font-bold tracking-wider uppercase text-white/30 mb-1.5">Highlights</p>
                            <div className="grid grid-cols-2 gap-1.5">
                              {evt.highlights.map((h, i) => (
                                <div key={i} className="flex items-center gap-1.5 text-[11px] text-white/50">
                                  <Zap className="h-3 w-3 text-cyan-400/50 shrink-0" />
                                  {h}
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="flex items-center gap-2 text-[11px] text-white/40">
                            <Shield className="h-3 w-3 text-violet-400/50" />
                            <span>Facilitated by: {evt.facilitator}</span>
                          </div>

                          <div className="flex items-center gap-2 pt-1">
                            <button
                              onClick={() => toggleEvent(evt.id)}
                              className={`flex-1 py-2 rounded-xl text-xs font-medium transition-colors ${isSelected ? "bg-red-500/15 text-red-400 border border-red-500/30 hover:bg-red-500/25" : "bg-violet-500/15 text-violet-400 border border-violet-500/30 hover:bg-violet-500/25"}`}
                              data-testid={`button-toggle-select-${evt.id}`}
                            >
                              {isSelected ? "Remove from Calendar" : "Add to Calendar"}
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        {selectedList.length > 0 && (
          <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.div variants={fadeUp}>
              <GlassCard className="p-5">
                <h2 className="text-lg font-bold mb-4 flex items-center gap-2" data-testid="text-calendar-summary-heading">
                  <Calendar className="h-5 w-5 text-cyan-400" />
                  Your 2026 Calendar
                </h2>
                <div className="space-y-3">
                  {selectedList
                    .sort((a, b) => a.dateSort.localeCompare(b.dateSort))
                    .map((evt, idx) => {
                      const cfg = categoryConfig[evt.category];
                      return (
                        <div key={evt.id} className="flex items-center gap-4 bg-white/[0.03] rounded-xl p-3" data-testid={`calendar-row-${evt.id}`}>
                          <div className="text-center shrink-0 w-12">
                            <p className="text-lg font-bold text-white">{idx + 1}</p>
                            <p className="text-[10px] text-white/30">event</p>
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded border ${cfg.bgColor} ${cfg.color}`}>{cfg.label.split(" ")[0]}</span>
                              {evt.exclusive && <Sparkles className="h-3 w-3 text-amber-400" />}
                            </div>
                            <p className="text-sm font-medium text-white truncate">{evt.title}</p>
                            <p className="text-[10px] text-white/40">{evt.date} • {evt.duration} • {evt.location.split(",")[0]}</p>
                          </div>
                          <div className="text-right shrink-0">
                            <p className="text-sm font-bold text-white">${evt.costPerPerson.toLocaleString()}</p>
                            <p className="text-[10px] text-white/30">per person</p>
                          </div>
                          <button
                            onClick={() => toggleEvent(evt.id)}
                            className="text-white/20 hover:text-red-400 transition-colors shrink-0"
                            data-testid={`calendar-remove-${evt.id}`}
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      );
                    })}
                </div>

                <div className="mt-5 pt-5 border-t border-white/[0.08]">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-white">{selectedList.length}</p>
                      <p className="text-[10px] text-white/40 mt-1">Events</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-cyan-400">{totalDays}</p>
                      <p className="text-[10px] text-white/40 mt-1">Days</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-violet-400">${totalCost.toLocaleString()}</p>
                      <p className="text-[10px] text-white/40 mt-1">Per Person</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-emerald-400">${(totalCost * 50).toLocaleString()}</p>
                      <p className="text-[10px] text-white/40 mt-1">Total (50 pax)</p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 p-3 rounded-xl bg-gradient-to-r from-violet-500/10 to-cyan-500/10 border border-violet-500/20">
                  <p className="text-xs text-white/60 text-center">
                    This calendar proposal has been curated for <span className="text-white font-medium">the WHG leadership team</span> and the WHG Residential Lending executive team. All events are subject to availability and can be customised to your team's preferences.
                  </p>
                </div>
              </GlassCard>
            </motion.div>
          </motion.section>
        )}

        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="flex items-center justify-center gap-3 py-8 opacity-40">
          <img src={whgLogo} alt="Wilson Hammond Group" className="h-6 w-auto" />
          <span className="text-xs text-white/30">×</span>
          <img src={evedaLogo} alt="Eveda" className="h-7 w-auto" />
          <span className="text-xs text-white/30">×</span>
          <img src={everperformLogo} alt="Everperform" className="h-4 w-auto" />
        </motion.div>
      </main>
    </div>
  );
}
