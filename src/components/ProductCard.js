import { useState } from "react";
import { useApp } from "../context/AppContext";

export const Stars = ({ rating }) => {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  return (
    <span className="stars">
      {"★".repeat(full)}{half ? "½" : ""}{"☆".repeat(5 - full - (half ? 1 : 0))}
    </span>
  );
};

export const ProductImg = ({ product, height = 180 }) => {
  const [err, setErr] = useState(false);
  return (
    <div className="product-img-wrap" style={{ height }}>
      {err || !product.img ? (
        <span style={{ fontSize: height * 0.44 + "px", animation: "float 4s ease-in-out infinite" }}>
          {product.fallback}
        </span>
      ) : (
        <img
          src={product.img}
          alt={product.name}
          style={{ width: "100%", height: "100%", objectFit: "contain", padding: 12, transition: "transform 0.4s" }}
          onError={() => setErr(true)}
          onMouseEnter={e => e.target.style.transform = "scale(1.06)"}
          onMouseLeave={e => e.target.style.transform = "scale(1)"}
        />
      )}
    </div>
  );
};

const ProductCard = ({ product }) => {
  const { addToCart, setPage, setSelectedProduct, wishlist, toggleWishlist } = useApp();
  const isWished = wishlist.includes(product.id);
  const savings = product.oldPrice ? product.oldPrice - product.price : 0;

  return (
    <div className="card" style={{ display: "flex", flexDirection: "column", overflow: "hidden", position: "relative" }}>
      {/* Tag */}
      {product.tag && (
        <div style={{ position: "absolute", top: 10, left: 10, zIndex: 2 }}>
          <span className={`badge tag-${product.tag}`}>{product.tag}</span>
        </div>
      )}

      {/* Savings badge */}
      {savings > 0 && (
        <div style={{ position: "absolute", top: product.tag ? 34 : 10, left: 10, zIndex: 2 }}>
          <span className="badge tag-sale">-${savings}</span>
        </div>
      )}

      {/* Wishlist */}
      <button onClick={() => toggleWishlist(product.id)} style={{
        position: "absolute", top: 10, right: 10, zIndex: 2,
        background: isWished ? "rgba(255,0,119,0.2)" : "rgba(0,0,0,0.5)",
        border: `1px solid ${isWished ? "var(--pink)" : "var(--border)"}`,
        borderRadius: 4, padding: "4px 8px", cursor: "pointer",
        fontSize: "0.85rem", transition: "all 0.2s",
        color: isWished ? "var(--pink)" : "var(--muted)"
      }}>♥</button>

      {/* Image */}
      <div style={{ cursor: "pointer" }} onClick={() => { setSelectedProduct(product); setPage("product"); }}>
        <ProductImg product={product} height={175} />
      </div>

      {/* Info */}
      <div style={{ padding: "16px", display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: "Share Tech Mono", fontSize: "0.68rem", color: "var(--muted)" }}>{product.brand}</span>
          <span style={{ fontFamily: "Share Tech Mono", fontSize: "0.62rem", color: "var(--muted)", background: "rgba(255,255,255,0.03)", padding: "1px 6px", borderRadius: 2 }}>{product.category}</span>
        </div>

        <div
          style={{ fontFamily: "Orbitron", fontSize: "0.8rem", fontWeight: 700, lineHeight: 1.3, cursor: "pointer", color: "var(--text)", minHeight: 40 }}
          onClick={() => { setSelectedProduct(product); setPage("product"); }}
        >{product.name}</div>

        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Stars rating={product.rating} />
          <span style={{ fontFamily: "Share Tech Mono", fontSize: "0.67rem", color: "var(--muted)" }}>({product.reviews.toLocaleString()})</span>
        </div>

        {/* Stock */}
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
            <span style={{ fontFamily: "Share Tech Mono", fontSize: "0.62rem", color: product.stock <= 8 ? "var(--pink)" : "var(--green)" }}>
              {product.stock <= 8 ? `⚠ Only ${product.stock} left` : "✓ In Stock"}
            </span>
            <span style={{ fontFamily: "Share Tech Mono", fontSize: "0.62rem", color: "var(--muted)" }}>{product.retailer}</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${Math.min((product.stock / 60) * 100, 100)}%` }} />
          </div>
        </div>

        {/* Price + CTA */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "auto", paddingTop: 6 }}>
          <div>
            <span className="price" style={{ fontSize: "1.2rem" }}>${product.price.toLocaleString()}</span>
            {product.oldPrice && (
              <span className="price-old" style={{ marginLeft: 8, fontSize: "0.82rem" }}>${product.oldPrice.toLocaleString()}</span>
            )}
          </div>
          <button className="btn btn-cyan" style={{ padding: "7px 14px", fontSize: "0.63rem" }} onClick={() => addToCart(product)}>
            + Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
