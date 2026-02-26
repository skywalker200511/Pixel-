import { useState, useEffect } from "react";
import { useApp } from "../context/AppContext";
import ProductCard from "../components/ProductCard";
import { ProductImg } from "../components/ProductCard";

const HomePage = () => {
  const { setPage, setSelectedProduct, products, loading, error } = useApp();

  // Safe fallbacks to prevent crashes during loading
  const hotProducts = products.filter(p => p.tag === "hot").slice(0, 4);
  const saleProducts = products.filter(p => p.tag === "sale").slice(0, 4);
  const heroProduct = products.length > 0 ? products[0] : null; // Usually RTX 4090
  const featuredProduct = products.length > 5 ? products[5] : null; // Usually AW3423DWF or Ryzen

  const [cd, setCd] = useState({ h: 7, m: 44, s: 31 });
  const pad = n => String(n).padStart(2, "0");

  useEffect(() => {
    const t = setInterval(() => setCd(p => {
      let { h, m, s } = p; s--;
      if (s < 0) { s = 59; m--; }
      if (m < 0) { m = 59; h--; }
      if (h < 0) return { h: 23, m: 59, s: 59 };
      return { h, m, s };
    }), 1000);
    return () => clearInterval(t);
  }, []);

  if (loading) return (
    <div className="page" style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "80vh" }}>
      <div style={{ fontFamily: "Orbitron", fontSize: "1.5rem", color: "var(--cyan)", animation: "pulse 1.5s infinite" }}>Loading Storefront...</div>
    </div>
  );

  if (error) return (
    <div className="page" style={{ textAlign: "center", padding: "80px 20px", color: "var(--pink)" }}>
      <div style={{ fontSize: "3rem", marginBottom: 16 }}>⚠️</div>
      <div style={{ fontFamily: "Orbitron", fontSize: "1.5rem" }}>Failed to load storefront</div>
      <div style={{ fontSize: "1rem", marginTop: 8 }}>{error}</div>
    </div>
  );

  return (
    <div className="page">
      {/* ── HERO ── */}
      <div className="grid-bg" style={{
        minHeight: "88vh", display: "flex", alignItems: "center", position: "relative", overflow: "hidden",
        background: "radial-gradient(ellipse at 15% 50%, rgba(0,229,255,0.07) 0%, transparent 55%), radial-gradient(ellipse at 85% 50%, rgba(200,0,255,0.07) 0%, transparent 55%), var(--black)"
      }}>
        <div style={{ position: "absolute", top: "20%", right: "15%", width: 380, height: 380, borderRadius: "50%", background: "radial-gradient(rgba(0,229,255,0.04), transparent 70%)", pointerEvents: "none", animation: "float 6s ease-in-out infinite" }} />
        <div style={{ position: "absolute", bottom: "10%", left: "5%", width: 250, height: 250, borderRadius: "50%", background: "radial-gradient(rgba(200,0,255,0.05), transparent 70%)", pointerEvents: "none", animation: "float 8s ease-in-out infinite reverse" }} />

        <div style={{ maxWidth: 1440, margin: "0 auto", padding: "80px 24px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
            <div style={{ display: "flex", gap: 10 }}>
              <span className="badge tag-hot">2025 Lineup</span>
              <span className="badge tag-new">RTX 4090 in Stock</span>
            </div>
            <div>
              <div style={{ fontFamily: "Orbitron", fontWeight: 900, fontSize: "clamp(2.2rem, 4.5vw, 4rem)", lineHeight: 1, color: "#fff", marginBottom: 8 }}>BUILD YOUR</div>
              <div style={{ fontFamily: "Orbitron", fontWeight: 900, fontSize: "clamp(2.2rem, 4.5vw, 4rem)", lineHeight: 1 }}>
                <span className="neon-cyan">DREAM RIG</span>
              </div>
            </div>
            <p style={{ color: "var(--muted)", lineHeight: 1.75, fontSize: "1.05rem", maxWidth: 500 }}>
              Shop the latest RTX 4090s, Ryzen CPUs, QD-OLED monitors, and pro peripherals. Real products. Real prices.
            </p>
            <div style={{ display: "flex", gap: 14 }}>
              <button className="btn btn-solid" style={{ padding: "14px 34px", fontSize: "0.78rem" }} onClick={() => setPage("products")}>Shop Now</button>
              <button className="btn btn-cyan" style={{ padding: "14px 28px" }} onClick={() => setPage("deals")}>View Deals</button>
            </div>
            <div style={{ display: "flex", gap: 36, paddingTop: 4 }}>
              {[["24+", "Products"], ["15+", "Brands"], ["Free", "Shipping $99+"]].map(([v, l]) => (
                <div key={l}>
                  <div className="neon-cyan" style={{ fontFamily: "Orbitron", fontWeight: 900, fontSize: "1.5rem" }}>{v}</div>
                  <div style={{ color: "var(--muted)", fontSize: "0.78rem", fontFamily: "Share Tech Mono" }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Hero Visual */}
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div style={{ position: "relative", width: 360, height: 360 }}>
              <div style={{
                width: "100%", height: "100%", borderRadius: "50%",
                border: "1px solid rgba(0,229,255,0.15)",
                background: "radial-gradient(circle, rgba(0,229,255,0.03) 0%, transparent 70%)",
                display: "flex", alignItems: "center", justifyContent: "center",
                boxShadow: "0 0 80px rgba(0,229,255,0.08)",
                animation: "float 5s ease-in-out infinite"
              }}>
                {heroProduct && <ProductImg product={heroProduct} height={300} />}
              </div>
              <div style={{ position: "absolute", inset: -24, border: "1px dashed rgba(200,0,255,0.18)", borderRadius: "50%", animation: "spin 22s linear infinite" }} />
              <div style={{ position: "absolute", inset: -48, border: "1px dashed rgba(0,229,255,0.08)", borderRadius: "50%", animation: "spin 35s linear infinite reverse" }} />
            </div>
          </div>
        </div>
      </div>

      {/* ── CATEGORIES ── */}
      <div style={{ maxWidth: 1440, margin: "0 auto", padding: "64px 24px" }}>
        <div style={{ textAlign: "center", marginBottom: 44 }}>
          <div className="section-title" style={{ fontSize: "1.5rem" }}>Shop by <span className="neon-cyan">Category</span></div>
          <div style={{ color: "var(--muted)", marginTop: 8, fontFamily: "Share Tech Mono", fontSize: "0.82rem" }}>Browse our full range of components and peripherals</div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(120px, 1fr))", gap: 12 }}>
          {[["🖥️", "GPUs"], ["⚙️", "CPUs"], ["📺", "Monitors"], ["⌨️", "Keyboards"], ["🖱️", "Mice"], ["💾", "RAM"], ["💿", "Storage"], ["🔧", "Mobos"], ["🎧", "Headsets"], ["❄️", "Cooling"], ["⚡", "PSUs"]].map(([icon, name]) => (
            <div key={name} className="cat-card" onClick={() => setPage("products")}>
              <div style={{ fontSize: "2rem", marginBottom: 8 }}>{icon}</div>
              <div style={{ fontFamily: "Orbitron", fontSize: "0.65rem", fontWeight: 700, color: "var(--text)" }}>{name}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="divider" style={{ maxWidth: 1440, margin: "0 auto", width: "calc(100% - 48px)", marginLeft: 24 }} />

      {/* ── FLASH SALE ── */}
      <div style={{ background: "rgba(255,0,119,0.02)", borderTop: "1px solid rgba(255,0,119,0.08)", borderBottom: "1px solid rgba(255,0,119,0.08)", padding: "56px 0" }}>
        <div style={{ maxWidth: 1440, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 36, flexWrap: "wrap", gap: 16 }}>
            <div>
              <div className="section-title" style={{ fontSize: "1.4rem" }}>⚡ <span className="neon-pink">Flash Sale</span></div>
              <div style={{ color: "var(--muted)", fontFamily: "Share Tech Mono", fontSize: "0.78rem", marginTop: 4 }}>Discounts on real in-stock items — limited time</div>
            </div>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <span style={{ fontFamily: "Share Tech Mono", color: "var(--muted)", fontSize: "0.78rem" }}>Ends in:</span>
              {[pad(cd.h), pad(cd.m), pad(cd.s)].map((v, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 4 }}>
                  <div style={{ background: "rgba(255,0,119,0.1)", border: "1px solid rgba(255,0,119,0.3)", borderRadius: 4, padding: "6px 12px", fontFamily: "Orbitron", fontSize: "1.1rem", fontWeight: 900, color: "var(--pink)", boxShadow: "0 0 12px rgba(255,0,119,0.2)" }}>{v}</div>
                  {i < 2 && <span style={{ color: "var(--pink)", fontFamily: "Orbitron" }}>:</span>}
                </div>
              ))}
            </div>
          </div>
          {saleProducts.length > 0 ? (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 20 }}>
              {saleProducts.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          ) : (
            <div style={{ color: "var(--muted)", textAlign: "center", padding: "20px" }}>No active flash sales right now</div>
          )}
        </div>
      </div>

      {/* ── HOT PRODUCTS ── */}
      <div style={{ maxWidth: 1440, margin: "0 auto", padding: "64px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 36 }}>
          <div>
            <div className="section-title" style={{ fontSize: "1.4rem" }}>🔥 <span className="neon-cyan">Hot Products</span></div>
            <div style={{ color: "var(--muted)", fontFamily: "Share Tech Mono", fontSize: "0.78rem", marginTop: 4 }}>Most wanted this week</div>
          </div>
          <button className="btn btn-cyan" onClick={() => setPage("products")}>View All</button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 20 }}>
          {hotProducts.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>

      {/* ── FEATURED BANNER ── */}
      {featuredProduct && (
        <div style={{ maxWidth: 1440, margin: "0 auto 64px", padding: "0 24px" }}>
          <div style={{
            background: "linear-gradient(135deg, rgba(0,229,255,0.06) 0%, rgba(200,0,255,0.06) 100%)",
            border: "1px solid var(--border)", borderRadius: 8, padding: "48px",
            display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, alignItems: "center", position: "relative", overflow: "hidden"
          }}>
            <div style={{ position: "absolute", top: -40, right: -40, width: 200, height: 200, borderRadius: "50%", background: "radial-gradient(rgba(0,229,255,0.08), transparent)", pointerEvents: "none" }} />
            <div>
              <div className="badge tag-hot" style={{ marginBottom: 16, display: "inline-block" }}>Featured Pick</div>
              <div className="section-title" style={{ fontSize: "1.8rem", marginBottom: 12 }}>
                {featuredProduct.name.split(" ")[0]} <span className="neon-cyan">{featuredProduct.name.split(" ").slice(1).join(" ")}</span>
              </div>
              <p style={{ color: "var(--muted)", lineHeight: 1.7, marginBottom: 24 }}>
                {featuredProduct.description}
              </p>
              <div style={{ display: "flex", gap: 16, alignItems: "center", marginBottom: 24 }}>
                <span className="price" style={{ fontSize: "2rem" }}>${featuredProduct.price}</span>
                <span className="badge tag-new">In Stock</span>
              </div>
              <button className="btn btn-solid" style={{ padding: "13px 30px" }} onClick={() => { setSelectedProduct(featuredProduct); setPage("product"); }}>
                View Product
              </button>
            </div>
            <div style={{ display: "flex", justifyContent: "center" }}>
              <ProductImg product={featuredProduct} height={260} />
            </div>
          </div>
        </div>
      )}

      {/* ── BRANDS ── */}
      <div style={{ borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)", padding: "28px 0" }}>
        <div style={{ maxWidth: 1440, margin: "0 auto", padding: "0 24px", display: "flex", justifyContent: "space-around", flexWrap: "wrap", gap: 20 }}>
          {["NVIDIA", "AMD", "Intel", "ASUS", "Corsair", "Razer", "Logitech", "Samsung", "SteelSeries", "G.Skill"].map(b => (
            <div key={b} style={{ fontFamily: "Orbitron", fontWeight: 900, fontSize: "0.82rem", color: "var(--muted)", letterSpacing: "0.1em", opacity: 0.45, cursor: "pointer", transition: "all 0.2s" }}
              onMouseEnter={e => { e.target.style.opacity = 1; e.target.style.color = "var(--cyan)"; }}
              onMouseLeave={e => { e.target.style.opacity = 0.45; e.target.style.color = "var(--muted)"; }}>
              {b}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomePage;
