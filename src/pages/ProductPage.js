import { useState } from "react";
import { useApp } from "../context/AppContext";
import { PRODUCTS } from "../data/products";
import ProductCard, { ProductImg, Stars } from "../components/ProductCard";

const ProductPage = () => {
  const { selectedProduct: p, addToCart, setPage, wishlist, toggleWishlist } = useApp();
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState("specs");

  if (!p) { setPage("products"); return null; }

  const isWished = wishlist.includes(p.id);
  const related  = PRODUCTS.filter(r => r.category === p.category && r.id !== p.id).slice(0, 4);

  return (
    <div className="page" style={{ maxWidth: 1440, margin: "0 auto", padding: "40px 24px" }}>
      {/* Breadcrumb */}
      <div style={{ display: "flex", gap: 8, marginBottom: 32, fontFamily: "Share Tech Mono", fontSize: "0.72rem", color: "var(--muted)" }}>
        <span style={{ cursor: "pointer", color: "var(--cyan)" }} onClick={() => setPage("home")}>Home</span>
        <span>/</span>
        <span style={{ cursor: "pointer" }} onClick={() => setPage("products")}>Products</span>
        <span>/</span>
        <span>{p.category}</span>
        <span>/</span>
        <span style={{ color: "var(--text)" }}>{p.name}</span>
      </div>

      {/* Main grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 52, marginBottom: 60, alignItems: "start" }}>
        {/* Image */}
        <div style={{ borderRadius: 8, overflow: "hidden", border: "1px solid var(--border)", animation: "borderPulse 3s ease-in-out infinite" }}>
          <ProductImg product={p} height={440} />
        </div>

        {/* Details */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {p.tag && <span className={`badge tag-${p.tag}`} style={{ width: "fit-content" }}>{p.tag}</span>}

          <div>
            <div style={{ fontFamily: "Share Tech Mono", fontSize: "0.75rem", color: "var(--muted)", marginBottom: 8 }}>
              {p.brand} · {p.category}
              <span style={{ marginLeft: 12, padding: "2px 8px", background: "rgba(0,229,255,0.05)", border: "1px solid var(--border)", borderRadius: 2, fontSize: "0.65rem" }}>via {p.retailer}</span>
            </div>
            <div className="section-title" style={{ fontSize: "clamp(1.1rem, 2.5vw, 1.65rem)", color: "#fff", lineHeight: 1.25 }}>{p.name}</div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <Stars rating={p.rating} />
            <span style={{ fontFamily: "Share Tech Mono", color: "var(--muted)", fontSize: "0.78rem" }}>{p.rating} · {p.reviews.toLocaleString()} reviews</span>
          </div>

          <p style={{ color: "var(--muted)", lineHeight: 1.75, fontSize: "0.95rem" }}>{p.description}</p>

          <div style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
            <span className="price" style={{ fontSize: "2.2rem" }}>${p.price.toLocaleString()}</span>
            {p.oldPrice && <>
              <span className="price-old" style={{ fontSize: "1.1rem" }}>${p.oldPrice.toLocaleString()}</span>
              <span className="badge tag-sale">Save ${(p.oldPrice - p.price).toLocaleString()}</span>
            </>}
          </div>

          <div>
            <span style={{ fontFamily: "Share Tech Mono", fontSize: "0.78rem", color: p.stock <= 8 ? "var(--pink)" : "var(--green)" }}>
              {p.stock <= 8 ? `⚠ Only ${p.stock} in stock — order soon` : `✓ In Stock · ${p.stock} units available`}
            </span>
          </div>

          {/* Qty + Add to Cart */}
          <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, background: "rgba(255,255,255,0.02)", border: "1px solid var(--border)", borderRadius: 4, padding: "4px 10px" }}>
              <button className="qty-btn" onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
              <span style={{ fontFamily: "Orbitron", fontSize: "0.9rem", minWidth: 26, textAlign: "center" }}>{qty}</span>
              <button className="qty-btn" onClick={() => setQty(q => q + 1)}>+</button>
            </div>
            <button className="btn btn-solid" style={{ flex: 1, padding: "13px" }} onClick={() => { for (let i = 0; i < qty; i++) addToCart(p); }}>
              Add to Cart
            </button>
            <button onClick={() => toggleWishlist(p.id)} style={{
              background: isWished ? "rgba(255,0,119,0.18)" : "rgba(255,255,255,0.025)",
              border: `1px solid ${isWished ? "var(--pink)" : "var(--border)"}`,
              borderRadius: 4, padding: "13px 16px", cursor: "pointer",
              fontSize: "1.1rem", color: isWished ? "var(--pink)" : "var(--muted)", transition: "all 0.2s"
            }}>♥</button>
          </div>

          {/* Trust badges */}
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap", padding: "14px 16px", background: "rgba(255,255,255,0.015)", border: "1px solid var(--border)", borderRadius: 4 }}>
            {["🚚 Free Shipping","🔄 30-Day Returns","🛡️ Warranty Included","💳 Secure Checkout"].map(t => (
              <span key={t} style={{ fontFamily: "Share Tech Mono", fontSize: "0.68rem", color: "var(--muted)" }}>{t}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", borderBottom: "1px solid var(--border)", marginBottom: 20 }}>
        {["specs","reviews"].map(t => (
          <button key={t} onClick={() => setTab(t)} style={{
            fontFamily: "Orbitron", fontSize: "0.68rem", fontWeight: 700,
            padding: "10px 24px", cursor: "pointer", background: "none", border: "none",
            color: tab === t ? "var(--cyan)" : "var(--muted)",
            borderBottom: tab === t ? "2px solid var(--cyan)" : "2px solid transparent",
            textTransform: "uppercase", letterSpacing: "0.12em", transition: "all 0.2s"
          }}>{t}</button>
        ))}
      </div>

      {tab === "specs" ? (
        <div className="card" style={{ padding: 28, marginBottom: 60 }}>
          {Object.entries(p.specs).map(([k, v]) => (
            <div key={k} className="spec-row">
              <span className="spec-key">{k.replace(/_/g, " ")}</span>
              <span className="spec-val">{v}</span>
            </div>
          ))}
        </div>
      ) : (
        <div className="card" style={{ padding: 28, marginBottom: 60 }}>
          {[
            { user: "xX_ProGamer_Xx", rating: 5, date: "Jan 2026", text: "Absolutely destroys everything at 4K. Best purchase I've made in years." },
            { user: "TechNerd2025",   rating: 5, date: "Dec 2025", text: "Paired this with my Ryzen 9 7950X — insane productivity and gaming performance." },
            { user: "SilentBuild_Fan",rating: 4, date: "Nov 2025", text: "Runs hot under full load but the included cooler handles it perfectly." }
          ].map((r, i) => (
            <div key={i} style={{ padding: "16px 0", borderBottom: i < 2 ? "1px solid var(--border)" : "none" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <span style={{ fontFamily: "Share Tech Mono", fontSize: "0.78rem", color: "var(--cyan)" }}>{r.user}</span>
                <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                  <Stars rating={r.rating} />
                  <span style={{ fontFamily: "Share Tech Mono", fontSize: "0.65rem", color: "var(--muted)" }}>{r.date}</span>
                </div>
              </div>
              <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>{r.text}</p>
            </div>
          ))}
        </div>
      )}

      {/* Related */}
      {related.length > 0 && (
        <div>
          <div className="section-title" style={{ fontSize: "1.2rem", marginBottom: 28 }}>Related <span className="neon-cyan">Products</span></div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(245px, 1fr))", gap: 20 }}>
            {related.map(r => <ProductCard key={r.id} product={r} />)}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductPage;
