export default function CTA() {
  return (
    <section style={{ padding: "80px 24px 120px", textAlign: "center" }}>
      <div className="cta-box" style={{
        maxWidth: 700, margin: "0 auto",
        background: "var(--bg2)",
        border: "1px solid var(--border)",
        borderRadius: 24, padding: "64px 48px",
        position: "relative", overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: "-50%", left: "50%",
          transform: "translateX(-50%)",
          width: 400, height: 300,
          background: "radial-gradient(ellipse, rgba(79,126,255,0.15) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />

        <h2 style={{
          fontFamily: "var(--font-syne)",
          fontSize: "clamp(32px, 4vw, 48px)",
          fontWeight: 800, letterSpacing: "-1.5px",
          lineHeight: 1.1, marginBottom: 16,
        }}>
          Ready to automate<br />your workflow?
        </h2>
        <p style={{ fontSize: 17, color: "var(--text2)", fontWeight: 300, marginBottom: 32 }}>
          Join 4,200+ teams saving hours every week. Free to start, no credit card required.
        </p>
        <button style={{
          fontSize: 16, fontWeight: 500, color: "white",
          background: "linear-gradient(135deg, #4F7EFF, #7B5EFF)",
          border: "none", cursor: "pointer",
          padding: "14px 28px", borderRadius: 10,
          boxShadow: "0 0 30px rgba(79,126,255,0.25)",
        }}>
          Get started for free →
        </button>
      </div>
    </section>
  );
}