const Logo = () => (
  <div style={{ display: "flex", alignItems: "center" }}>
    <img
      src="/Pixel+_logo.png"
      alt="Pixel+ Logo"
      style={{ height: 38, objectFit: "contain", filter: "drop-shadow(0 0 8px rgba(0,229,255,0.5))" }}
    />
  </div>
);

const Footer = () => (
  <footer style={{ background: "var(--dark)", borderTop: "1px solid var(--border)", padding: "52px 24px 28px", marginTop: 80 }}>
    <div style={{ maxWidth: 1440, margin: "0 auto" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 44, marginBottom: 52 }}>
        <div>
          <Logo />
          <p style={{ color: "var(--muted)", marginTop: 16, lineHeight: 1.75, fontSize: "0.84rem" }}>
            Premium gaming hardware at competitive prices. Real products, real specs, real reviews.
          </p>
        </div>
        {[
          { title: "Shop",    links: ["GPUs", "CPUs", "Monitors", "Peripherals", "Storage", "All Products"] },
          { title: "Support", links: ["Track Order", "Returns & Refunds", "Warranty Claims", "Contact Us", "FAQ"] },
          { title: "Company", links: ["About Pixel+", "Careers", "Blog", "Press", "Affiliate Program"] },
        ].map(col => (
          <div key={col.title}>
            <div style={{ fontFamily: "Orbitron", fontSize: "0.68rem", fontWeight: 700, color: "var(--cyan)", marginBottom: 16, letterSpacing: "0.12em" }}>
              {col.title}
            </div>
            {col.links.map(l => (
              <div key={l} style={{ color: "var(--muted)", fontSize: "0.84rem", marginBottom: 9, cursor: "pointer", fontFamily: "Share Tech Mono", transition: "color 0.2s" }}
                onMouseEnter={e => e.target.style.color = "var(--text)"}
                onMouseLeave={e => e.target.style.color = "var(--muted)"}
              >{l}</div>
            ))}
          </div>
        ))}
      </div>

      <div className="divider" style={{ marginBottom: 24 }} />

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
        <div style={{ fontFamily: "Share Tech Mono", fontSize: "0.72rem", color: "var(--muted)" }}>
          © 2025 Pixel+. Built with MERN Stack. Product images © their respective brands.
        </div>
        <div style={{ display: "flex", gap: 18 }}>
          {["Privacy Policy", "Terms of Service", "Cookie Policy"].map(l => (
            <span key={l} style={{ fontFamily: "Share Tech Mono", fontSize: "0.72rem", color: "var(--muted)", cursor: "pointer" }}>{l}</span>
          ))}
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
