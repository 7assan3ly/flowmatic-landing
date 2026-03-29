export default function Hero() {
  const bars = [40, 55, 35, 70, 50, 80, 95, 75, 60, 88, 100, 72];

  return (
    <section style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      textAlign: "center",
      padding: "120px 24px 80px",
      position: "relative",
    }}>

      {/* GLOW */}
      <div style={{
        position: "absolute", top: "20%", left: "50%",
        transform: "translateX(-50%)",
        width: 600, height: 400,
        background: "radial-gradient(ellipse, rgba(79,126,255,0.12) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      {/* BADGE */}
      <div style={{
        display: "inline-flex", alignItems: "center", gap: 8,
        padding: "6px 14px", borderRadius: 100,
        border: "1px solid rgba(79,126,255,0.3)",
        background: "rgba(79,126,255,0.08)",
        fontSize: 13, color: "#8FB4FF", fontWeight: 500,
        marginBottom: 32,
      }}>
        <div style={{
          width: 6, height: 6, borderRadius: "50%",
          background: "#00D4A8",
        }} />
        Now in public beta — free to try
      </div>

      {/* HEADING */}
      <h1 style={{
        fontFamily: "var(--font-syne)",
        fontSize: "clamp(44px, 7vw, 82px)",
        fontWeight: 800,
        lineHeight: 1.05,
        letterSpacing: "-2px",
        marginBottom: 24,
        maxWidth: 800,
      }}>
        <span style={{
          background: "linear-gradient(135deg, #fff 30%, #8FB4FF 60%, #B49EFF)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}>
          Automate everything.
        </span>
        <br />
        Ship faster than ever.
      </h1>

      {/* SUBHEADING */}
      <p style={{
        fontSize: "clamp(16px, 2vw, 19px)",
        color: "var(--text2)",
        maxWidth: 520,
        marginBottom: 40,
        fontWeight: 300,
        lineHeight: 1.65,
      }}>
        Flowmatic connects your tools, automates your workflows, and gives
        your team back the time they need to build what matters.
      </p>

      {/* CTA BUTTONS */}
      <div className="hero-cta" style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap", justifyContent: "center", marginBottom: 48 }}>
        <button style={{
          fontSize: 16, fontWeight: 500, color: "white",
          background: "linear-gradient(135deg, #4F7EFF, #7B5EFF)",
          border: "none", cursor: "pointer",
          padding: "14px 28px", borderRadius: 10,
          boxShadow: "0 0 30px rgba(79,126,255,0.25)",
        }}>
          Start for free →
        </button>
        <button style={{
          fontSize: 16, fontWeight: 400, color: "var(--text2)",
          background: "transparent",
          border: "1px solid var(--border)",
          cursor: "pointer", padding: "14px 28px", borderRadius: 10,
          display: "flex", alignItems: "center", gap: 8,
        }}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.2"/>
            <path d="M6.5 5.5L10.5 8L6.5 10.5V5.5Z" fill="currentColor"/>
          </svg>
          Watch demo
        </button>
      </div>

      {/* SOCIAL PROOF */}
      <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 60 }}>
        <div style={{ display: "flex" }}>
          {[
            { initials: "JK", bg: "linear-gradient(135deg, #4F7EFF, #7B5EFF)" },
            { initials: "SR", bg: "linear-gradient(135deg, #00D4A8, #4F7EFF)" },
            { initials: "AM", bg: "linear-gradient(135deg, #FF6B9D, #7B5EFF)" },
            { initials: "TP", bg: "linear-gradient(135deg, #FFB347, #FF6B9D)" },
          ].map((av, i) => (
            <div key={i} style={{
              width: 34, height: 34, borderRadius: "50%",
              border: "2px solid var(--bg)",
              marginRight: -10,
              background: av.bg,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 12, fontWeight: 600, color: "white",
              fontFamily: "var(--font-syne)",
            }}>
              {av.initials}
            </div>
          ))}
        </div>
        <p style={{ fontSize: 13, color: "var(--text2)" }}>
          Trusted by <strong style={{ color: "var(--text)", fontWeight: 500 }}>4,200+</strong> teams worldwide
        </p>
      </div>

      {/* DASHBOARD PREVIEW */}
      <div style={{ width: "100%", maxWidth: 1000 }}>
        <div style={{
          borderRadius: 16,
          border: "1px solid var(--border)",
          background: "var(--bg2)",
          overflow: "hidden",
          boxShadow: "0 0 60px rgba(0,0,0,0.5), 0 0 100px rgba(79,126,255,0.05)",
        }}>
          {/* WINDOW BAR */}
          <div style={{
            padding: "12px 16px",
            background: "var(--bg3)",
            borderBottom: "1px solid var(--border)",
            display: "flex", alignItems: "center", gap: 8,
          }}>
            {["#FF5F57", "#FFBD2E", "#27C93F"].map((c, i) => (
              <div key={i} style={{ width: 10, height: 10, borderRadius: "50%", background: c }} />
            ))}
            <div style={{
              marginLeft: 12,
              background: "rgba(255,255,255,0.05)",
              borderRadius: 6, padding: "4px 12px",
              fontSize: 12, color: "var(--text3)",
              flex: 1, textAlign: "center", maxWidth: 280,
            }}>
              app.flowmatic.io/dashboard
            </div>
          </div>

          {/* DASHBOARD BODY */}
          <div className="dash-body" style={{ display: "grid", gridTemplateColumns: "200px 1fr", minHeight: 340 }}>

            {/* SIDEBAR */}
            <div className="dash-sidebar" style={{
              borderRight: "1px solid var(--border)",
              padding: "20px 12px",
              display: "flex", flexDirection: "column", gap: 4,
            }}>
              {["Dashboard", "Workflows", "Integrations", "Analytics", "Team", "Settings"].map((item, i) => (
                <div key={item} style={{
                  display: "flex", alignItems: "center", gap: 10,
                  padding: "8px 12px", borderRadius: 8,
                  fontSize: 13,
                  color: i === 0 ? "#8FB4FF" : "var(--text2)",
                  background: i === 0 ? "rgba(79,126,255,0.12)" : "transparent",
                }}>
                  <div style={{
                    width: 16, height: 16, borderRadius: 4,
                    background: i === 0 ? "rgba(79,126,255,0.3)" : "rgba(255,255,255,0.08)",
                    flexShrink: 0,
                  }} />
                  {item}
                </div>
              ))}
            </div>

            {/* MAIN */}
            <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 20 }}>

              {/* METRICS */}
              <div className="dash-metrics" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
                {[
                  { label: "Tasks automated", val: "12,847", change: "↑ 24% this week" },
                  { label: "Time saved", val: "284h", change: "↑ 18% this week" },
                  { label: "Active workflows", val: "47", change: "↑ 3 new today" },
                ].map((m) => (
                  <div key={m.label} style={{
                    background: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: 10, padding: "14px 16px",
                  }}>
                    <div style={{ fontSize: 11, color: "var(--text3)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6 }}>{m.label}</div>
                    <div style={{ fontFamily: "var(--font-syne)", fontSize: 24, fontWeight: 700, marginBottom: 4 }}>{m.val}</div>
                    <div style={{ fontSize: 11, color: "#00D4A8" }}>{m.change}</div>
                  </div>
                ))}
              </div>

              {/* CHART */}
              <div style={{
                background: "var(--card)",
                border: "1px solid var(--border)",
                borderRadius: 10, padding: 16,
                height: 130,
                display: "flex", alignItems: "flex-end", gap: 6, overflow: "hidden",
              }}>
                {bars.map((h, i) => (
                  <div key={i} style={{
                    flex: 1, borderRadius: "4px 4px 0 0",
                    height: `${h}%`,
                    background: [6, 10].includes(i)
                      ? "linear-gradient(to top, #4F7EFF, #7B5EFF)"
                      : "rgba(79,126,255,0.2)",
                  }} />
                ))}
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}