const plans = [
  {
    name: "Starter", price: "$0", period: "Free forever",
    features: ["5 active workflows", "1,000 runs/month", "20+ integrations", "Community support"],
    featured: false, cta: "Get started free",
  },
  {
    name: "Pro", price: "$49", period: "per month",
    features: ["Unlimited workflows", "100,000 runs/month", "200+ integrations", "AI-powered actions", "Priority support"],
    featured: true, cta: "Start 14-day trial",
  },
  {
    name: "Enterprise", price: "Custom", period: "Contact us",
    features: ["Everything in Pro", "Unlimited runs", "SSO & audit logs", "Dedicated support", "SLA guarantee"],
    featured: false, cta: "Talk to sales",
  },
];

export default function Pricing() {
  return (
    <section id="pricing" style={{ padding: "100px 24px", textAlign: "center" }}>

      <div style={{
        display: "inline-flex", alignItems: "center", gap: 6,
        padding: "5px 12px", borderRadius: 100,
        border: "1px solid rgba(0,212,168,0.25)",
        background: "rgba(0,212,168,0.06)",
        fontSize: 12, color: "#00D4A8", fontWeight: 500,
        letterSpacing: "0.05em", textTransform: "uppercase", marginBottom: 20,
      }}>
        Pricing
      </div>

      <h2 style={{
        fontFamily: "var(--font-syne)",
        fontSize: "clamp(32px, 4vw, 52px)",
        fontWeight: 800, letterSpacing: "-1.5px",
        lineHeight: 1.1, marginBottom: 16,
      }}>
        Simple, transparent pricing
      </h2>

      <p style={{ fontSize: 17, color: "var(--text2)", fontWeight: 300, marginBottom: 0 }}>
        Start free. Upgrade when you&apos;re ready. No hidden fees.
      </p>

      <div className="pricing-grid" style={{
        display: "grid", gridTemplateColumns: "repeat(3, 1fr)",
        gap: 20, maxWidth: 1000, margin: "60px auto 0", textAlign: "left",
      }}>
        {plans.map((plan) => (
          <div key={plan.name} style={{
            border: plan.featured ? "1px solid rgba(79,126,255,0.4)" : "1px solid var(--border)",
            borderRadius: 16, padding: 32,
            background: plan.featured ? "rgba(79,126,255,0.05)" : "var(--card)",
            position: "relative",
            transition: "all 0.2s",
          }}>
            {plan.featured && (
              <div style={{
                position: "absolute", top: -12, left: "50%",
                transform: "translateX(-50%)",
                background: "linear-gradient(135deg, #4F7EFF, #7B5EFF)",
                color: "white", fontSize: 11, fontWeight: 600,
                padding: "4px 14px", borderRadius: 100,
                whiteSpace: "nowrap", letterSpacing: "0.05em", textTransform: "uppercase",
              }}>
                Most popular
              </div>
            )}

            <p style={{ fontSize: 13, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--text3)", marginBottom: 16, fontWeight: 500 }}>
              {plan.name}
            </p>
            <p style={{
              fontFamily: "var(--font-syne)", fontSize: 48, fontWeight: 800,
              letterSpacing: "-2px", lineHeight: 1, marginBottom: 4,
              color: plan.featured ? "#8FB4FF" : "var(--text)",
            }}>
              {plan.price}
            </p>
            <p style={{ fontSize: 13, color: "var(--text3)", marginBottom: 28 }}>{plan.period}</p>

            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 12, marginBottom: 28 }}>
              {plan.features.map((f) => (
                <li key={f} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14, color: "var(--text2)" }}>
                  <span style={{
                    width: 18, height: 18, borderRadius: "50%",
                    background: "rgba(0,212,168,0.15)", color: "#00D4A8",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 10, flexShrink: 0,
                  }}>✓</span>
                  {f}
                </li>
              ))}
            </ul>

            <button style={{
              width: "100%", fontSize: 15, fontWeight: 500,
              padding: 12, borderRadius: 10, cursor: "pointer",
              transition: "all 0.2s",
              background: plan.featured ? "linear-gradient(135deg, #4F7EFF, #7B5EFF)" : "transparent",
              border: plan.featured ? "none" : "1px solid var(--border)",
              color: plan.featured ? "white" : "var(--text2)",
              boxShadow: plan.featured ? "0 0 20px rgba(79,126,255,0.3)" : "none",
            }}>
              {plan.cta}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}