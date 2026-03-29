'use client';

const features = [
  { icon: "⚡", color: "rgba(79,126,255,0.12)", title: "Visual workflow builder", desc: "Drag and drop to build any automation. No code needed, but full code support when you want it." },
  { icon: "🔌", color: "rgba(123,94,255,0.12)", title: "200+ integrations", desc: "Connect Slack, Notion, GitHub, Linear, and 200 more tools your team already uses every day." },
  { icon: "🤖", color: "rgba(0,212,168,0.12)", title: "AI-powered actions", desc: "Let AI handle the complex decisions inside your workflows. Classify, summarize, and route automatically." },
  { icon: "📊", color: "rgba(255,107,157,0.12)", title: "Real-time analytics", desc: "See exactly how your automations are performing. Spot bottlenecks and optimize in seconds." },
  { icon: "🔒", color: "rgba(255,179,71,0.12)", title: "Enterprise security", desc: "SOC 2 Type II certified. SSO, audit logs, and role-based access control for your whole team." },
  { icon: "👥", color: "rgba(39,201,63,0.12)", title: "Built for teams", desc: "Share workflows, collaborate in real time, and keep everyone on the same page with team workspaces." },
];

export default function Features() {
  return (
    <section id="features" style={{ padding: "100px 24px", maxWidth: 1100, margin: "0 auto" }}>

      <div style={{
        display: "inline-flex", alignItems: "center", gap: 6,
        padding: "5px 12px", borderRadius: 100,
        border: "1px solid rgba(0,212,168,0.25)",
        background: "rgba(0,212,168,0.06)",
        fontSize: 12, color: "#00D4A8", fontWeight: 500,
        letterSpacing: "0.05em", textTransform: "uppercase", marginBottom: 20,
      }}>
        Features
      </div>

      <h2 style={{
        fontFamily: "var(--font-syne)",
        fontSize: "clamp(32px, 4vw, 52px)",
        fontWeight: 800, letterSpacing: "-1.5px",
        lineHeight: 1.1, marginBottom: 16, maxWidth: 600,
      }}>
        Everything you need to move fast
      </h2>

      <p style={{
        fontSize: 17, color: "var(--text2)",
        maxWidth: 480, fontWeight: 300,
        lineHeight: 1.65, marginBottom: 60,
      }}>
        From simple automations to complex multi-step workflows — Flowmatic has you covered.
      </p>

      <div className="features-grid" style={{
        display: "grid", gridTemplateColumns: "repeat(3, 1fr)",
        gap: 1, background: "var(--border)",
        border: "1px solid var(--border)", borderRadius: 16, overflow: "hidden",
      }}>
        {features.map((f) => (
          <div key={f.title} style={{
            background: "var(--bg)", padding: 32,
            transition: "background 0.2s",
          }}
            onMouseEnter={e => (e.currentTarget.style.background = "var(--bg2)")}
            onMouseLeave={e => (e.currentTarget.style.background = "var(--bg)")}
          >
            <div style={{
              width: 44, height: 44, borderRadius: 10,
              background: f.color, display: "flex",
              alignItems: "center", justifyContent: "center",
              fontSize: 20, marginBottom: 20,
            }}>
              {f.icon}
            </div>
            <h3 style={{
              fontFamily: "var(--font-syne)", fontSize: 17,
              fontWeight: 700, marginBottom: 10, letterSpacing: "-0.3px",
            }}>
              {f.title}
            </h3>
            <p style={{ fontSize: 14, color: "var(--text2)", lineHeight: 1.65, fontWeight: 300 }}>
              {f.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}