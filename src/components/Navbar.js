import { useState } from "react";
import { useApp } from "../context/AppContext";

const Logo = () => {
  const { setPage } = useApp();
  return (
    <div onClick={() => setPage("home")} style={{ cursor: "pointer", display: "flex", alignItems: "center" }}>
      <img
        src="/Pixel+_logo.png"
        alt="Pixel+ Logo"
        style={{ height: 42, objectFit: "contain", filter: "drop-shadow(0 0 8px rgba(0,229,255,0.5))" }}
      />
    </div>
  );
};

const TICKER_ITEMS = [
  "FREE SHIPPING OVER $99",
  "RTX 4090 IN STOCK FROM $1,899",
  "RYZEN 7 9800X3D — WORLD'S BEST GAMING CPU",
  "USE CODE PIXEL10 FOR 10% OFF",
  "SAMSUNG 990 PRO 2TB JUST $139",
];

const Navbar = () => {
  const { page, setPage, cartCount, setCartOpen, user, setUser } = useApp();
  const [search, setSearch] = useState("");

  const tickerItems = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <nav style={{
      position: "sticky", top: 0, zIndex: 3000,
      background: "rgba(5,5,15,0.96)", backdropFilter: "blur(24px)",
      borderBottom: "1px solid var(--border)",
      boxShadow: "0 4px 40px rgba(0,0,0,0.6)"
    }}>
      <div style={{ maxWidth: 1440, margin: "0 auto", padding: "0 24px", height: 66, display: "flex", alignItems: "center", gap: 28 }}>
        <Logo />

        {/* Nav Links */}
        <div style={{ display: "flex", gap: 26, flex: 1, paddingLeft: 16 }}>
          {[["home","Home"], ["products","Shop"], ["deals","Deals"]].map(([k, l]) => (
            <button key={k} className={`nav-link ${page === k ? "active" : ""}`} onClick={() => setPage(k)}>{l}</button>
          ))}
        </div>

        {/* Search */}
        <div style={{ position: "relative", maxWidth: 280, flex: 1 }}>
          <input
            className="input"
            placeholder="Search products, brands..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            onKeyDown={e => e.key === "Enter" && setPage("products")}
            style={{ paddingLeft: 36, height: 38, fontSize: "0.85rem" }}
          />
          <span style={{ position: "absolute", left: 11, top: "50%", transform: "translateY(-50%)", color: "var(--muted)" }}>⌕</span>
        </div>

        {/* Actions */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {user ? (
            <>
              <span style={{ fontFamily: "Share Tech Mono", fontSize: "0.75rem", color: "var(--cyan)" }}>{user.name}</span>
              <button className="btn btn-pink" style={{ padding: "6px 12px", fontSize: "0.62rem" }} onClick={() => setUser(null)}>Logout</button>
            </>
          ) : (
            <button className="btn btn-cyan" style={{ padding: "7px 16px" }} onClick={() => setPage("auth")}>Login</button>
          )}

          {/* Cart */}
          <button
            onClick={() => setCartOpen(true)}
            style={{
              position: "relative", background: "rgba(0,229,255,0.07)",
              border: "1px solid var(--border)", borderRadius: 4, padding: "8px 16px",
              color: "var(--text)", cursor: "pointer", display: "flex", alignItems: "center", gap: 8,
              fontFamily: "Share Tech Mono", fontSize: "0.8rem", transition: "all 0.2s"
            }}
            onMouseEnter={e => e.currentTarget.style.borderColor = "var(--cyan)"}
            onMouseLeave={e => e.currentTarget.style.borderColor = "var(--border)"}
          >
            🛒
            {cartCount > 0 && (
              <span style={{
                position: "absolute", top: -7, right: -7,
                background: "var(--pink)", color: "#fff",
                fontFamily: "Orbitron", fontSize: "0.58rem", fontWeight: 700,
                width: 18, height: 18, borderRadius: "50%",
                display: "flex", alignItems: "center", justifyContent: "center",
                boxShadow: "0 0 10px var(--pink)"
              }}>{cartCount}</span>
            )}
            Cart
          </button>
        </div>
      </div>

      {/* Ticker */}
      <div className="ticker-wrap">
        <div className="ticker-content">
          {tickerItems.map((t, i) => (
            <span key={i} className="ticker-item">◈ {t}</span>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
