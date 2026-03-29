"use client";

export default function Navbar() {
  return (
    <nav
      className="nav-wrapper" 
      style={{
        position: "fixed",
        top: 0, left: 0, right: 0,
        zIndex: 100,
        padding: "0 40px",
        height: "68px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        borderBottom: "1px solid var(--border)",
        background: "rgba(8,11,18,0.85)",
        backdropFilter: "blur(20px)",
      }}>

      {/* LOGO */}
      <a href="#" style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none" }}>
        <div style={{
          width: 32, height: 32,
          background: "linear-gradient(135deg, #4F7EFF, #7B5EFF)",
          borderRadius: 8,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M3 9L7 13L15 5" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <span style={{
          fontFamily: "var(--font-syne)",
          fontWeight: 800,
          fontSize: 22,
          letterSpacing: "-0.5px",
          color: "var(--text)",
        }}>
          Flowmatic
        </span>
      </a>

      {/* LINKS */}
      <ul className="nav-links" style={{ display: "flex", alignItems: "center", gap: 32, listStyle: "none" }}>
        {["Features", "Pricing", "Docs", "Blog"].map((link) => (
          <li key={link}>
            <a href={`#${link.toLowerCase()}`} style={{
              fontSize: 14,
              color: "var(--text2)",
              textDecoration: "none",
              fontWeight: 400,
              transition: "color 0.2s",
            }}>
              {link}
            </a>
          </li>
        ))}
      </ul>

      {/* ACTIONS */}
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <button style={{
          fontSize: 14, fontWeight: 500,
          color: "var(--text2)",
          background: "transparent",
          border: "none", cursor: "pointer",
          padding: "8px 16px", borderRadius: 8,
        }}>
          Sign in
        </button>
        <button style={{
          fontSize: 14, fontWeight: 500,
          color: "white",
          background: "linear-gradient(135deg, #4F7EFF, #7B5EFF)",
          border: "none", cursor: "pointer",
          padding: "9px 20px", borderRadius: 8,
        }}>
          Get started free
        </button>
      </div>

    </nav>
  );
}