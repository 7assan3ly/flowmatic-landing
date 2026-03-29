const logos = ["Notion", "Linear", "Vercel", "Stripe", "Figma", "Loom"];

export default function Logos() {
  return (
    <div style={{ padding: "40px 24px 80px", textAlign: "center" }}>
      <p style={{
        fontSize: 13, color: "var(--text3)",
        textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 28,
      }}>
        Trusted by teams at
      </p>
      <div style={{
        display: "flex", alignItems: "center",
        justifyContent: "center", gap: 40,
        flexWrap: "wrap", opacity: 0.35,
      }}>
        {logos.map((logo) => (
          <span key={logo} style={{
            fontFamily: "var(--font-syne)",
            fontWeight: 700, fontSize: 17,
            letterSpacing: "-0.5px", color: "var(--text)",
          }}>
            {logo}
          </span>
        ))}
      </div>
    </div>
  );
}