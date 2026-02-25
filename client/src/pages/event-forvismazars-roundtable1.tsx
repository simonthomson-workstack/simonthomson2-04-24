import { usePageMeta } from "@/hooks/use-page-meta";
import { motion } from "framer-motion";
import logoIcon from "@assets/image_1770743595788.png";
import fmLogo from "@assets/Forvis-mazars-logo.svg_1771968822526.png";
import gregPhoto from "@assets/Greg_Halse_LinkedIn_Image_1771970147379.jpg";
import anthonyPhoto from "@assets/Anthony_Blaney_Profile_Pic_1771970147377.jpg";
import sarahJanePhoto from "@assets/Sarah-Jane_Hedderman_LinkedIn_Profile_Pic_1772000279020.jpg";
import surveyPhoto from "@assets/Survey_Photo_Vertical_1771993190056.jpg";
import teamDanielImg from "@assets/team-daniel.webp";
import teamPetaImg from "@assets/team-peta.webp";
import teamTomImg from "@assets/team-tom.webp";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.09 } },
};

const themeCards = [
  { icon: "⚖️", title: "The Regulatory Reality", desc: "Australia's Managing Psychosocial Hazards at Work Code of Practice (2024) has fundamentally changed what's required of employers. We'll unpack what it actually means for your organisation — plainly and practically." },
  { icon: "💡", title: "Beyond Compliance", desc: "The organisations winning right now aren't just compliant — they're using psychosocial safety as a lever for culture, performance and retention. We'll show you how to frame this as an investment, not a cost." },
  { icon: "🤖", title: "Technology as an Enabler", desc: "AI and tools like Everperform's Intelligence Engine make it possible to know exactly who is at risk, where, and why — within 48 hours. We'll show you what that actually looks like in practice." },
  { icon: "🤝", title: "Peer Learning", desc: "The most valuable conversations happen between people facing the same challenges. This is a genuine roundtable — not a sales pitch. You'll leave with new ideas, new connections, and a clear next step." },
];

const agenda = [
  { time: "8:30", label: "Arrival", title: "Welcome, Coffee & Connections", desc: "Arrival and informal networking over breakfast. Pre-event survey results displayed as a live data visual — your cohort's collective voice on the room's screens as people arrive.", tag: "Networking", tagStyle: "bg-gray-100 text-gray-600", facilitators: [] },
  { time: "9:00", label: "Plenary", title: "Welcome, Context & The Cohort's Voice", desc: "Formal welcome from Forvis Mazars and Everperform. Reveal of pre-event survey aggregate themes — what's on the cohort's mind, in their own words. Attendees vote live on which themes matter most.", tag: "Plenary", tagStyle: "bg-violet-50 text-violet-700", facilitators: [{ name: "Greg Halse", org: "fm" }, { name: "Daniel Spitty", org: "ep" }] },
  { time: "9:30", label: "Guest Speaker", title: "Framing the Conversation: From Risk to Resilience", desc: "A senior guest speaker sets the scene for the day. Not a compliance lecture: a grounded, honest conversation about where we are, why it matters, and what the organisations getting this right are doing differently.", tag: "Keynote + Q&A", tagStyle: "bg-violet-50 text-violet-700", facilitators: [{ name: "Guest Speaker TBC", org: "guest" }, { name: "Anthony Blaney", org: "fm" }] },
  { time: "10:15", label: "Break", title: "Morning Tea", desc: "15-minute break. Tables are pre-set with discussion prompt cards — conversation starters for the roundtable session ahead.", tag: "Break", tagStyle: "bg-gray-100 text-gray-600", facilitators: [] },
  { time: "10:30", label: "Roundtables", title: "Facilitated Roundtable Discussions", desc: "Four curated tables, each exploring a distinct theme — informed by the pre-event survey results. Each table is co-facilitated by a Forvis Mazars and Everperform team member.", tag: "Breakout Roundtables · 60 min", tagStyle: "bg-teal-50 text-teal-700", facilitators: [{ name: "Sarah-Jane Hedderman", org: "fm" }, { name: "Anthony Blaney", org: "fm" }, { name: "Peta Sitcheff", org: "ep" }, { name: "Tom Boyd", org: "ep" }] },
  { time: "11:30", label: "Lunch", title: "Lunch & Informal Networking", desc: "A relaxed working lunch. Sitting arrangements rotate from morning tables — encouraging new connections.", tag: "Lunch · 45 min", tagStyle: "bg-gray-100 text-gray-600", facilitators: [] },
  { time: "12:15", label: "Panel", title: "Table Themes & Panel Synthesis", desc: "Each table's facilitator presents the key themes and practical ideas from their roundtable session. A short panel discussion responds to themes and draws out the most actionable insights.", tag: "Panel Discussion · 45 min", tagStyle: "bg-amber-50 text-amber-700", facilitators: [{ name: "Greg Halse", org: "fm" }, { name: "Daniel Spitty", org: "ep" }, { name: "Guest Speaker", org: "guest" }] },
  { time: "1:00", label: "Framework", title: "A Framework for Action", desc: "A practical, modular framework for addressing the themes surfaced during the day. Includes capability-building pathways, technology tools, and what 'good' looks like at 30, 60 and 90 days. Attendees leave with a one-page personal action planner.", tag: "Framework · 20 min", tagStyle: "bg-violet-50 text-violet-700", facilitators: [{ name: "Sarah-Jane Hedderman", org: "fm" }, { name: "Peta Sitcheff", org: "ep" }] },
  { time: "1:20", label: "Close", title: "Close, Next Steps & Connections", desc: "Closing remarks, next steps for attendees who wish to explore a discovery conversation, and time to continue conversations. A follow-up summary email with all resources sent within 24 hours.", tag: "Close · 10 min", tagStyle: "bg-gray-100 text-gray-600", facilitators: [{ name: "Greg Halse", org: "fm" }, { name: "Daniel Spitty", org: "ep" }] },
];

const roundtableThemes = [
  {
    letter: "A", title: "Compliance Without Fear",
    desc: "Unpacking the new obligations in plain language. What's actually required, what's best practice, and what will get you into trouble.",
    prompts: ["Where are you currently exposed?", "What does 'audit-ready' actually look like?", "How are peers managing board reporting?"],
    color: "emerald",
    bg: "from-emerald-50 to-emerald-100/40",
    border: "border-emerald-300/60",
    iconBg: "bg-emerald-100",
    iconColor: "text-emerald-600",
    letterColor: "text-emerald-400",
    promptColor: "text-emerald-700",
    tagBg: "bg-emerald-600",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    letter: "B", title: "Leadership & Culture",
    desc: "Leadership behaviour is the number one driver of psychosocial risk. How do you build capability without blame?",
    prompts: ["How do you develop leaders on this, not just inform them?", "What does psychological safety look like in practice?", "How do you handle leaders who are the problem?"],
    color: "violet",
    bg: "from-violet-50 to-violet-100/40",
    border: "border-violet-300/60",
    iconBg: "bg-violet-100",
    iconColor: "text-violet-600",
    letterColor: "text-violet-400",
    promptColor: "text-violet-700",
    tagBg: "bg-violet-600",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    letter: "C", title: "Data, Technology & Evidence",
    desc: "From anonymous surveys to named intelligence. What does good data look like — and how do you act on it without causing more problems?",
    prompts: ["What are peers measuring, and how?", "How do you handle named data sensitively?", "How do you turn a report into real action?"],
    color: "blue",
    bg: "from-blue-50 to-blue-100/40",
    border: "border-blue-300/60",
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
    letterColor: "text-blue-400",
    promptColor: "text-blue-700",
    tagBg: "bg-blue-600",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" />
        <path d="M3 5v14a2 2 0 0 0 2 2h16v-5" />
        <path d="M18 12a2 2 0 0 0 0 4h4v-4Z" />
      </svg>
    ),
  },
  {
    letter: "D", title: "Managing Change Well",
    desc: "Poor change management is consistently the highest-risk psychosocial hazard. How do you lead change in a way that reduces, not creates, risk?",
    prompts: ["What does 'good change communication' require?", "How do you consult without losing pace?", "How do you rebuild trust after poor change?"],
    color: "amber",
    bg: "from-amber-50 to-amber-100/40",
    border: "border-amber-300/60",
    iconBg: "bg-amber-100",
    iconColor: "text-amber-600",
    letterColor: "text-amber-400",
    promptColor: "text-amber-700",
    tagBg: "bg-amber-600",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 12h5" />
        <path d="M17 12h5" />
        <path d="m7 12 5-5 5 5" />
        <path d="m7 12 5 5 5-5" />
      </svg>
    ),
  },
];

const fmSpeakers = [
  { initials: "GH", name: "Greg Halse", title: "Partner — People Advisory", photo: gregPhoto, desc: "Greg leads Forvis Mazars' people advisory practice with deep expertise in HR strategy, psychosocial risk governance and executive leadership. He chairs the event and leads the opening and closing sessions.", linkedin: "https://www.linkedin.com/in/greghalse/" },
  { initials: "AB", name: "Anthony Blaney", title: "Director — Workplace Safety", photo: anthonyPhoto, desc: "Anthony specialises in WHS compliance, psychosocial risk assessment and safety management system design. He co-facilitates the guest speaker session and moderates the compliance and change management roundtables.", linkedin: "https://www.linkedin.com/in/anthonyblaney/" },
  { initials: "SH", name: "Sarah-Jane Hedderman", title: "Senior Manager — HR Advisory", photo: sarahJanePhoto, desc: "Sarah-Jane works directly with organisations on leadership capability development, culture transformation and HR program design. She facilitates the leadership and culture roundtable and presents the action framework.", linkedin: "https://www.linkedin.com/in/hedderman/" },
];

const epSpeakers = [
  { initials: "DS", name: "Daniel Spitty", title: "Director — Sales Enablement", photo: teamDanielImg, desc: "Operations specialist and former KPMG consultant with 20 years in performance software, focused on delivery excellence and continuous improvement. He speaks to the vision, the technology, and what the data shows.", linkedin: "https://www.linkedin.com/in/daniel-spitty/" },
  { initials: "PS", name: "Peta Sitcheff", title: "Head of Client Services", photo: teamPetaImg, desc: "Sales and partnerships executive with 25 years in health and med-tech, recognised for values-led growth and wellbeing advocacy as a Beyond Blue ambassador. She facilitates the data and technology roundtable, and co-presents the action framework.", linkedin: "https://www.linkedin.com/in/peta-sitcheff-20b8b483/" },
  { initials: "TB", name: "Tom Boyd", title: "Head of Performance", photo: teamTomImg, desc: "Leads client performance programs and champions workplace wellbeing through partnerships with WorkSafe Victoria, Movember and community foundations. He works with organisations through the assessment and intervention process.", linkedin: "https://www.linkedin.com/in/tomboyd17/" },
];

const surveySteps = [
  { num: "1", title: "Pre-Event Survey", desc: "Sent 10 days before the event. 5 minutes maximum. Covers your current psychosocial challenges, compliance concerns, and what you most want to get from the day.", tag: "10 Days Before", color: "bg-violet-600", tagBg: "bg-violet-100 text-violet-700", icon: (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="M16 13H8"/><path d="M16 17H8"/><path d="M10 9H8"/></svg>) },
  { num: "2", title: "Theme Synthesis", desc: "Forvis Mazars and Everperform analyse aggregate responses and identify the dominant themes across the cohort — shaping the roundtable topics and facilitator briefings.", tag: "Analysis Phase", color: "bg-teal-600", tagBg: "bg-teal-100 text-teal-700", icon: (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>) },
  { num: "3", title: "Personalised Seating", desc: "Tables are curated by industry and challenge type — so your roundtable group is the most relevant and generative conversation you can have on the day.", tag: "Curated Groups", color: "bg-amber-500", tagBg: "bg-amber-100 text-amber-700", icon: (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>) },
  { num: "4", title: "Live Results Revealed", desc: "Aggregate pre-event survey data is revealed at the start of the day — giving the room an immediate shared view of where the cohort is.", tag: "Event Day", color: "bg-blue-600", tagBg: "bg-blue-100 text-blue-700", icon: (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>) },
];

const inclusions = [
  "Full-day facilitation by senior Forvis Mazars and Everperform practitioners",
  "Pre-event diagnostic survey and personalised cohort insights",
  "Catering — arrival breakfast, morning tea and working lunch",
  "Personal action planner take-away",
  "Post-event summary pack with frameworks, templates and resources",
  "Introductions to peer organisations facing similar challenges",
];

export default function EventForvisMazarsRoundtable1() {
  usePageMeta({
    title: "Invitation | Psychosocial Safety Roundtable — Forvis Mazars × Everperform",
    description: "An intimate, facilitated forum for senior leaders ready to navigate the new psychosocial safety landscape — with clarity, practical tools, and a genuine peer community.",
    noIndex: true,
  });

  return (
    <div className="min-h-screen bg-white font-sans antialiased">
      {/* ── STICKY NAV ── */}
      <header className="sticky top-0 z-50 h-[68px] flex items-center justify-between px-8 md:px-16 border-b border-white/10" style={{ background: "rgba(30,27,75,0.97)", backdropFilter: "blur(10px)" }}>
        <div className="flex items-center gap-5">
          <a href="/" className="flex items-center gap-2.5 no-underline">
            <img src={logoIcon} alt="Everperform" className="h-7 w-7" />
            <span className="text-[13px] font-bold tracking-[0.15em] uppercase text-violet-300">Everperform</span>
          </a>
          <div className="w-px h-5 bg-white/20" />
          <img src={fmLogo} alt="Forvis Mazars" className="h-7 object-contain brightness-0 invert opacity-90" />
          <div className="hidden md:block w-px h-5 bg-white/20" />
          <span className="hidden md:inline-block bg-gradient-to-r from-amber-500 to-amber-400 text-white text-[10px] font-extrabold tracking-[0.12em] uppercase px-2.5 py-1 rounded" data-testid="badge-invite">Invitation Only</span>
        </div>
        <a href="#register" className="bg-[#C0272D] text-white px-5 py-2.5 rounded-lg text-[13px] font-bold no-underline hover:opacity-85 transition-opacity" data-testid="nav-cta-register">Request Your Invitation →</a>
      </header>

      {/* ── HERO ── */}
      <section className="relative overflow-hidden px-8 md:px-16 py-24 md:py-28" style={{ background: "linear-gradient(140deg, #0F0A2E 0%, #1E1B4B 40%, #2D1B69 70%, #1E3A5F 100%)" }}>
        <div className="absolute -top-[20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(217,119,6,0.15)_0%,transparent_70%)] pointer-events-none" />
        <div className="absolute bottom-[-30%] left-[30%] w-[800px] h-[800px] rounded-full bg-[radial-gradient(circle,rgba(107,33,168,0.25)_0%,transparent_70%)] pointer-events-none" />

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-16 lg:gap-20 items-start relative z-10">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.div variants={fadeUp} className="flex items-center gap-2.5 mb-6">
              <span className="w-5 h-px bg-amber-500/50" />
              <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-amber-500">Exclusive Roundtable — Limited to 30 Seats</span>
              <span className="w-5 h-px bg-amber-500/50" />
            </motion.div>

            <motion.div variants={fadeUp} className="flex flex-wrap gap-3 mb-8">
              {[
                { icon: "📅", text: "[Date TBC] · 8:30am – 1:30pm" },
                { icon: "📍", text: "[Venue TBC] · Melbourne CBD" },
              ].map((pill) => (
                <div key={pill.text} className="flex items-center gap-2 bg-white/[0.08] border border-white/15 rounded-lg px-4 py-2 text-[13px] text-white/80">
                  <span>{pill.icon}</span>
                  <span className="font-semibold text-white">{pill.text}</span>
                </div>
              ))}
            </motion.div>

            <motion.h1 variants={fadeUp} className="text-4xl md:text-5xl xl:text-[56px] font-extrabold text-white leading-[1.08] tracking-[-0.03em] mb-6">
              Psychosocial Safety:<br /><span className="text-amber-300">From Obligation to <span className="text-shimmer">Opportunity</span></span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-[17px] text-white/70 leading-[1.75] max-w-[660px] mb-9">
              An intimate, facilitated forum for senior leaders ready to navigate the new psychosocial safety landscape — with clarity, practical tools, and a genuine peer community.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-3.5">
              <a href="#register" className="inline-block bg-gradient-to-r from-amber-600 to-amber-500 text-white px-8 py-4 rounded-lg text-[15px] font-extrabold no-underline shadow-[0_4px_20px_rgba(217,119,6,0.35)] hover:-translate-y-0.5 hover:shadow-[0_8px_28px_rgba(217,119,6,0.45)] transition-all" data-testid="btn-hero-register">
                Request Your Invitation
              </a>
              <a href="#agenda" className="inline-block text-white/70 border border-white/20 px-6 py-4 rounded-lg text-sm font-semibold no-underline hover:border-white/50 hover:text-white transition-all" data-testid="btn-hero-agenda">
                View the Program →
              </a>
            </motion.div>
          </motion.div>

          {/* Seats card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white/[0.05] border border-white/12 rounded-2xl p-8"
          >
            <div className="flex items-center justify-between mb-5">
              <div>
                <p className="text-[11px] font-bold tracking-[0.15em] uppercase text-white/50 mb-1">Seats Remaining</p>
                <p className="text-[48px] font-extrabold text-white leading-none">8</p>
                <p className="text-[13px] text-white/55 mt-1">of 30 places available</p>
              </div>
              <span className="text-[40px]">🔒</span>
            </div>

            <div className="h-1.5 bg-white/10 rounded-full overflow-hidden mb-4">
              <motion.div className="h-full bg-gradient-to-r from-amber-600 to-amber-400 rounded-full" initial={{ width: 0 }} animate={{ width: "73%" }} transition={{ duration: 1.2, ease: "easeOut", delay: 0.4 }} />
            </div>

            <p className="text-xs text-white/50 mb-4">This event is by invitation only. Places are extended to senior leaders and their teams by Forvis Mazars and Everperform.</p>

            <div className="flex flex-col gap-2 mb-5">
              {["CEOs, MDs and Executive Leaders", "HR Directors and People & Culture Leads", "WHS, HSE and Risk Managers", "Board members with governance responsibility", "Operations and Line Management Leaders"].map((who) => (
                <div key={who} className="flex items-center gap-2.5 text-[13px] text-white/70">
                  <span className="text-amber-500 font-bold">→</span> {who}
                </div>
              ))}
            </div>

            <div className="bg-amber-500/12 border border-amber-500/25 rounded-lg px-4 py-3 text-center">
              <p className="text-xs text-white/65 italic">Half-day workshop format · Intimate & facilitated · Not a lecture</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── WHY THIS MATTERS ── */}
      <section className="bg-gray-50 px-8 md:px-16 py-20">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="mb-14">
            <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.12em] uppercase text-violet-700 mb-3.5">Why This Matters Now</motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-extrabold text-gray-950 tracking-tight leading-[1.1] mb-4">New Rules. Real Stakes. Practical Solutions.</motion.h2>
            <motion.p variants={fadeUp} className="text-base text-gray-500 leading-[1.75] max-w-2xl">Psychosocial safety has moved from 'emerging topic' to legal requirement. Most organisations are still catching up. This event is designed to help you get ahead — without the fear and jargon.</motion.p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {themeCards.map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="bg-white border border-gray-200 border-t-4 border-t-violet-600 rounded-2xl p-7 hover:shadow-lg transition-shadow"
                data-testid={`card-theme-${i}`}
              >
                <span className="text-[28px] mb-3.5 block">{card.icon}</span>
                <h3 className="text-base font-bold text-gray-950 mb-2.5">{card.title}</h3>
                <p className="text-[13px] text-gray-500 leading-[1.65]">{card.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRE-EVENT SURVEY ── */}
      <section className="bg-white px-8 md:px-16 py-24">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-16 items-start">
            <div>
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="mb-10">
                <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.12em] uppercase text-teal-600 mb-3.5">Before You Arrive</motion.p>
                <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-extrabold text-gray-950 tracking-tight leading-[1.1] mb-4">We Start Before the Day Does</motion.h2>
                <motion.p variants={fadeUp} className="text-base text-gray-500 leading-[1.75] max-w-xl">Every attendee receives a short pre-event survey that shapes the entire day. This ensures the roundtable reflects your challenges — not a generic agenda.</motion.p>
              </motion.div>

              <div className="relative flex flex-col gap-0">
                <div className="absolute left-[23px] top-[48px] bottom-[48px] w-px bg-gradient-to-b from-violet-300 via-teal-300 via-amber-300 to-blue-300 hidden md:block" />

                {surveySteps.map((step, i) => (
                  <motion.div
                    key={step.num}
                    initial={{ opacity: 0, x: -32 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.15, type: "spring", stiffness: 120, damping: 18 }}
                    className="relative flex gap-5 py-5 group"
                    data-testid={`card-survey-${step.num}`}
                  >
                    <div className="relative z-10 shrink-0 flex flex-col items-center">
                      <motion.div
                        className={`w-[46px] h-[46px] rounded-xl ${step.color} text-white flex items-center justify-center shadow-md`}
                        whileHover={{ scale: 1.08, rotate: 3 }}
                        transition={{ type: "spring", stiffness: 300, damping: 15 }}
                      >
                        {step.icon}
                      </motion.div>
                      {i < surveySteps.length - 1 && (
                        <motion.div
                          className="w-5 h-5 text-gray-300 mt-1"
                          initial={{ opacity: 0, y: -4 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.15 + 0.3, duration: 0.3 }}
                        >
                          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M10 4v12" />
                            <path d="m6 12 4 4 4-4" />
                          </svg>
                        </motion.div>
                      )}
                    </div>

                    <div className="flex-1 pt-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-[10px] font-bold tracking-[0.1em] uppercase text-gray-400">Step {step.num}</span>
                        <span className={`text-[10px] font-bold tracking-wide px-2 py-0.5 rounded ${step.tagBg}`}>{step.tag}</span>
                      </div>
                      <h3 className="text-base font-bold text-gray-950 mb-1.5 leading-snug">{step.title}</h3>
                      <p className="text-[13px] text-gray-500 leading-[1.65]">{step.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
                className="flex items-center gap-2 mt-4 text-[13px] text-gray-400 italic"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                Individual responses are completely confidential. Only aggregated, anonymous themes are shared with the room.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="hidden lg:block sticky top-28"
            >
              <div className="rounded-3xl overflow-hidden shadow-xl border border-gray-100">
                <img
                  src={surveyPhoto}
                  alt="Employee completing pre-event survey on mobile"
                  className="w-full h-[540px] object-cover object-center"
                  data-testid="img-survey-photo"
                />
              </div>
              <div className="mt-4 bg-teal-50 border border-teal-200/60 rounded-xl p-4 text-center">
                <p className="text-[11px] font-bold tracking-[0.1em] uppercase text-teal-600 mb-1">5-Minute Mobile Survey</p>
                <p className="text-xs text-gray-500 leading-snug">Completed before the event to shape your roundtable experience</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── AGENDA ── */}
      <section id="agenda" className="bg-gray-50 px-8 md:px-16 py-16">
        <div className="max-w-5xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="mb-10">
            <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.12em] uppercase text-violet-700 mb-3">Program Overview</motion.p>
            <motion.h2 variants={fadeUp} className="text-2xl md:text-3xl font-extrabold text-gray-950 tracking-tight leading-[1.1] mb-3">The Day at a Glance</motion.h2>
            <motion.p variants={fadeUp} className="text-sm text-gray-500 leading-[1.7] max-w-xl">An immersive half-day designed to move from context to clarity — finishing with a practical action framework you can take back to your organisation.</motion.p>
          </motion.div>

          <div className="relative">
            <div className="flex flex-col gap-1">
              {agenda.map((item, i) => {
                const isBreak = item.label === "Arrival" || item.label === "Break" || item.label === "Lunch";
                return (
                  <motion.div
                    key={item.time}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.04, type: "spring", stiffness: 140, damping: 20 }}
                    className={`relative grid grid-cols-[auto_20px_1fr] gap-0 ${isBreak ? "py-2.5" : "py-4"}`}
                    data-testid={`agenda-${item.time.replace(":", "")}`}
                  >
                    <div className="text-right pr-4 pt-0.5 min-w-[72px]">
                      <p className={`font-extrabold leading-none ${isBreak ? "text-[15px] text-gray-400" : "text-[17px] text-violet-700"}`}>{item.time}</p>
                    </div>
                    <div className="relative flex justify-center">
                      {i > 0 && <div className="absolute top-0 bottom-1/2 w-px bg-gradient-to-b from-violet-200 to-violet-300 hidden md:block" />}
                      {i < agenda.length - 1 && <div className="absolute top-1/2 bottom-0 w-px bg-gradient-to-b from-violet-300 to-violet-200 hidden md:block" />}
                      <div className={`relative z-10 w-3 h-3 rounded-full shrink-0 mt-1.5 ${isBreak ? "bg-gray-300" : "bg-violet-600 ring-4 ring-violet-100"}`} />
                    </div>

                    {isBreak ? (
                      <div className="flex items-center gap-3 py-1 pl-4">
                        <p className="text-[13px] font-medium text-gray-400 italic">{item.title}</p>
                        <span className={`text-[9px] font-bold uppercase tracking-wide px-2 py-0.5 rounded ${item.tagStyle}`}>{item.tag}</span>
                      </div>
                    ) : (
                      <div className="bg-white border border-gray-200/80 rounded-xl px-5 py-4 ml-4 hover:shadow-sm transition-shadow">
                        <div className="flex items-start justify-between gap-3 mb-1.5">
                          <h3 className="text-[15px] font-bold text-gray-950 leading-snug">{item.title}</h3>
                          <span className={`shrink-0 text-[9px] font-bold uppercase tracking-wide px-2 py-0.5 rounded whitespace-nowrap ${item.tagStyle}`}>{item.tag}</span>
                        </div>
                        <p className="text-[12px] text-gray-500 leading-[1.6] mb-2.5">{item.desc}</p>
                        {item.facilitators.length > 0 && (
                          <div className="flex flex-wrap gap-1.5">
                            {item.facilitators.map((f) => (
                              <span key={f.name} className="flex items-center gap-1.5 bg-gray-50 border border-gray-100 rounded-full px-2.5 py-0.5 text-[11px] font-semibold text-gray-700">
                                <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${f.org === "fm" ? "bg-[#C0272D]" : f.org === "ep" ? "bg-violet-600" : "bg-gray-700"}`} />
                                {f.name}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── ROUNDTABLE THEMES ── */}
      <section className="relative overflow-hidden px-8 md:px-16 py-24" style={{ background: "linear-gradient(160deg, #f8fafc 0%, #f0fdf4 25%, #f5f3ff 50%, #eff6ff 75%, #fffbeb 100%)" }}>
        <div className="absolute inset-0 pointer-events-none opacity-[0.04]" style={{ backgroundImage: "radial-gradient(circle, #6b21a8 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
            <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.15em] uppercase text-gray-400 mb-3.5">Roundtable Focus Areas</motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-extrabold text-gray-950 tracking-tight leading-[1.1] mb-4">The Conversations That Matter</motion.h2>
            <motion.p variants={fadeUp} className="text-base text-gray-500 leading-[1.75] max-w-2xl mx-auto">Tables are shaped by your pre-event survey responses. These are the four themes most likely to be explored — each one grounded in what organisations like yours are actually grappling with.</motion.p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {roundtableThemes.map((rt, i) => (
              <motion.div
                key={rt.letter}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.1 }}
                className={`relative bg-gradient-to-br ${rt.bg} border ${rt.border} rounded-3xl p-8 overflow-hidden cursor-default`}
                data-testid={`card-rt-${rt.letter}`}
              >
                <p className={`absolute top-5 right-7 text-[72px] font-black leading-none ${rt.letterColor} opacity-[0.12] select-none`}>{rt.letter}</p>

                <div className="flex items-start gap-5 mb-5 relative z-10">
                  <div className={`${rt.iconBg} w-14 h-14 rounded-2xl flex items-center justify-center ${rt.iconColor} shrink-0`}>
                    {rt.icon}
                  </div>
                  <div className="flex-1 pt-1">
                    <span className={`${rt.tagBg} text-white text-[9px] font-bold tracking-[0.12em] uppercase px-2 py-0.5 rounded inline-block mb-2`}>Table {rt.letter}</span>
                    <h3 className="text-lg font-extrabold text-gray-950 leading-snug">{rt.title}</h3>
                  </div>
                </div>

                <p className="text-[13px] text-gray-600 leading-[1.7] mb-5 relative z-10">{rt.desc}</p>

                <div className="relative z-10 bg-white/70 border border-white rounded-xl p-4">
                  <p className="text-[10px] font-bold tracking-[0.1em] uppercase text-gray-400 mb-2.5">Discussion Prompts</p>
                  <div className="flex flex-col gap-2">
                    {rt.prompts.map((p) => (
                      <div key={p} className="flex items-start gap-2">
                        <span className={`${rt.promptColor} text-sm font-bold mt-px shrink-0`}>&#x2192;</span>
                        <p className={`text-xs font-semibold ${rt.promptColor} leading-snug`}>{p}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FACILITATORS ── */}
      <section className="bg-white px-8 md:px-16 py-20">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="mb-14">
            <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.12em] uppercase text-violet-700 mb-3.5">Your Facilitators</motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-extrabold text-gray-950 tracking-tight leading-[1.1] mb-4">Expertise You Can Trust</motion.h2>
            <motion.p variants={fadeUp} className="text-base text-gray-500 leading-[1.75] max-w-2xl">This event is facilitated by senior practitioners from both organisations — people who work in this space every day, not generalist presenters.</motion.p>
          </motion.div>

          <div className="mb-12">
            <p className="text-[11px] font-bold tracking-[0.15em] uppercase text-[#C0272D] mb-5">Forvis Mazars Advisory Team</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {fmSpeakers.map((s, i) => (
                <motion.div
                  key={s.name}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="relative bg-white border border-gray-200 rounded-2xl p-7 text-center hover:shadow-lg transition-shadow flex flex-col items-center"
                  data-testid={`card-speaker-${s.initials.toLowerCase()}`}
                >
                  <img src={fmLogo} alt="Forvis Mazars" className="absolute top-5 right-5 h-7 object-contain opacity-60" />
                  {s.photo ? (
                    <div className="w-[72px] h-[72px] rounded-full mx-auto mb-4 overflow-hidden border-2 border-gray-200">
                      <img src={s.photo} alt={s.name} className="w-full h-full object-cover object-top" />
                    </div>
                  ) : (
                    <div className="w-[72px] h-[72px] rounded-full mx-auto mb-4 bg-gradient-to-br from-[#C0272D] to-[#8B1A1E] flex items-center justify-center text-white text-xl font-extrabold">{s.initials}</div>
                  )}
                  <p className="text-base font-bold text-gray-950 mb-1">{s.name}</p>
                  <p className="text-xs text-gray-500 mb-2">{s.title}</p>
                  <span className="inline-block text-[10px] font-bold tracking-wide uppercase bg-red-50 text-[#C0272D] px-2.5 py-1 rounded mb-3.5">Forvis Mazars</span>
                  <p className="text-[13px] text-gray-500 leading-[1.6] flex-1">{s.desc}</p>
                  {s.linkedin && (
                    <a
                      href={s.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#0A66C2] text-white px-4 py-2 rounded-full text-xs font-semibold no-underline mt-4 hover:bg-[#004182] transition-colors"
                      data-testid={`link-linkedin-${s.initials.toLowerCase()}`}
                    >
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
                      LinkedIn
                    </a>
                  )}
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <p className="text-[11px] font-bold tracking-[0.15em] uppercase text-violet-700 mb-5">Everperform Intelligence Engine Team</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {epSpeakers.map((s, i) => (
                <motion.div
                  key={s.name}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="bg-white border border-gray-200 rounded-2xl p-7 text-center hover:shadow-lg transition-shadow flex flex-col items-center"
                  data-testid={`card-speaker-${s.initials.toLowerCase()}`}
                >
                  {s.photo ? (
                    <div className="w-[72px] h-[72px] rounded-full mx-auto mb-4 overflow-hidden border-2 border-gray-200">
                      <img src={s.photo} alt={s.name} className="w-full h-full object-cover object-top" />
                    </div>
                  ) : (
                    <div className="w-[72px] h-[72px] rounded-full mx-auto mb-4 bg-gradient-to-br from-violet-700 to-violet-500 flex items-center justify-center text-white text-xl font-extrabold">{s.initials}</div>
                  )}
                  <p className="text-base font-bold text-gray-950 mb-1">{s.name}</p>
                  <p className="text-xs text-gray-500 mb-2">{s.title}</p>
                  <span className="inline-block text-[10px] font-bold tracking-wide uppercase bg-violet-50 text-violet-700 px-2.5 py-1 rounded mb-3.5">Everperform</span>
                  <p className="text-[13px] text-gray-500 leading-[1.6] flex-1">{s.desc}</p>
                  {s.linkedin && (
                    <a
                      href={s.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#0A66C2] text-white px-4 py-2 rounded-full text-xs font-semibold no-underline mt-4 hover:bg-[#004182] transition-colors"
                      data-testid={`link-linkedin-${s.initials.toLowerCase()}`}
                    >
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
                      LinkedIn
                    </a>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── REGISTER ── */}
      <section id="register" className="relative overflow-hidden px-8 md:px-16 py-24" style={{ background: "linear-gradient(135deg, #1E1B4B 0%, #0f0a2e 100%)" }}>
        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="mb-14">
            <motion.div variants={fadeUp} className="flex items-center gap-2.5 mb-3">
              <span className="w-4 h-px bg-amber-500/50" />
              <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-amber-500">Reserve Your Place</span>
              <span className="w-4 h-px bg-amber-500/50" />
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-[1.1] mb-4">Request Your Invitation</motion.h2>
            <motion.p variants={fadeUp} className="text-base text-white/65 leading-[1.75] max-w-xl">This event is invitation-only. Submit your details below and a member of the Forvis Mazars team will be in touch within 24 hours to confirm your place.</motion.p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55 }}>
              <div className="flex flex-col gap-6">
                {[
                  { icon: "📅", label: "Date", val: "[Date to be confirmed]", sub: "Morning half-day — 8:30am to 1:30pm" },
                  { icon: "📍", label: "Location", val: "[Venue — Melbourne CBD]", sub: "Full venue details provided on confirmation" },
                  { icon: "👥", label: "Capacity", val: "30 seats maximum", sub: "Curated for intimate, high-quality conversations" },
                  { icon: "💰", label: "Investment", val: "Complimentary", sub: "Hosted by Forvis Mazars and Everperform" },
                ].map((d) => (
                  <div key={d.label} className="flex gap-4 items-start">
                    <span className="text-xl shrink-0 mt-0.5">{d.icon}</span>
                    <div>
                      <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-white/50 mb-1">{d.label}</p>
                      <p className="text-[15px] text-white font-medium">{d.val}</p>
                      <p className="text-xs text-white/50 mt-0.5">{d.sub}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-9 bg-amber-500/10 border border-amber-500/25 rounded-xl p-6">
                <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-amber-300 mb-3">What's Included</p>
                <div className="flex flex-col gap-2.5">
                  {inclusions.map((inc) => (
                    <div key={inc} className="flex items-start gap-2.5 text-[13px] text-white/75">
                      <span className="text-amber-500 font-extrabold shrink-0 mt-px">✓</span> {inc}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white/[0.05] border border-white/12 rounded-2xl p-9 flex flex-col gap-3.5"
            >
              <p className="text-lg font-bold text-white tracking-tight mb-1">Request Your Place</p>
              <p className="text-sm text-white/60 mb-3">Tell us a little about yourself and your organisation. Places are confirmed by the Forvis Mazars team within 24 hours.</p>

              <div className="grid grid-cols-2 gap-3">
                <input type="text" placeholder="First name" className="bg-white/[0.08] border border-white/18 rounded-lg px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none focus:border-amber-500 transition-colors" data-testid="input-firstname" />
                <input type="text" placeholder="Last name" className="bg-white/[0.08] border border-white/18 rounded-lg px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none focus:border-amber-500 transition-colors" data-testid="input-lastname" />
              </div>
              <input type="text" placeholder="Job title" className="bg-white/[0.08] border border-white/18 rounded-lg px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none focus:border-amber-500 transition-colors" data-testid="input-jobtitle" />
              <input type="text" placeholder="Organisation name" className="bg-white/[0.08] border border-white/18 rounded-lg px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none focus:border-amber-500 transition-colors" data-testid="input-org" />
              <div className="grid grid-cols-2 gap-3">
                <input type="email" placeholder="Work email" className="bg-white/[0.08] border border-white/18 rounded-lg px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none focus:border-amber-500 transition-colors" data-testid="input-email" />
                <input type="tel" placeholder="Phone" className="bg-white/[0.08] border border-white/18 rounded-lg px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none focus:border-amber-500 transition-colors" data-testid="input-phone" />
              </div>
              <select className="bg-white/[0.08] border border-white/18 rounded-lg px-4 py-3 text-sm text-white/70 outline-none focus:border-amber-500 transition-colors appearance-none" data-testid="select-industry">
                <option value="" disabled>Industry sector</option>
                <option>Construction & Engineering</option>
                <option>Healthcare & Aged Care</option>
                <option>Professional Services</option>
                <option>Financial Services</option>
                <option>Retail & Consumer</option>
                <option>Logistics & Supply Chain</option>
                <option>Government & Public Sector</option>
                <option>Technology & SaaS</option>
                <option>Manufacturing</option>
                <option>Other</option>
              </select>
              <select className="bg-white/[0.08] border border-white/18 rounded-lg px-4 py-3 text-sm text-white/70 outline-none focus:border-amber-500 transition-colors appearance-none" data-testid="select-interest">
                <option value="" disabled>What's prompting your interest?</option>
                <option>We need to meet WHS psychosocial obligations</option>
                <option>We've had a workplace incident or claim</option>
                <option>We have a culture or engagement challenge</option>
                <option>We're reviewing our people risk strategy</option>
                <option>A peer recommended this event</option>
                <option>I want to understand what peers are doing</option>
              </select>
              <label className="flex items-start gap-2.5 cursor-pointer">
                <input type="checkbox" className="mt-1 accent-amber-500 shrink-0" data-testid="checkbox-consent" />
                <span className="text-[13px] text-white/60 leading-snug">I understand this event is invitation-only and that my registration will be reviewed by the Forvis Mazars team before being confirmed.</span>
              </label>
              <button type="button" className="w-full bg-gradient-to-r from-amber-600 to-amber-500 text-white py-4 rounded-lg text-[15px] font-extrabold hover:opacity-90 transition-opacity mt-1" data-testid="btn-register-submit">
                Request My Invitation →
              </button>
              <p className="text-[11px] text-white/35 text-center mt-1">Your details are shared only with Forvis Mazars and Everperform. We do not share them with third parties.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="px-8 md:px-16 py-6 flex flex-col md:flex-row items-center justify-between gap-3 border-t border-white/[0.05]" style={{ background: "#080612" }}>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <img src={fmLogo} alt="Forvis Mazars" className="h-4 object-contain brightness-0 invert opacity-50" />
            <span className="text-white/25 text-xs">×</span>
            <img src={logoIcon} alt="Everperform" className="h-5 w-5 opacity-60" />
            <span className="text-[13px] font-semibold text-white/40 tracking-[0.05em]">Everperform</span>
          </div>
        </div>
        <span className="text-[11px] text-white/25">Invitation-Only Roundtable Event · For enquiries contact Forvis Mazars People Advisory.</span>
      </footer>
    </div>
  );
}
