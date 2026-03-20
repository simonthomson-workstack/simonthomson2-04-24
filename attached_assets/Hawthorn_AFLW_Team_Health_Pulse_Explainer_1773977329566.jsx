import { useState } from "react";

const EP = {
  navy: "#0F2B46",
  deep: "#0A1F33",
  teal: "#1DB4A2",
  tealDark: "#178F81",
  tealLight: "#E8F7F5",
  accent: "#E8734A",
  warm: "#F5A623",
  char: "#2D3748",
  g7: "#4A5568",
  g5: "#718096",
  g3: "#CBD5E0",
  g1: "#EDF2F7",
  bg: "#F7FAFC",
  white: "#FFFFFF",
};

const steps = [
  {
    num: "01",
    label: "PULSE",
    title: "Listen",
    icon: "📡",
    color: EP.teal,
    bgColor: EP.tealLight,
    desc: "Short, regular micro-pulses delivered via app or email. 5 questions, under 60 seconds. Covers energy, workload balance, team connection, psychological safety, and life demands.",
    who: "All AFLW players, coaching staff, high-performance team, and corporate/admin support.",
    freq: "Fortnightly (players) · Monthly (staff)",
  },
  {
    num: "02",
    label: "SURFACE",
    title: "Identify Signals",
    icon: "🔍",
    color: "#5B8DEF",
    bgColor: "#EBF1FD",
    desc: "The platform analyses individual responses against personal baselines and cohort benchmarks. Declining trends, sudden drops, and critical thresholds are automatically surfaced.",
    who: "Everperform platform — automated signal detection with human review by designated wellbeing leads.",
    freq: "Real-time · Always on",
  },
  {
    num: "03",
    label: "ASSESS",
    title: "Understand Context",
    icon: "🧭",
    color: "#8B5CF6",
    bgColor: "#F3F0FF",
    desc: "Flagged signals are reviewed alongside contextual factors: fixture load, travel schedule, injury status, life events. Is this a normal dip or an emerging concern? The transparent model means we can ask directly.",
    who: "Player Development Manager (players) · GM AFLW (staff) · designated wellbeing leads.",
    freq: "Within 48 hours of a flag",
  },
  {
    num: "04",
    label: "ACT",
    title: "Engage & Support",
    icon: "🤝",
    color: EP.accent,
    bgColor: "#FFF5F0",
    desc: "A warm, human conversation — not a formal intervention. Check in. Listen. Connect the person with the right support: club psychologist, peer mentor, professional referral, or simply letting them know someone noticed.",
    who: "The right person for the situation — could be a teammate, coach, PDM, or external professional.",
    freq: "Immediate for critical flags · Within 1 week for trend flags",
  },
  {
    num: "05",
    label: "SUPPORT",
    title: "Manage & Control",
    icon: "🛡️",
    color: "#E74694",
    bgColor: "#FDF0F6",
    desc: "If a psychosocial hazard is identified (excessive workload, role conflict, isolation, harassment), take action to control it. Adjust training loads, modify schedules, provide additional resources, escalate if needed.",
    who: "Club leadership, coaching staff, HR — depending on the hazard and severity.",
    freq: "Ongoing until the hazard is controlled",
  },
  {
    num: "06",
    label: "MONITOR",
    title: "Track & Close the Loop",
    icon: "📊",
    color: EP.tealDark,
    bgColor: EP.tealLight,
    desc: "Continue monitoring through subsequent pulses. Has the person's wellbeing recovered? Has the intervention worked? Are there systemic patterns across the team that need addressing? The loop never stops.",
    who: "Everperform platform + designated wellbeing leads + seasonal reporting to club leadership.",
    freq: "Continuous — the next pulse is always coming",
  },
];

const eventTriggers = [
  { event: "Significant Injury", pulse: "Recovery & mental health check at 1, 3, 6 weeks", icon: "🏥" },
  { event: "Heavy Travel Block", pulse: "Life balance & fatigue assessment pre and post", icon: "✈️" },
  { event: "Mid-Season Pressure", pulse: "Team cohesion & psychological safety deep-dive", icon: "⚡" },
  { event: "End of Season", pulse: "Comprehensive wellbeing review & transition support", icon: "🏁" },
  { event: "External Life Event", pulse: "Proactive check-in triggered by self-report or peer flag", icon: "💬" },
];

export default function PulseExplainer() {
  const [activeStep, setActiveStep] = useState(null);

  return (
    <div style={{ fontFamily: "'Inter', 'Segoe UI', Arial, sans-serif", background: EP.bg, minHeight: "100vh" }}>
      {/* Header */}
      <div style={{ background: EP.navy, padding: "32px 40px 28px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 0, right: 0, width: 300, height: 300, background: `radial-gradient(circle at top right, ${EP.teal}15, transparent 70%)` }} />
        <div style={{ maxWidth: 960, margin: "0 auto", position: "relative" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
            <span style={{ color: EP.teal, fontSize: 13, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase" }}>EVERPERFORM</span>
            <span style={{ color: EP.g5, fontSize: 13 }}>×</span>
            <span style={{ color: EP.g3, fontSize: 13, fontWeight: 600, letterSpacing: 2 }}>HAWTHORN AFLW</span>
          </div>
          <h1 style={{ color: EP.white, fontSize: 32, fontWeight: 800, margin: "0 0 8px", lineHeight: 1.2 }}>
            The Team Health Pulse
          </h1>
          <p style={{ color: EP.g3, fontSize: 16, margin: "0 0 4px", lineHeight: 1.5 }}>
            A continuous wellbeing safety net for your AFLW athletes, staff, and support community.
          </p>
          <p style={{ color: EP.teal, fontSize: 14, fontStyle: "italic", margin: 0 }}>
            Behind every performance is a person. We're watching out for them.
          </p>
        </div>
      </div>

      <div style={{ maxWidth: 960, margin: "0 auto", padding: "32px 24px" }}>

        {/* Intro */}
        <div style={{ background: EP.white, borderRadius: 12, padding: "24px 28px", marginBottom: 28, border: `1px solid ${EP.g3}`, boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
          <h2 style={{ color: EP.navy, fontSize: 18, fontWeight: 700, margin: "0 0 12px" }}>How It Works</h2>
          <p style={{ color: EP.char, fontSize: 14, lineHeight: 1.65, margin: 0 }}>
            The Team Health Pulse is a <strong>continuous wellbeing loop</strong> — not a one-off survey. Every fortnight, each person answers 5 short questions via their phone. The platform surfaces early warning signals. Designated wellbeing leads review, act, and monitor. The loop never stops. Drawing on established WHS risk management principles (identify → assess → control → review), we've built a care-first framework designed specifically for high-performance environments where people are conditioned to push through pain.
          </p>
        </div>

        {/* The Loop — Visual */}
        <div style={{ position: "relative", marginBottom: 16 }}>
          {/* Central circle */}
          <div style={{ 
            display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
            margin: "0 auto 24px", width: 160, height: 160, borderRadius: "50%",
            background: `linear-gradient(135deg, ${EP.navy}, ${EP.deep})`,
            boxShadow: `0 0 0 4px ${EP.teal}40, 0 8px 24px rgba(0,0,0,0.15)`,
          }}>
            <span style={{ fontSize: 11, color: EP.teal, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase" }}>CONTINUOUS</span>
            <span style={{ fontSize: 22, fontWeight: 800, color: EP.white, lineHeight: 1.1, marginTop: 2 }}>Wellbeing</span>
            <span style={{ fontSize: 22, fontWeight: 800, color: EP.teal, lineHeight: 1.1 }}>Loop</span>
            <span style={{ fontSize: 10, color: EP.g5, marginTop: 4 }}>↻ Never stops</span>
          </div>

          {/* Arrow hint */}
          <div style={{ textAlign: "center", marginBottom: 20 }}>
            <span style={{ fontSize: 12, color: EP.g5, fontStyle: "italic" }}>Click any step to learn more</span>
          </div>

          {/* Step cards in a flow */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
            {steps.map((step, i) => {
              const isActive = activeStep === i;
              return (
                <div
                  key={i}
                  onClick={() => setActiveStep(isActive ? null : i)}
                  style={{
                    background: isActive ? step.bgColor : EP.white,
                    borderRadius: 10,
                    padding: "16px 16px 14px",
                    border: `2px solid ${isActive ? step.color : EP.g3}`,
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                    transform: isActive ? "scale(1.02)" : "scale(1)",
                    boxShadow: isActive ? `0 4px 16px ${step.color}25` : "0 1px 3px rgba(0,0,0,0.04)",
                    position: "relative",
                  }}
                >
                  {/* Step number + arrow connector */}
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ 
                        background: step.color, color: EP.white, fontSize: 10, fontWeight: 800,
                        padding: "2px 8px", borderRadius: 4, letterSpacing: 1,
                      }}>{step.num}</span>
                      <span style={{ fontSize: 10, fontWeight: 700, color: step.color, letterSpacing: 1.5, textTransform: "uppercase" }}>{step.label}</span>
                    </div>
                    <span style={{ fontSize: 20 }}>{step.icon}</span>
                  </div>
                  <h3 style={{ color: EP.navy, fontSize: 15, fontWeight: 700, margin: "0 0 6px" }}>{step.title}</h3>
                  <p style={{ color: EP.g7, fontSize: 12, lineHeight: 1.5, margin: 0 }}>
                    {isActive ? step.desc : step.desc.substring(0, 100) + "..."}
                  </p>
                  {isActive && (
                    <div style={{ marginTop: 10, paddingTop: 10, borderTop: `1px solid ${step.color}30` }}>
                      <div style={{ fontSize: 11, color: EP.g5, marginBottom: 4 }}>
                        <strong style={{ color: step.color }}>WHO:</strong> {step.who}
                      </div>
                      <div style={{ fontSize: 11, color: EP.g5 }}>
                        <strong style={{ color: step.color }}>WHEN:</strong> {step.freq}
                      </div>
                    </div>
                  )}
                  {/* Flow arrow */}
                  {i < 5 && i !== 2 && (
                    <div style={{
                      position: "absolute", right: -10, top: "50%", transform: "translateY(-50%)",
                      color: EP.g3, fontSize: 16, fontWeight: 700, zIndex: 2,
                    }}>→</div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Loop-back arrow */}
          <div style={{ textAlign: "center", margin: "12px 0 4px" }}>
            <div style={{ 
              display: "inline-flex", alignItems: "center", gap: 8,
              background: EP.tealLight, padding: "6px 16px", borderRadius: 20,
              border: `1px solid ${EP.teal}40`,
            }}>
              <span style={{ fontSize: 16 }}>↻</span>
              <span style={{ fontSize: 12, fontWeight: 600, color: EP.tealDark }}>
                Loop repeats continuously — the next pulse is always coming
              </span>
            </div>
          </div>
        </div>

        {/* Event-Triggered Pulses */}
        <div style={{ background: EP.white, borderRadius: 12, padding: "24px 28px", marginBottom: 24, border: `1px solid ${EP.g3}`, boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
            <div style={{ background: EP.accent, width: 4, height: 24, borderRadius: 2 }} />
            <h2 style={{ color: EP.navy, fontSize: 17, fontWeight: 700, margin: 0 }}>Event-Triggered Pulses</h2>
            <span style={{ fontSize: 11, color: EP.g5, fontStyle: "italic" }}>— beyond the regular cycle</span>
          </div>
          <p style={{ color: EP.g7, fontSize: 13, lineHeight: 1.6, margin: "0 0 16px" }}>
            In addition to the continuous loop, specific events trigger targeted wellbeing checks. These ensure critical moments don't slip through the regular monitoring cadence.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 10 }}>
            {eventTriggers.map((t, i) => (
              <div key={i} style={{
                background: EP.bg, borderRadius: 8, padding: "12px 10px", textAlign: "center",
                border: `1px solid ${EP.g3}`,
              }}>
                <div style={{ fontSize: 22, marginBottom: 6 }}>{t.icon}</div>
                <div style={{ fontSize: 11, fontWeight: 700, color: EP.navy, marginBottom: 4, lineHeight: 1.3 }}>{t.event}</div>
                <div style={{ fontSize: 10, color: EP.g5, lineHeight: 1.4 }}>{t.pulse}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Who's Covered */}
        <div style={{ background: EP.white, borderRadius: 12, padding: "24px 28px", marginBottom: 24, border: `1px solid ${EP.g3}`, boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
            <div style={{ background: EP.teal, width: 4, height: 24, borderRadius: 2 }} />
            <h2 style={{ color: EP.navy, fontSize: 17, fontWeight: 700, margin: 0 }}>Who's Protected</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
            {[
              { group: "AFLW Players", detail: "Playing group — those juggling sport, work, and study", pulse: "Fortnightly", icon: "🏉" },
              { group: "Coaching Staff", detail: "Senior coach, assistants, development coaches", pulse: "Monthly", icon: "📋" },
              { group: "High-Performance Team", detail: "Medical, physio, S&C, psychology, nutrition", pulse: "Monthly", icon: "💪" },
              { group: "Corporate & Admin", detail: "Operations, marketing, admin — the people who make it all run", pulse: "Monthly", icon: "🏢" },
            ].map((g, i) => (
              <div key={i} style={{
                background: EP.bg, borderRadius: 8, padding: "16px 14px",
                borderTop: `3px solid ${EP.teal}`,
              }}>
                <div style={{ fontSize: 22, marginBottom: 8 }}>{g.icon}</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: EP.navy, marginBottom: 4 }}>{g.group}</div>
                <div style={{ fontSize: 11, color: EP.g7, lineHeight: 1.4, marginBottom: 8 }}>{g.detail}</div>
                <div style={{
                  display: "inline-block", fontSize: 10, fontWeight: 600, color: EP.tealDark,
                  background: EP.tealLight, padding: "2px 8px", borderRadius: 4,
                }}>{g.pulse}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Key Principles */}
        <div style={{ 
          background: `linear-gradient(135deg, ${EP.navy}, ${EP.deep})`,
          borderRadius: 12, padding: "24px 28px", marginBottom: 24,
        }}>
          <h2 style={{ color: EP.teal, fontSize: 13, fontWeight: 700, letterSpacing: 2, margin: "0 0 16px", textTransform: "uppercase" }}>
            How This Is Different
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16 }}>
            {[
              { title: "Transparent, Not Anonymous", desc: "Individual responses visible to designated wellbeing leads. When someone's struggling, the right person knows — and can act." },
              { title: "Continuous, Not Episodic", desc: "Regular micro-pulses replace annual surveys. A living safety net, not a snapshot that's outdated before the report is read." },
              { title: "Proactive, Not Reactive", desc: "We don't wait for someone to raise their hand. The system surfaces signals early so support arrives before crisis." },
              { title: "Care-First, Not Compliance-First", desc: "Built around the WHS duty of care framework but led by genuine care for people. Compliance is the floor, not the ceiling." },
            ].map((p, i) => (
              <div key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                <div style={{ width: 3, minHeight: 40, background: EP.teal, borderRadius: 2, flexShrink: 0, marginTop: 2 }} />
                <div>
                  <div style={{ color: EP.white, fontSize: 13, fontWeight: 700, marginBottom: 4 }}>{p.title}</div>
                  <div style={{ color: EP.g3, fontSize: 12, lineHeight: 1.5 }}>{p.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Regulatory context — subtle */}
        <div style={{ 
          background: EP.tealLight, borderRadius: 10, padding: "16px 24px", marginBottom: 24,
          borderLeft: `4px solid ${EP.teal}`,
        }}>
          <p style={{ color: EP.char, fontSize: 12, lineHeight: 1.6, margin: 0 }}>
            <strong style={{ color: EP.navy }}>Regulatory Context:</strong> Victoria's Occupational Health & Safety (Psychological Health) Regulations 2025 require all organisations to identify, assess, and control psychosocial hazards with the same rigour as physical risks. The Team Health Pulse provides a structured, evidence-based framework for meeting this duty of care — while keeping the focus where it belongs: on the people.
          </p>
        </div>

        {/* Footer */}
        <div style={{ textAlign: "center", padding: "20px 0 8px", borderTop: `2px solid ${EP.teal}` }}>
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 8, marginBottom: 8 }}>
            <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: 2, color: EP.navy }}>EVERPERFORM</span>
            <span style={{ color: EP.g5, fontSize: 12 }}>|</span>
            <span style={{ fontSize: 12, color: EP.teal, fontStyle: "italic" }}>The Guardian Program</span>
          </div>
          <p style={{ color: EP.g5, fontSize: 11, margin: "0 0 4px" }}>
            Protecting Those Who Protect Us
          </p>
          <p style={{ color: EP.g5, fontSize: 11, margin: 0 }}>
            everperform.com
          </p>
        </div>
      </div>
    </div>
  );
}
