import { useApp } from "../context/AppContext";

const CartDrawer = () => {
  const { cart, dispatch, cartOpen, setCartOpen, cartTotal, setPage } = useApp();

  if (!cartOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.75)", zIndex: 3999 }}
        onClick={() => setCartOpen(false)}
      />

      {/* Drawer */}
      <div className="cart-drawer">
        {/* Header */}
        <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontFamily: "Orbitron", fontWeight: 700, fontSize: "0.88rem" }}>
            🛒 CART <span className="neon-cyan">({cart.length} items)</span>
          </div>
          <button onClick={() => setCartOpen(false)} style={{ background: "none", border: "none", color: "var(--muted)", fontSize: "1.4rem", cursor: "pointer" }}>✕</button>
        </div>

        {/* Items */}
        <div style={{ flex: 1, overflowY: "auto", padding: "16px 24px" }}>
          {cart.length === 0 ? (
            <div style={{ textAlign: "center", padding: "64px 20px", color: "var(--muted)" }}>
              <div style={{ fontSize: "3rem", marginBottom: 16 }}>🛒</div>
              <div style={{ fontFamily: "Orbitron", fontSize: "0.9rem" }}>Cart is empty</div>
              <button className="btn btn-cyan" style={{ marginTop: 20 }} onClick={() => { setCartOpen(false); setPage("products"); }}>
                Shop Now
              </button>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} style={{ display: "flex", gap: 14, padding: "14px 0", borderBottom: "1px solid var(--border)" }}>
                {/* Thumbnail */}
                <div style={{ width: 64, height: 64, background: "rgba(0,229,255,0.03)", border: "1px solid var(--border)", borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, overflow: "hidden" }}>
                  {item.img
                    ? <img src={item.img} alt="" style={{ width: "100%", height: "100%", objectFit: "contain", padding: 6 }} onError={e => { e.target.style.display = "none"; }} />
                    : <span style={{ fontSize: "1.8rem" }}>{item.fallback}</span>
                  }
                </div>

                {/* Details */}
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: "Orbitron", fontSize: "0.68rem", fontWeight: 700, lineHeight: 1.3, marginBottom: 8 }}>{item.name}</div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                      <button className="qty-btn" style={{ width: 22, height: 22 }} onClick={() => dispatch({ type: "UPDATE_QTY", id: item.id, qty: item.qty - 1 })}>−</button>
                      <span style={{ fontFamily: "Orbitron", fontSize: "0.8rem", minWidth: 20, textAlign: "center" }}>{item.qty}</span>
                      <button className="qty-btn" style={{ width: 22, height: 22 }} onClick={() => dispatch({ type: "UPDATE_QTY", id: item.id, qty: item.qty + 1 })}>+</button>
                    </div>
                    <span className="price" style={{ fontSize: "1rem" }}>${(item.price * item.qty).toLocaleString()}</span>
                    <button onClick={() => dispatch({ type: "REMOVE", id: item.id })} style={{ background: "none", border: "none", color: "var(--muted)", cursor: "pointer" }}>🗑</button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div style={{ padding: "20px 24px", borderTop: "1px solid var(--border)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <span style={{ fontFamily: "Share Tech Mono", color: "var(--muted)" }}>Subtotal</span>
              <span className="price" style={{ fontSize: "1.2rem" }}>${cartTotal.toLocaleString()}</span>
            </div>
            <div style={{ fontFamily: "Share Tech Mono", fontSize: "0.7rem", color: "var(--green)", marginBottom: 16 }}>
              ✓ Free shipping on this order
            </div>
            <button className="btn btn-solid" style={{ width: "100%", padding: "14px" }} onClick={() => { setCartOpen(false); setPage("checkout"); }}>
              Proceed to Checkout
            </button>
            <button className="btn btn-purple" style={{ width: "100%", padding: "12px", marginTop: 8 }} onClick={() => dispatch({ type: "CLEAR" })}>
              Clear Cart
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default CartDrawer;
