import { useState } from "react";
import { CATEGORIES, BRANDS } from "../data/products";
import { useApp } from "../context/AppContext";
import ProductCard from "../components/ProductCard";

const ProductsPage = () => {
  const { products, loading, error } = useApp();

  const [category, setCategory] = useState("All");
  const [brand, setBrand] = useState("All Brands");
  const [maxPrice, setMaxPrice] = useState(2000);
  const [sortBy, setSortBy] = useState("default");
  const [search, setSearch] = useState("");

  if (loading) return (
    <div className="page" style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "60vh" }}>
      <div style={{ fontFamily: "Orbitron", fontSize: "1.5rem", color: "var(--cyan)", animation: "pulse 1.5s infinite" }}>Loading Products...</div>
    </div>
  );

  if (error) return (
    <div className="page" style={{ textAlign: "center", padding: "80px 20px", color: "var(--pink)" }}>
      <div style={{ fontSize: "3rem", marginBottom: 16 }}>⚠️</div>
      <div style={{ fontFamily: "Orbitron", fontSize: "1.5rem" }}>Failed to load products</div>
      <div style={{ fontSize: "1rem", marginTop: 8 }}>{error}</div>
    </div>
  );

  let filtered = products.filter(p => {
    if (category !== "All" && p.category !== category) return false;
    if (brand !== "All Brands" && p.brand !== brand) return false;
    if (p.price > maxPrice) return false;
    if (search && !p.name.toLowerCase().includes(search.toLowerCase()) && !p.brand.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  if (sortBy === "price-asc") filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (sortBy === "price-desc") filtered = [...filtered].sort((a, b) => b.price - a.price);
  if (sortBy === "rating") filtered = [...filtered].sort((a, b) => b.rating - a.rating);
  if (sortBy === "reviews") filtered = [...filtered].sort((a, b) => b.reviews - a.reviews);

  return (
    <div className="page" style={{ maxWidth: 1440, margin: "0 auto", padding: "44px 24px" }}>
      <div style={{ marginBottom: 36 }}>
        <div className="section-title" style={{ fontSize: "1.8rem" }}>All <span className="neon-cyan">Products</span></div>
        <div style={{ color: "var(--muted)", fontFamily: "Share Tech Mono", fontSize: "0.8rem", marginTop: 6 }}>
          {filtered.length} products · Real specs · Current prices
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "230px 1fr", gap: 28, alignItems: "start" }}>
        {/* ── SIDEBAR ── */}
        <div className="sidebar">
          <div style={{ fontFamily: "Orbitron", fontSize: "0.72rem", fontWeight: 700, color: "var(--cyan)", marginBottom: 20, letterSpacing: "0.12em" }}>FILTERS</div>

          <div style={{ marginBottom: 22 }}>
            <div style={{ fontFamily: "Share Tech Mono", fontSize: "0.68rem", color: "var(--muted)", marginBottom: 8 }}>SEARCH</div>
            <input className="input" placeholder="Name, brand..." value={search} onChange={e => setSearch(e.target.value)} style={{ fontSize: "0.85rem" }} />
          </div>

          <div style={{ marginBottom: 22 }}>
            <div style={{ fontFamily: "Share Tech Mono", fontSize: "0.68rem", color: "var(--muted)", marginBottom: 10 }}>CATEGORY</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              {CATEGORIES.map(c => (
                <button key={c} className={`chip ${category === c ? "active" : ""}`} onClick={() => setCategory(c)} style={{ textAlign: "left" }}>{c}</button>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: 22 }}>
            <div style={{ fontFamily: "Share Tech Mono", fontSize: "0.68rem", color: "var(--muted)", marginBottom: 8 }}>BRAND</div>
            <select className="input" style={{ fontSize: "0.82rem" }} value={brand} onChange={e => setBrand(e.target.value)}>
              {BRANDS.map(b => <option key={b} value={b}>{b}</option>)}
            </select>
          </div>

          <div style={{ marginBottom: 22 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
              <span style={{ fontFamily: "Share Tech Mono", fontSize: "0.68rem", color: "var(--muted)" }}>MAX PRICE</span>
              <span style={{ fontFamily: "Orbitron", fontSize: "0.72rem", color: "var(--cyan)" }}>${maxPrice.toLocaleString()}</span>
            </div>
            <input type="range" min={50} max={2000} step={50} value={maxPrice} onChange={e => setMaxPrice(Number(e.target.value))} />
          </div>

          <button className="btn btn-purple" style={{ width: "100%" }} onClick={() => { setCategory("All"); setBrand("All Brands"); setMaxPrice(2000); setSearch(""); }}>
            Reset Filters
          </button>
        </div>

        {/* ── PRODUCT GRID ── */}
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20, flexWrap: "wrap", gap: 12 }}>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {[["All", "All"], ["GPU", "GPUs"], ["CPU", "CPUs"], ["Monitor", "Monitors"], ["Mouse", "Mice"]].map(([v, l]) => (
                <button key={v} className={`chip ${category === v ? "active" : ""}`} onClick={() => setCategory(v)}>{l}</button>
              ))}
            </div>
            <select className="input" style={{ width: "auto", fontSize: "0.82rem", padding: "6px 12px" }} value={sortBy} onChange={e => setSortBy(e.target.value)}>
              <option value="default">Sort: Default</option>
              <option value="price-asc">Price: Low → High</option>
              <option value="price-desc">Price: High → Low</option>
              <option value="rating">Top Rated</option>
              <option value="reviews">Most Reviews</option>
            </select>
          </div>

          {filtered.length === 0 ? (
            <div style={{ textAlign: "center", padding: "80px 20px", color: "var(--muted)" }}>
              <div style={{ fontSize: "3rem", marginBottom: 16 }}>🔍</div>
              <div style={{ fontFamily: "Orbitron", fontSize: "1rem" }}>No products found</div>
              <div style={{ fontSize: "0.85rem", marginTop: 8 }}>Try adjusting your filters</div>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(245px, 1fr))", gap: 20 }}>
              {filtered.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;
