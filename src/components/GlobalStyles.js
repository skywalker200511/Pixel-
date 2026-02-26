const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;600;700;900&family=Rajdhani:wght@300;400;500;600;700&family=Share+Tech+Mono&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --black: #05050f;
      --dark: #08081a;
      --card: #0c0c1e;
      --card2: #10102a;
      --cyan: #00e5ff;
      --purple: #c800ff;
      --pink: #ff0077;
      --green: #00ffaa;
      --yellow: #ffd600;
      --text: #dde0ff;
      --muted: #5a5a90;
      --border: rgba(0,229,255,0.12);
    }

    html { scroll-behavior: smooth; }
    body {
      font-family: 'Rajdhani', sans-serif;
      background: var(--black);
      color: var(--text);
      min-height: 100vh;
      overflow-x: hidden;
    }

    ::-webkit-scrollbar { width: 5px; }
    ::-webkit-scrollbar-track { background: var(--dark); }
    ::-webkit-scrollbar-thumb { background: linear-gradient(var(--cyan), var(--purple)); border-radius: 3px; }

    body::before {
      content: '';
      position: fixed; inset: 0;
      background: repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,229,255,0.012) 2px, rgba(0,229,255,0.012) 4px);
      pointer-events: none; z-index: 9999;
    }

    .neon-cyan   { color: var(--cyan);   text-shadow: 0 0 8px var(--cyan),  0 0 25px rgba(0,229,255,0.5); }
    .neon-purple { color: var(--purple); text-shadow: 0 0 8px var(--purple), 0 0 25px rgba(200,0,255,0.4); }
    .neon-pink   { color: var(--pink);   text-shadow: 0 0 8px var(--pink),  0 0 25px rgba(255,0,119,0.4); }
    .neon-green  { color: var(--green);  text-shadow: 0 0 8px var(--green); }

    .btn {
      font-family: 'Orbitron', monospace; font-size: 0.72rem; font-weight: 700;
      letter-spacing: 0.1em; text-transform: uppercase; cursor: pointer;
      border: none; outline: none; transition: all 0.2s ease;
      padding: 10px 22px; border-radius: 3px;
    }
    .btn-cyan {
      background: rgba(0,229,255,0.08); color: var(--cyan);
      border: 1px solid rgba(0,229,255,0.5); box-shadow: 0 0 15px rgba(0,229,255,0.15);
    }
    .btn-cyan:hover { background: rgba(0,229,255,0.2); box-shadow: 0 0 30px rgba(0,229,255,0.4); transform: translateY(-1px); }
    .btn-purple {
      background: rgba(200,0,255,0.08); color: var(--purple);
      border: 1px solid rgba(200,0,255,0.4);
    }
    .btn-purple:hover { background: rgba(200,0,255,0.2); box-shadow: 0 0 25px rgba(200,0,255,0.4); transform: translateY(-1px); }
    .btn-pink {
      background: rgba(255,0,119,0.08); color: var(--pink);
      border: 1px solid rgba(255,0,119,0.4);
    }
    .btn-pink:hover { background: rgba(255,0,119,0.2); box-shadow: 0 0 25px rgba(255,0,119,0.4); transform: translateY(-1px); }
    .btn-solid {
      background: linear-gradient(135deg, var(--cyan), var(--purple));
      color: #000; font-weight: 900; border: none;
    }
    .btn-solid:hover { box-shadow: 0 0 35px rgba(0,229,255,0.5); transform: translateY(-2px); filter: brightness(1.1); }

    .input {
      background: rgba(255,255,255,0.025); border: 1px solid var(--border);
      color: var(--text); font-family: 'Rajdhani', sans-serif;
      font-size: 1rem; padding: 10px 14px; border-radius: 3px;
      outline: none; transition: border-color 0.2s, box-shadow 0.2s; width: 100%;
    }
    .input:focus { border-color: var(--cyan); box-shadow: 0 0 18px rgba(0,229,255,0.2); }
    .input::placeholder { color: var(--muted); }
    select.input option { background: var(--dark); }

    .card {
      background: var(--card); border: 1px solid var(--border);
      border-radius: 6px; transition: all 0.3s ease;
    }
    .card:hover {
      border-color: rgba(0,229,255,0.35);
      box-shadow: 0 0 25px rgba(0,229,255,0.08), 0 8px 30px rgba(0,0,0,0.5);
      transform: translateY(-3px);
    }

    @keyframes float      { 0%,100% { transform: translateY(0); }   50% { transform: translateY(-10px); } }
    @keyframes pulse-glow { 0%,100% { opacity: 1; }                  50% { opacity: 0.5; } }
    @keyframes fadeIn     { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
    @keyframes slideIn    { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
    @keyframes spin       { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
    @keyframes ticker     { from { transform: translateX(0); } to { transform: translateX(-50%); } }
    @keyframes borderPulse {
      0%,100% { box-shadow: 0 0 15px rgba(0,229,255,0.2); }
      50%      { box-shadow: 0 0 35px rgba(0,229,255,0.5); }
    }

    .animate-fade  { animation: fadeIn 0.45s ease forwards; }
    .animate-float { animation: float 4s ease-in-out infinite; }
    .animate-pulse { animation: pulse-glow 2.5s ease-in-out infinite; }

    .grid-bg {
      background-image:
        linear-gradient(rgba(0,229,255,0.025) 1px, transparent 1px),
        linear-gradient(90deg, rgba(0,229,255,0.025) 1px, transparent 1px);
      background-size: 44px 44px;
    }

    .badge {
      font-family: 'Orbitron', monospace; font-size: 0.6rem; font-weight: 700;
      padding: 2px 8px; border-radius: 2px; text-transform: uppercase; letter-spacing: 0.1em;
    }
    .tag-new  { background: rgba(0,255,170,0.12); color: var(--green);  border: 1px solid rgba(0,255,170,0.4); }
    .tag-hot  { background: rgba(255,0,119,0.12); color: var(--pink);   border: 1px solid rgba(255,0,119,0.4); }
    .tag-sale { background: rgba(255,214,0,0.12); color: var(--yellow); border: 1px solid rgba(255,214,0,0.4); }
    .tag-rtx5 { background: rgba(0,229,255,0.12); color: var(--cyan);   border: 1px solid rgba(0,229,255,0.4); }

    .nav-link {
      font-family: 'Orbitron', monospace; font-size: 0.68rem; font-weight: 600;
      letter-spacing: 0.12em; text-transform: uppercase; color: var(--muted);
      cursor: pointer; transition: all 0.2s; position: relative; padding: 4px 0;
      background: none; border: none; text-decoration: none;
    }
    .nav-link::after {
      content: ''; position: absolute; bottom: -2px; left: 0;
      width: 0; height: 1px; background: var(--cyan);
      transition: width 0.25s; box-shadow: 0 0 6px var(--cyan);
    }
    .nav-link:hover, .nav-link.active { color: var(--cyan); }
    .nav-link:hover::after, .nav-link.active::after { width: 100%; }

    .stars { color: var(--yellow); font-size: 0.82rem; }

    .qty-btn {
      width: 28px; height: 28px; background: rgba(0,229,255,0.08);
      border: 1px solid var(--border); color: var(--cyan); font-size: 1rem;
      cursor: pointer; display: flex; align-items: center; justify-content: center;
      transition: all 0.2s; border-radius: 3px;
    }
    .qty-btn:hover { background: rgba(0,229,255,0.22); border-color: var(--cyan); }

    .toast {
      position: fixed; bottom: 28px; right: 28px;
      background: var(--card2); border: 1px solid var(--cyan);
      box-shadow: 0 0 30px rgba(0,229,255,0.3); padding: 13px 20px;
      border-radius: 4px; font-family: 'Share Tech Mono', monospace;
      font-size: 0.82rem; color: var(--cyan); z-index: 10000;
      animation: slideIn 0.3s ease; max-width: 320px;
    }

    .ticker-wrap { overflow: hidden; background: rgba(0,229,255,0.04); border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); }
    .ticker-content { display: flex; animation: ticker 28s linear infinite; white-space: nowrap; }
    .ticker-item { font-family: 'Share Tech Mono', monospace; font-size: 0.72rem; color: var(--cyan); padding: 7px 40px; opacity: 0.65; }

    .price     { font-family: 'Orbitron', monospace; font-weight: 700; color: var(--cyan); }
    .price-old { font-family: 'Share Tech Mono', monospace; color: var(--muted); text-decoration: line-through; }

    .chip {
      font-family: 'Share Tech Mono', monospace; font-size: 0.73rem;
      padding: 5px 12px; border-radius: 2px; cursor: pointer;
      border: 1px solid var(--border); background: transparent;
      color: var(--muted); transition: all 0.2s;
    }
    .chip:hover, .chip.active {
      border-color: var(--cyan); color: var(--cyan);
      background: rgba(0,229,255,0.07); box-shadow: 0 0 10px rgba(0,229,255,0.12);
    }

    .product-img-wrap {
      background: linear-gradient(135deg, rgba(0,229,255,0.025), rgba(200,0,255,0.025));
      display: flex; align-items: center; justify-content: center;
      border-bottom: 1px solid var(--border); overflow: hidden; position: relative;
    }
    .product-img-wrap::before {
      content: ''; position: absolute; inset: 0;
      background: radial-gradient(circle at 50% 50%, rgba(0,229,255,0.04), transparent 65%);
    }

    .cart-drawer {
      position: fixed; top: 0; right: 0; width: 400px; height: 100vh;
      background: var(--dark); border-left: 1px solid var(--border);
      box-shadow: -20px 0 60px rgba(0,229,255,0.08); z-index: 4000;
      display: flex; flex-direction: column; animation: slideIn 0.3s ease;
    }

    .sidebar {
      background: var(--card); border: 1px solid var(--border);
      border-radius: 6px; padding: 22px; position: sticky; top: 80px;
    }

    .section-title { font-family: 'Orbitron', monospace; font-weight: 900; text-transform: uppercase; letter-spacing: 0.05em; }
    .divider { height: 1px; background: linear-gradient(90deg, transparent, var(--cyan), var(--purple), transparent); opacity: 0.25; }

    .progress-bar  { height: 3px; background: rgba(255,255,255,0.05); border-radius: 2px; overflow: hidden; }
    .progress-fill { height: 100%; background: linear-gradient(90deg, var(--cyan), var(--purple)); box-shadow: 0 0 6px var(--cyan); border-radius: 2px; }

    .spec-row { display: flex; justify-content: space-between; padding: 9px 0; border-bottom: 1px solid rgba(255,255,255,0.04); font-size: 0.9rem; }
    .spec-key { color: var(--muted); font-family: 'Share Tech Mono', monospace; font-size: 0.78rem; }
    .spec-val { color: var(--text); font-weight: 600; text-align: right; max-width: 60%; }

    .step-dot {
      width: 32px; height: 32px; border-radius: 50%;
      display: flex; align-items: center; justify-content: center;
      font-family: 'Orbitron', monospace; font-size: 0.72rem; font-weight: 700;
    }
    .step-dot.done    { background: var(--cyan); color: #000; box-shadow: 0 0 12px var(--cyan); }
    .step-dot.current { background: rgba(0,229,255,0.1); color: var(--cyan); border: 2px solid var(--cyan); }
    .step-dot.pending { background: rgba(255,255,255,0.04); color: var(--muted); border: 1px solid var(--border); }

    .cat-card {
      background: var(--card); border: 1px solid var(--border);
      border-radius: 6px; padding: 20px; cursor: pointer;
      transition: all 0.3s; text-align: center;
    }
    .cat-card:hover { border-color: var(--cyan); box-shadow: 0 0 25px rgba(0,229,255,0.12); transform: translateY(-5px); }

    .alert { padding: 10px 16px; border-radius: 3px; font-family: 'Share Tech Mono', monospace; font-size: 0.78rem; }
    .alert-error   { background: rgba(255,0,119,0.08); border: 1px solid rgba(255,0,119,0.3); color: var(--pink); }
    .alert-success { background: rgba(0,255,170,0.08); border: 1px solid rgba(0,255,170,0.3); color: var(--green); }

    .page { animation: fadeIn 0.4s ease; min-height: calc(100vh - 80px); }

    .logo-plus { color: var(--cyan); text-shadow: 0 0 12px var(--cyan), 0 0 30px rgba(0,229,255,0.5); font-weight: 900; }

    input[type=range] { -webkit-appearance: none; width: 100%; background: transparent; }
    input[type=range]::-webkit-slider-track { height: 3px; background: rgba(255,255,255,0.08); border-radius: 2px; }
    input[type=range]::-webkit-slider-thumb {
      -webkit-appearance: none; width: 14px; height: 14px;
      background: var(--cyan); border-radius: 50%;
      box-shadow: 0 0 8px var(--cyan); margin-top: -5px;
    }

    @media (max-width: 768px) {
      .cart-drawer { width: 100vw; }
      .hide-mobile { display: none !important; }
    }
  `}</style>
);

export default GlobalStyles;
