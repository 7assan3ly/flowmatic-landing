const links = ["Privacy", "Terms", "Status", "Twitter"];

export default function Footer() {
  return (
    <footer className="footer-wrapper" style={{
      borderTop: "1px solid var(--border)",
      padding: "40px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
    }}>
      <p style={{ fontSize: 13, color: "var(--text3)" }}>
        © 2025 Flowmatic. All rights reserved.
      </p>
      <div style={{ display: "flex", gap: 24 }}>
        {links.map((link) => (
          <a key={link} href="#" style={{
            fontSize: 13, color: "var(--text3)",
            textDecoration: "none", transition: "color 0.2s",
          }}>
            {link}
          </a>
        ))}
      </div>
    </footer>
  );
}