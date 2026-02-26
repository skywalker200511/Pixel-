// ─── DEALS PAGE ───────────────────────────────────────────────────────────────
import { useState } from "react";
import { useApp } from "../context/AppContext";
import { PRODUCTS } from "../data/products";
import ProductCard from "../components/ProductCard";

export const DealsPage = () => (
  <div className="page" style={{ maxWidth: 1440, margin: "0 auto", padding: "44px 24px" }}>
    <div style={{ textAlign: "center", marginBottom: 52 }}>
      <div className="section-title" style={{ fontSize: "2rem" }}>🔥 Current <span className="neon-pink">Deals</span></div>
      <div style={{ color: "var(--muted)", marginTop: 10, fontFamily: "Share Tech Mono" }}>All discounted products — real prices vs. MSRP</div>
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 20 }}>
      {PRODUCTS.filter(p => p.oldPrice).map(p => <ProductCard key={p.id} product={p} />)}
    </div>
  </div>
);

// ─── AUTH PAGE ─────────────────────────────────────────────────────────────────
export const AuthPage = () => {
  const { setUser, setPage, showToast } = useApp();
  const [mode,    setMode]    = useState("login");
  const [form,    setForm]    = useState({ name: "", email: "", password: "", confirm: "" });
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState("");

  const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const submit = () => {
    setError("");
    if (!form.email || !form.password) { setError("Please fill in all fields."); return; }
    if (mode === "register") {
      if (!form.name)                         { setError("Display name is required."); return; }
      if (form.password !== form.confirm)     { setError("Passwords do not match."); return; }
      if (form.password.length < 6)           { setError("Password must be at least 6 characters."); return; }
    }
    setLoading(true);
    // ── Replace this setTimeout with: fetch("POST /api/auth/login", { body: JSON.stringify(form) }) ──
    setTimeout(() => {
      setLoading(false);
      const user = { name: form.name || form.email.split("@")[0], email: form.email, token: "jwt-" + Date.now() };
      setUser(user);
      showToast(`✓ Welcome, ${user.name}!`);
      setPage("home");
    }, 1100);
  };

  return (
    <div className="page grid-bg" style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "64px 24px" }}>
      <div style={{ width: "100%", maxWidth: 460 }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 44 }}>
          <img src="/Pixel+_logo.png" alt="Pixel+" style={{ height: 52, objectFit: "contain", filter: "drop-shadow(0 0 12px rgba(0,229,255,0.5))", marginBottom: 12 }} />
          <div style={{ fontFamily: "Share Tech Mono", color: "var(--muted)", fontSize: "0.78rem" }}>
            {mode === "login" ? "Sign in to your account" : "Create your Pixel+ account"}
          </div>
        </div>

        {/* Toggle */}
        <div style={{ display: "flex", marginBottom: 32, background: "rgba(255,255,255,0.025)", border: "1px solid var(--border)", borderRadius: 4, overflow: "hidden" }}>
          {["login","register"].map(m => (
            <button key={m} onClick={() => { setMode(m); setError(""); }} style={{
              flex: 1, padding: "12px",
              background: mode === m ? "rgba(0,229,255,0.08)" : "transparent",
              color: mode === m ? "var(--cyan)" : "var(--muted)",
              fontFamily: "Orbitron", fontSize: "0.68rem", fontWeight: 700,
              border: "none", cursor: "pointer", letterSpacing: "0.12em", textTransform: "uppercase",
              borderBottom: mode === m ? "2px solid var(--cyan)" : "2px solid transparent",
              transition: "all 0.2s"
            }}>{m === "login" ? "Sign In" : "Register"}</button>
          ))}
        </div>

        {/* Form */}
        <div className="card" style={{ padding: 34, display: "flex", flexDirection: "column", gap: 18 }}>
          {error && <div className="alert alert-error">{error}</div>}

          {mode === "register" && (
            <div>
              <label style={{ fontFamily: "Share Tech Mono", fontSize: "0.68rem", color: "var(--muted)", display: "block", marginBottom: 6 }}>DISPLAY NAME</label>
              <input className="input" name="name" placeholder="xGamer2025" value={form.name} onChange={handle} />
            </div>
          )}
          <div>
            <label style={{ fontFamily: "Share Tech Mono", fontSize: "0.68rem", color: "var(--muted)", display: "block", marginBottom: 6 }}>EMAIL ADDRESS</label>
            <input className="input" name="email" type="email" placeholder="you@pixelplus.gg" value={form.email} onChange={handle} onKeyDown={e => e.key === "Enter" && submit()} />
          </div>
          <div>
            <label style={{ fontFamily: "Share Tech Mono", fontSize: "0.68rem", color: "var(--muted)", display: "block", marginBottom: 6 }}>PASSWORD</label>
            <input className="input" name="password" type="password" placeholder="••••••••" value={form.password} onChange={handle} onKeyDown={e => e.key === "Enter" && submit()} />
          </div>
          {mode === "register" && (
            <div>
              <label style={{ fontFamily: "Share Tech Mono", fontSize: "0.68rem", color: "var(--muted)", display: "block", marginBottom: 6 }}>CONFIRM PASSWORD</label>
              <input className="input" name="confirm" type="password" placeholder="••••••••" value={form.confirm} onChange={handle} onKeyDown={e => e.key === "Enter" && submit()} />
            </div>
          )}
          {mode === "login" && (
            <div style={{ textAlign: "right" }}>
              <span style={{ fontFamily: "Share Tech Mono", fontSize: "0.72rem", color: "var(--cyan)", cursor: "pointer" }}>Forgot password?</span>
            </div>
          )}

          <button className="btn btn-solid" style={{ padding: "14px", marginTop: 6, fontSize: "0.78rem" }} onClick={submit} disabled={loading}>
            {loading ? (
              <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                <span style={{ width: 14, height: 14, border: "2px solid #000", borderTopColor: "transparent", borderRadius: "50%", display: "inline-block", animation: "spin 0.7s linear infinite" }} />
                {mode === "login" ? "Signing in..." : "Creating account..."}
              </span>
            ) : (mode === "login" ? "Sign In" : "Create Account")}
          </button>

          <div style={{ textAlign: "center", color: "var(--muted)", fontSize: "0.8rem", fontFamily: "Share Tech Mono" }}>
            {mode === "login" ? "No account? " : "Have an account? "}
            <span onClick={() => { setMode(mode === "login" ? "register" : "login"); setError(""); }} style={{ color: "var(--cyan)", cursor: "pointer" }}>
              {mode === "login" ? "Register" : "Sign in"}
            </span>
          </div>
        </div>

        {/* API hint */}
        <div style={{ marginTop: 20, padding: 14, background: "rgba(200,0,255,0.04)", border: "1px solid rgba(200,0,255,0.2)", borderRadius: 4 }}>
          <div style={{ fontFamily: "Share Tech Mono", fontSize: "0.68rem", color: "var(--purple)" }}>
            🔌 BACKEND READY · Replace the <code style={{ color: "var(--cyan)" }}>setTimeout</code> mock with <code style={{ color: "var(--cyan)" }}>POST /api/auth/login</code> once your Express + MongoDB server is running.
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── CHECKOUT PAGE ─────────────────────────────────────────────────────────────
export const CheckoutPage = () => {
  const { cart, cartTotal, dispatch, setPage, showToast } = useApp();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name: "", email: "", address: "", city: "", zip: "", card: "", expiry: "", cvv: "" });
  const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const placeOrder = () => {
    dispatch({ type: "CLEAR" });
    showToast("✓ Order confirmed! Check your email.");
    setPage("home");
  };

  if (cart.length === 0) return (
    <div className="page" style={{ maxWidth: 600, margin: "0 auto", padding: "80px 24px", textAlign: "center" }}>
      <div style={{ fontSize: "3rem", marginBottom: 16 }}>🛒</div>
      <div className="section-title" style={{ fontSize: "1.2rem" }}>Your cart is empty</div>
      <button className="btn btn-cyan" style={{ marginTop: 20 }} onClick={() => setPage("products")}>Shop Now</button>
    </div>
  );

  return (
    <div className="page" style={{ maxWidth: 1000, margin: "0 auto", padding: "44px 24px" }}>
      <div className="section-title" style={{ fontSize: "1.6rem", marginBottom: 44 }}>Checkout <span className="neon-cyan">→</span></div>

      {/* Steps */}
      <div style={{ display: "flex", alignItems: "center", marginBottom: 52 }}>
        {[{n:1,l:"Shipping"},{n:2,l:"Payment"},{n:3,l:"Review"}].map((s, i) => (
          <div key={s.n} style={{ display: "flex", alignItems: "center", flex: i < 2 ? 1 : 0 }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
              <div className={`step-dot ${step > s.n ? "done" : step === s.n ? "current" : "pending"}`}>{step > s.n ? "✓" : s.n}</div>
              <span style={{ fontFamily: "Share Tech Mono", fontSize: "0.63rem", color: step >= s.n ? "var(--cyan)" : "var(--muted)" }}>{s.l}</span>
            </div>
            {i < 2 && <div style={{ flex: 1, height: 1, background: step > s.n ? "var(--cyan)" : "var(--border)", margin: "0 8px", marginBottom: 20 }} />}
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 32, alignItems: "start" }}>
        {/* Step panels */}
        <div>
          {step === 1 && (
            <div className="card" style={{ padding: 34, display: "flex", flexDirection: "column", gap: 18 }}>
              <div style={{ fontFamily: "Orbitron", fontSize: "0.82rem", fontWeight: 700, color: "var(--cyan)", marginBottom: 6 }}>SHIPPING INFORMATION</div>
              {[["name","Full Name","Jane Doe"],["email","Email","jane@example.com"],["address","Street Address","123 Main St"],["city","City","New York"],["zip","ZIP Code","10001"]].map(([n,l,ph]) => (
                <div key={n}>
                  <label style={{ fontFamily: "Share Tech Mono", fontSize: "0.68rem", color: "var(--muted)", display: "block", marginBottom: 6 }}>{l.toUpperCase()}</label>
                  <input className="input" name={n} placeholder={ph} value={form[n]} onChange={handle} />
                </div>
              ))}
              <button className="btn btn-solid" style={{ padding: "14px", marginTop: 6 }} onClick={() => setStep(2)}>Continue to Payment</button>
            </div>
          )}

          {step === 2 && (
            <div className="card" style={{ padding: 34, display: "flex", flexDirection: "column", gap: 18 }}>
              <div style={{ fontFamily: "Orbitron", fontSize: "0.82rem", fontWeight: 700, color: "var(--cyan)", marginBottom: 6 }}>PAYMENT DETAILS</div>
              <div style={{ padding: 20, background: "linear-gradient(135deg, rgba(0,229,255,0.06), rgba(200,0,255,0.06))", border: "1px solid var(--border)", borderRadius: 6, fontFamily: "Share Tech Mono" }}>
                <div style={{ color: "var(--muted)", fontSize: "0.65rem", marginBottom: 10 }}>CARD NUMBER</div>
                <div style={{ fontSize: "1.05rem", letterSpacing: "0.12em" }}>{form.card || "•••• •••• •••• ••••"}</div>
              </div>
              {[["card","Card Number","4242 4242 4242 4242"],["expiry","Expiry (MM/YY)","12/27"],["cvv","CVV","•••"]].map(([n,l,ph]) => (
                <div key={n}>
                  <label style={{ fontFamily: "Share Tech Mono", fontSize: "0.68rem", color: "var(--muted)", display: "block", marginBottom: 6 }}>{l.toUpperCase()}</label>
                  <input className="input" name={n} placeholder={ph} value={form[n]} onChange={handle} />
                </div>
              ))}
              <div style={{ display: "flex", gap: 12, marginTop: 6 }}>
                <button className="btn btn-purple" style={{ flex: 1, padding: "13px" }} onClick={() => setStep(1)}>← Back</button>
                <button className="btn btn-solid"  style={{ flex: 2, padding: "13px" }} onClick={() => setStep(3)}>Review Order</button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="card" style={{ padding: 34 }}>
              <div style={{ fontFamily: "Orbitron", fontSize: "0.82rem", fontWeight: 700, color: "var(--cyan)", marginBottom: 20 }}>ORDER REVIEW</div>
              {cart.map(item => (
                <div key={item.id} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid var(--border)" }}>
                  <span style={{ fontFamily: "Share Tech Mono", fontSize: "0.78rem" }}>{item.name.substring(0, 36)}... ×{item.qty}</span>
                  <span className="price">${(item.price * item.qty).toLocaleString()}</span>
                </div>
              ))}
              <div style={{ display: "flex", justifyContent: "space-between", padding: "16px 0 0" }}>
                <span style={{ fontFamily: "Orbitron", fontSize: "0.88rem", fontWeight: 700 }}>TOTAL</span>
                <span className="price" style={{ fontSize: "1.4rem" }}>${Math.round(cartTotal * 1.08).toLocaleString()}</span>
              </div>
              <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
                <button className="btn btn-purple" style={{ flex: 1, padding: "13px" }} onClick={() => setStep(2)}>← Back</button>
                <button className="btn btn-solid"  style={{ flex: 2, padding: "13px" }} onClick={placeOrder}>Place Order</button>
              </div>
            </div>
          )}
        </div>

        {/* Order summary */}
        <div className="card" style={{ padding: 24 }}>
          <div style={{ fontFamily: "Orbitron", fontSize: "0.72rem", fontWeight: 700, color: "var(--cyan)", marginBottom: 16 }}>ORDER SUMMARY</div>
          {cart.slice(0, 6).map(item => (
            <div key={item.id} style={{ display: "flex", justifyContent: "space-between", padding: "7px 0" }}>
              <span style={{ fontFamily: "Share Tech Mono", fontSize: "0.72rem", color: "var(--muted)", maxWidth: 180 }}>{item.name.substring(0, 26)}... ×{item.qty}</span>
              <span className="price" style={{ fontSize: "0.88rem" }}>${(item.price * item.qty).toLocaleString()}</span>
            </div>
          ))}
          <div className="divider" style={{ margin: "14px 0" }} />
          {[["Subtotal", `$${cartTotal.toLocaleString()}`], ["Shipping","FREE"], [`Tax (8%)`,`$${Math.round(cartTotal * 0.08).toLocaleString()}`]].map(([l, v]) => (
            <div key={l} style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
              <span style={{ fontFamily: "Share Tech Mono", color: "var(--muted)", fontSize: "0.78rem" }}>{l}</span>
              <span style={{ fontFamily: "Share Tech Mono", fontSize: "0.78rem", color: l === "Shipping" ? "var(--green)" : "var(--text)" }}>{v}</span>
            </div>
          ))}
          <div className="divider" style={{ margin: "12px 0" }} />
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={{ fontFamily: "Orbitron", fontSize: "0.82rem", fontWeight: 700 }}>TOTAL</span>
            <span className="price" style={{ fontSize: "1.15rem" }}>${Math.round(cartTotal * 1.08).toLocaleString()}</span>
          </div>
          <div style={{ marginTop: 14 }}>
            <input className="input" placeholder="Promo code (PIXEL10)" style={{ fontSize: "0.8rem" }} />
          </div>
        </div>
      </div>
    </div>
  );
};
