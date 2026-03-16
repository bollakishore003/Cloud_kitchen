import { useState, useEffect, useRef } from "react";

const MENU_ITEMS = [
  { id: 1, name: "Idli (2 pcs)", price: 40, category: "Staples", desc: "Soft steamed rice cakes served with sambar & chutney", veg: true, popular: true, img: "🫓" },
  { id: 2, name: "Medu Vada (2 pcs)", price: 50, category: "Staples", desc: "Crispy urad dal fritters with sambar & chutney", veg: true, popular: true, img: "🍩" },
  { id: 3, name: "Plain Dosa", price: 50, category: "Dosas", desc: "Thin crispy rice & lentil crepe with chutneys", veg: true, popular: false, img: "🥞" },
  { id: 4, name: "Masala Dosa", price: 70, category: "Dosas", desc: "Crispy dosa stuffed with spiced potato filling", veg: true, popular: true, img: "🥞" },
  { id: 5, name: "Mysore Masala Dosa", price: 80, category: "Dosas", desc: "Dosa with spicy red chutney & potato masala", veg: true, popular: false, img: "🥞" },
  { id: 6, name: "Onion Dosa", price: 65, category: "Dosas", desc: "Dosa topped with crispy onions", veg: true, popular: false, img: "🥞" },
  { id: 7, name: "Ravva Dosa", price: 70, category: "Dosas", desc: "Semolina-based crispy dosa with onions & chilies", veg: true, popular: false, img: "🥞" },
  { id: 8, name: "Pesarattu", price: 60, category: "Dosas", desc: "Green moong dal dosa — Andhra specialty", veg: true, popular: true, img: "🥞" },
  { id: 9, name: "Upma", price: 40, category: "Staples", desc: "Savory semolina porridge with veggies & mustard tempering", veg: true, popular: false, img: "🍚" },
  { id: 10, name: "Pongal", price: 50, category: "Staples", desc: "Creamy rice & moong dal with pepper & ghee", veg: true, popular: true, img: "🍚" },
  { id: 11, name: "Poori (3 pcs)", price: 55, category: "Staples", desc: "Fluffy deep-fried wheat bread with potato curry", veg: true, popular: false, img: "🫓" },
  { id: 12, name: "Mysore Bonda (4 pcs)", price: 45, category: "Snacks", desc: "Crispy fried maida balls with coconut chutney", veg: true, popular: false, img: "🧆" },
  { id: 13, name: "Punugulu (6 pcs)", price: 45, category: "Snacks", desc: "Fluffy idli batter fritters with peanut chutney", veg: true, popular: false, img: "🧆" },
  { id: 14, name: "Uttapam", price: 60, category: "Dosas", desc: "Thick rice pancake topped with onions, tomato & chilies", veg: true, popular: false, img: "🥞" },
  { id: 15, name: "Filter Coffee", price: 30, category: "Beverages", desc: "Traditional South Indian filter coffee with frothy milk", veg: true, popular: true, img: "☕" },
  { id: 16, name: "Masala Chai", price: 25, category: "Beverages", desc: "Spiced Indian tea with ginger & cardamom", veg: true, popular: false, img: "🍵" },
  { id: 17, name: "Badam Milk", price: 45, category: "Beverages", desc: "Rich almond-flavored milk served warm", veg: true, popular: false, img: "🥛" },
  { id: 18, name: "Mini Tiffin Combo", price: 99, category: "Combos", desc: "1 Idli + 1 Vada + Mini Dosa + Filter Coffee", veg: true, popular: true, img: "🍱" },
  { id: 19, name: "Family Combo (4 ppl)", price: 349, category: "Combos", desc: "8 Idli + 4 Vada + 2 Dosa + 4 Filter Coffee", veg: true, popular: false, img: "🍱" },
  { id: 20, name: "Ghee Pongal", price: 65, category: "Staples", desc: "Extra ghee-loaded pongal with cashews", veg: true, popular: false, img: "🍚" },
];

const CATEGORIES = ["All", "Staples", "Dosas", "Snacks", "Combos", "Beverages"];
const MIN_ORDER_FREE_DELIVERY = 199;
const DELIVERY_FEE = 30;

function getDeliveryDate() {
  const now = new Date();
  const cutoff = new Date();
  cutoff.setHours(19, 0, 0, 0);
  const delivery = new Date(now);
  if (now < cutoff) {
    delivery.setDate(delivery.getDate() + 1);
  } else {
    delivery.setDate(delivery.getDate() + 2);
  }
  return delivery;
}

function isBeforeCutoff() {
  const now = new Date();
  const cutoff = new Date();
  cutoff.setHours(19, 0, 0, 0);
  return now < cutoff;
}

function formatDate(d) {
  return d.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "short" });
}

function timeUntilCutoff() {
  const now = new Date();
  const cutoff = new Date();
  cutoff.setHours(19, 0, 0, 0);
  if (now >= cutoff) return null;
  const diff = cutoff - now;
  const h = Math.floor(diff / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  return `${h}h ${m}m`;
}

export default function KGVGN() {
  const [cart, setCart] = useState({});
  const [activeCategory, setActiveCategory] = useState("All");
  const [view, setView] = useState("menu"); // menu, cart, checkout, confirmed
  const [search, setSearch] = useState("");
  const [customerInfo, setCustomerInfo] = useState({ name: "", phone: "", address: "", area: "" });
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [timeLeft, setTimeLeft] = useState(timeUntilCutoff());
  const [showCutoffWarning, setShowCutoffWarning] = useState(false);
  const [animateItem, setAnimateItem] = useState(null);
  const menuRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(timeUntilCutoff());
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  const addToCart = (id) => {
    if (!isBeforeCutoff()) {
      setShowCutoffWarning(true);
      setTimeout(() => setShowCutoffWarning(false), 3000);
      return;
    }
    setAnimateItem(id);
    setTimeout(() => setAnimateItem(null), 400);
    setCart((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  const removeFromCart = (id) => {
    setCart((prev) => {
      const n = { ...prev };
      if (n[id] > 1) n[id]--;
      else delete n[id];
      return n;
    });
  };

  const cartItems = Object.entries(cart).map(([id, qty]) => ({
    ...MENU_ITEMS.find((i) => i.id === Number(id)),
    qty,
  }));

  const subtotal = cartItems.reduce((s, i) => s + i.price * i.qty, 0);
  const deliveryCharge = subtotal >= MIN_ORDER_FREE_DELIVERY ? 0 : DELIVERY_FEE;
  const total = subtotal + deliveryCharge;
  const totalItems = Object.values(cart).reduce((s, q) => s + q, 0);
  const deliveryDate = getDeliveryDate();

  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchCat = activeCategory === "All" || item.category === activeCategory;
    const matchSearch = item.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const handleCheckout = () => {
    if (!customerInfo.name || !customerInfo.phone || !customerInfo.address) return;
    setView("confirmed");
    setOrderPlaced(true);
  };

  // ─── STYLES ───
  const fonts = `
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800;900&family=DM+Sans:wght@400;500;600;700&display=swap');
  `;

  const theme = {
    bg: "#FFF8F0",
    card: "#FFFFFF",
    primary: "#C0392B",
    primaryDark: "#962D22",
    accent: "#E67E22",
    accentLight: "#FDEBD0",
    text: "#2C1810",
    textLight: "#7B6B63",
    border: "#F0E6DC",
    success: "#27AE60",
    gold: "#D4A017",
    cream: "#FFF5E6",
  };

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: theme.bg, minHeight: "100vh", color: theme.text, position: "relative", maxWidth: 480, margin: "0 auto", overflow: "hidden" }}>
      <style>{fonts}{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-thumb { background: ${theme.border}; border-radius: 4px; }
        @keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes popIn { 0% { transform: scale(1); } 50% { transform: scale(1.15); } 100% { transform: scale(1); } }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes shake { 0%,100% { transform: translateX(0); } 25% { transform: translateX(-5px); } 75% { transform: translateX(5px); } }
        @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.6; } }
        @keyframes confetti { 0% { transform: translateY(0) rotate(0deg); opacity: 1; } 100% { transform: translateY(-60px) rotate(360deg); opacity: 0; } }
        .menu-item:hover { transform: translateY(-2px); box-shadow: 0 8px 25px rgba(44,24,16,0.1); }
        .cat-btn:hover { background: ${theme.primary}22; }
        .cat-active { background: ${theme.primary} !important; color: white !important; }
        input:focus { outline: none; border-color: ${theme.primary}; box-shadow: 0 0 0 3px ${theme.primary}22; }
      `}</style>

      {/* ─── CUTOFF WARNING TOAST ─── */}
      {showCutoffWarning && (
        <div style={{ position: "fixed", top: 20, left: "50%", transform: "translateX(-50%)", zIndex: 1000, background: "#C0392B", color: "white", padding: "12px 24px", borderRadius: 12, fontSize: 14, fontWeight: 600, animation: "shake 0.4s ease", boxShadow: "0 8px 30px rgba(192,57,43,0.3)", maxWidth: 400, textAlign: "center" }}>
          ⏰ Orders for tomorrow are closed! Cutoff was 7:00 PM.
        </div>
      )}

      {/* ─── HEADER ─── */}
      <div style={{ background: `linear-gradient(135deg, ${theme.primary}, ${theme.primaryDark})`, padding: "20px 20px 24px", color: "white", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -30, right: -30, width: 120, height: 120, borderRadius: "50%", background: "rgba(255,255,255,0.08)" }} />
        <div style={{ position: "absolute", bottom: -20, left: -20, width: 80, height: 80, borderRadius: "50%", background: "rgba(255,255,255,0.05)" }} />
        
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", position: "relative", zIndex: 1 }}>
          <div>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 32, fontWeight: 900, letterSpacing: -1, lineHeight: 1 }}>KGVGN</h1>
            <p style={{ fontSize: 11, opacity: 0.85, marginTop: 4, letterSpacing: 2, textTransform: "uppercase", fontWeight: 600 }}>Cloud Kitchen · Hyderabad</p>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 11, opacity: 0.8, fontWeight: 500 }}>🌿 100% Vegetarian</div>
            <div style={{ fontSize: 11, opacity: 0.8, fontWeight: 500, marginTop: 2 }}>📍 Hyderabad Delivery</div>
          </div>
        </div>

        {/* Cutoff Banner */}
        <div style={{ marginTop: 14, background: "rgba(255,255,255,0.15)", borderRadius: 10, padding: "10px 14px", backdropFilter: "blur(10px)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 11, opacity: 0.9, fontWeight: 500 }}>Delivering on</div>
            <div style={{ fontSize: 14, fontWeight: 700 }}>{formatDate(deliveryDate)}</div>
          </div>
          <div style={{ textAlign: "right" }}>
            {timeLeft ? (
              <>
                <div style={{ fontSize: 10, opacity: 0.85 }}>Order closes in</div>
                <div style={{ fontSize: 15, fontWeight: 700, animation: "pulse 2s infinite", color: "#FFD93D" }}>{timeLeft}</div>
              </>
            ) : (
              <div style={{ fontSize: 12, fontWeight: 600, color: "#FFD93D" }}>⏰ Orders closed for tomorrow</div>
            )}
          </div>
        </div>
      </div>

      {/* ─── NAV TABS ─── */}
      <div style={{ display: "flex", background: "white", borderBottom: `1px solid ${theme.border}`, position: "sticky", top: 0, zIndex: 50 }}>
        {["menu", "cart"].map((tab) => (
          <button
            key={tab}
            onClick={() => setView(tab)}
            style={{
              flex: 1, padding: "12px 0", border: "none", cursor: "pointer", fontSize: 14, fontWeight: 600,
              background: view === tab || (view === "checkout" && tab === "cart") || (view === "confirmed" && tab === "cart") ? theme.cream : "white",
              color: view === tab || (view === "checkout" && tab === "cart") ? theme.primary : theme.textLight,
              borderBottom: view === tab || (view === "checkout" && tab === "cart") ? `3px solid ${theme.primary}` : "3px solid transparent",
              transition: "all 0.2s", fontFamily: "'DM Sans', sans-serif", position: "relative"
            }}
          >
            {tab === "menu" ? "🍽 Menu" : `🛒 Cart`}
            {tab === "cart" && totalItems > 0 && (
              <span style={{ background: theme.primary, color: "white", borderRadius: "50%", width: 20, height: 20, display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, marginLeft: 6, animation: "popIn 0.3s ease" }}>
                {totalItems}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* ─── MENU VIEW ─── */}
      {view === "menu" && (
        <div style={{ animation: "fadeIn 0.3s ease" }}>
          {/* Search */}
          <div style={{ padding: "16px 16px 8px" }}>
            <div style={{ position: "relative" }}>
              <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", fontSize: 16, opacity: 0.4 }}>🔍</span>
              <input
                type="text" placeholder="Search breakfast items..."
                value={search} onChange={(e) => setSearch(e.target.value)}
                style={{ width: "100%", padding: "12px 14px 12px 42px", border: `1.5px solid ${theme.border}`, borderRadius: 12, fontSize: 14, fontFamily: "'DM Sans', sans-serif", background: "white", transition: "all 0.2s" }}
              />
            </div>
          </div>

          {/* Categories */}
          <div style={{ padding: "8px 16px", display: "flex", gap: 8, overflowX: "auto", scrollbarWidth: "none" }}>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={`cat-btn ${activeCategory === cat ? "cat-active" : ""}`}
                onClick={() => setActiveCategory(cat)}
                style={{
                  padding: "8px 16px", border: `1.5px solid ${activeCategory === cat ? theme.primary : theme.border}`,
                  borderRadius: 20, fontSize: 13, fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap",
                  background: activeCategory === cat ? theme.primary : "white",
                  color: activeCategory === cat ? "white" : theme.textLight,
                  transition: "all 0.2s", fontFamily: "'DM Sans', sans-serif"
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Free delivery banner */}
          <div style={{ margin: "8px 16px", padding: "10px 14px", background: `linear-gradient(135deg, ${theme.accentLight}, #FFF5E6)`, borderRadius: 10, fontSize: 13, fontWeight: 600, color: theme.accent, display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 18 }}>🛵</span>
            Free delivery on orders above ₹{MIN_ORDER_FREE_DELIVERY}! {subtotal > 0 && subtotal < MIN_ORDER_FREE_DELIVERY && <span style={{ marginLeft: "auto", fontSize: 12 }}>Add ₹{MIN_ORDER_FREE_DELIVERY - subtotal} more</span>}
            {subtotal >= MIN_ORDER_FREE_DELIVERY && <span style={{ marginLeft: "auto", color: theme.success }}>✓ Unlocked!</span>}
          </div>

          {/* Menu Items */}
          <div ref={menuRef} style={{ padding: "8px 16px 120px" }}>
            {filteredItems.length === 0 && (
              <div style={{ textAlign: "center", padding: 40, color: theme.textLight }}>
                <div style={{ fontSize: 40 }}>🔍</div>
                <p style={{ marginTop: 8 }}>No items found</p>
              </div>
            )}
            {filteredItems.map((item, i) => (
              <div
                key={item.id}
                className="menu-item"
                style={{
                  background: "white", borderRadius: 14, padding: 16, marginBottom: 12,
                  display: "flex", gap: 14, alignItems: "center",
                  border: `1px solid ${theme.border}`, transition: "all 0.25s ease",
                  animation: `slideUp 0.3s ease ${i * 0.04}s both`, cursor: "default",
                  ...(animateItem === item.id ? { transform: "scale(1.02)" } : {})
                }}
              >
                <div style={{ fontSize: 36, width: 52, height: 52, display: "flex", alignItems: "center", justifyContent: "center", background: theme.cream, borderRadius: 12, flexShrink: 0 }}>
                  {item.img}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <span style={{ fontWeight: 700, fontSize: 15 }}>{item.name}</span>
                    {item.popular && <span style={{ background: `${theme.gold}22`, color: theme.gold, fontSize: 9, fontWeight: 700, padding: "2px 6px", borderRadius: 6, textTransform: "uppercase", letterSpacing: 0.5 }}>Popular</span>}
                  </div>
                  <p style={{ fontSize: 12, color: theme.textLight, marginTop: 3, lineHeight: 1.4 }}>{item.desc}</p>
                  <div style={{ fontWeight: 700, color: theme.primary, fontSize: 15, marginTop: 4 }}>₹{item.price}</div>
                </div>
                <div style={{ flexShrink: 0 }}>
                  {cart[item.id] ? (
                    <div style={{ display: "flex", alignItems: "center", gap: 0, background: theme.primary, borderRadius: 10, overflow: "hidden" }}>
                      <button onClick={() => removeFromCart(item.id)} style={{ width: 32, height: 34, border: "none", background: "transparent", color: "white", fontSize: 18, cursor: "pointer", fontWeight: 700 }}>−</button>
                      <span style={{ width: 24, textAlign: "center", color: "white", fontWeight: 700, fontSize: 14 }}>{cart[item.id]}</span>
                      <button onClick={() => addToCart(item.id)} style={{ width: 32, height: 34, border: "none", background: "transparent", color: "white", fontSize: 18, cursor: "pointer", fontWeight: 700 }}>+</button>
                    </div>
                  ) : (
                    <button
                      onClick={() => addToCart(item.id)}
                      style={{
                        padding: "8px 18px", border: `2px solid ${theme.primary}`, borderRadius: 10,
                        background: "white", color: theme.primary, fontSize: 13, fontWeight: 700,
                        cursor: "pointer", transition: "all 0.2s", fontFamily: "'DM Sans', sans-serif"
                      }}
                      onMouseEnter={(e) => { e.target.style.background = theme.primary; e.target.style.color = "white"; }}
                      onMouseLeave={(e) => { e.target.style.background = "white"; e.target.style.color = theme.primary; }}
                    >
                      ADD
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ─── CART VIEW ─── */}
      {view === "cart" && (
        <div style={{ padding: "16px 16px 120px", animation: "fadeIn 0.3s ease" }}>
          {cartItems.length === 0 ? (
            <div style={{ textAlign: "center", padding: "60px 20px" }}>
              <div style={{ fontSize: 60 }}>🛒</div>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, marginTop: 16 }}>Your cart is empty</h3>
              <p style={{ color: theme.textLight, marginTop: 8, fontSize: 14 }}>Add some delicious South Indian breakfast items!</p>
              <button onClick={() => setView("menu")} style={{ marginTop: 20, padding: "12px 28px", background: theme.primary, color: "white", border: "none", borderRadius: 12, fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: "'DM Sans', sans-serif" }}>
                Browse Menu
              </button>
            </div>
          ) : (
            <>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, marginBottom: 16 }}>Your Order</h2>
              
              {/* Delivery info */}
              <div style={{ background: `linear-gradient(135deg, #EBF5FB, #D6EAF8)`, borderRadius: 12, padding: 14, marginBottom: 16, fontSize: 13 }}>
                <div style={{ fontWeight: 700, marginBottom: 4 }}>📅 Delivery: {formatDate(deliveryDate)}</div>
                <div style={{ color: theme.textLight, fontSize: 12 }}>Morning delivery between 6:30 AM – 9:00 AM</div>
                {timeLeft && <div style={{ marginTop: 4, color: theme.primary, fontWeight: 600, fontSize: 12 }}>⏰ You can modify until 7:00 PM today ({timeLeft} left)</div>}
                {!timeLeft && <div style={{ marginTop: 4, color: theme.primary, fontWeight: 600, fontSize: 12 }}>⚠️ Cancellation/modification no longer allowed</div>}
              </div>

              {/* Cart items */}
              {cartItems.map((item, i) => (
                <div key={item.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 0", borderBottom: `1px solid ${theme.border}`, animation: `slideUp 0.2s ease ${i * 0.05}s both` }}>
                  <div style={{ fontSize: 28, width: 42, height: 42, display: "flex", alignItems: "center", justifyContent: "center", background: theme.cream, borderRadius: 10 }}>{item.img}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{item.name}</div>
                    <div style={{ color: theme.textLight, fontSize: 13 }}>₹{item.price} each</div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 0, background: "#F5F0EB", borderRadius: 8, overflow: "hidden" }}>
                    <button onClick={() => removeFromCart(item.id)} style={{ width: 30, height: 30, border: "none", background: "transparent", fontSize: 16, cursor: "pointer", fontWeight: 700, color: theme.text }}>−</button>
                    <span style={{ width: 22, textAlign: "center", fontWeight: 700, fontSize: 13 }}>{item.qty}</span>
                    <button onClick={() => addToCart(item.id)} style={{ width: 30, height: 30, border: "none", background: "transparent", fontSize: 16, cursor: "pointer", fontWeight: 700, color: theme.text }}>+</button>
                  </div>
                  <div style={{ fontWeight: 700, fontSize: 15, minWidth: 50, textAlign: "right" }}>₹{item.price * item.qty}</div>
                </div>
              ))}

              {/* Bill summary */}
              <div style={{ background: "white", borderRadius: 14, padding: 16, marginTop: 20, border: `1px solid ${theme.border}` }}>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 12 }}>Bill Summary</h3>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, marginBottom: 8, color: theme.textLight }}>
                  <span>Subtotal ({totalItems} items)</span><span>₹{subtotal}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, marginBottom: 8, color: deliveryCharge === 0 ? theme.success : theme.textLight }}>
                  <span>Delivery</span>
                  <span>{deliveryCharge === 0 ? <><s style={{ color: theme.textLight, marginRight: 4 }}>₹{DELIVERY_FEE}</s> FREE</> : `₹${deliveryCharge}`}</span>
                </div>
                {deliveryCharge > 0 && (
                  <div style={{ fontSize: 11, color: theme.accent, marginBottom: 8, fontWeight: 500 }}>Add ₹{MIN_ORDER_FREE_DELIVERY - subtotal} more for free delivery</div>
                )}
                <div style={{ borderTop: `1.5px dashed ${theme.border}`, marginTop: 8, paddingTop: 10, display: "flex", justifyContent: "space-between", fontSize: 17, fontWeight: 800 }}>
                  <span>Total</span><span style={{ color: theme.primary }}>₹{total}</span>
                </div>
              </div>

              <button
                onClick={() => setView("checkout")}
                style={{
                  width: "100%", marginTop: 20, padding: "16px", background: `linear-gradient(135deg, ${theme.primary}, ${theme.primaryDark})`,
                  color: "white", border: "none", borderRadius: 14, fontSize: 16, fontWeight: 700, cursor: "pointer",
                  fontFamily: "'DM Sans', sans-serif", boxShadow: `0 6px 20px ${theme.primary}44`, transition: "all 0.2s"
                }}
              >
                Proceed to Checkout · ₹{total}
              </button>
            </>
          )}
        </div>
      )}

      {/* ─── CHECKOUT VIEW ─── */}
      {view === "checkout" && (
        <div style={{ padding: "16px 16px 120px", animation: "fadeIn 0.3s ease" }}>
          <button onClick={() => setView("cart")} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 14, color: theme.primary, fontWeight: 600, marginBottom: 12, fontFamily: "'DM Sans', sans-serif" }}>← Back to Cart</button>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, marginBottom: 20 }}>Checkout</h2>

          {/* Delivery Info Form */}
          <div style={{ background: "white", borderRadius: 14, padding: 20, border: `1px solid ${theme.border}`, marginBottom: 16 }}>
            <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 16 }}>📍 Delivery Details</h3>
            {[
              { key: "name", label: "Full Name", placeholder: "Enter your name", type: "text" },
              { key: "phone", label: "Phone Number", placeholder: "10-digit mobile number", type: "tel" },
              { key: "address", label: "Delivery Address", placeholder: "Flat/House no., Building, Street", type: "text" },
              { key: "area", label: "Area / Landmark", placeholder: "e.g. Madhapur, Gachibowli", type: "text" },
            ].map(({ key, label, placeholder, type }) => (
              <div key={key} style={{ marginBottom: 14 }}>
                <label style={{ fontSize: 12, fontWeight: 600, color: theme.textLight, marginBottom: 5, display: "block" }}>{label}</label>
                <input
                  type={type} placeholder={placeholder}
                  value={customerInfo[key]}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, [key]: e.target.value })}
                  style={{ width: "100%", padding: "12px 14px", border: `1.5px solid ${theme.border}`, borderRadius: 10, fontSize: 14, fontFamily: "'DM Sans', sans-serif", transition: "all 0.2s" }}
                />
              </div>
            ))}
          </div>

          {/* Payment */}
          <div style={{ background: "white", borderRadius: 14, padding: 20, border: `1px solid ${theme.border}`, marginBottom: 16 }}>
            <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 12 }}>💳 Payment</h3>
            <div style={{ display: "flex", alignItems: "center", gap: 12, padding: 14, background: "#F0FFF4", borderRadius: 10, border: "1.5px solid #C6F6D5" }}>
              <div style={{ fontSize: 28 }}>📱</div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 14 }}>UPI Payment</div>
                <div style={{ fontSize: 12, color: theme.textLight }}>Pay via GPay, PhonePe, Paytm or any UPI app</div>
              </div>
              <div style={{ marginLeft: "auto", color: theme.success, fontWeight: 700, fontSize: 18 }}>✓</div>
            </div>
          </div>

          {/* Order Summary */}
          <div style={{ background: "white", borderRadius: 14, padding: 20, border: `1px solid ${theme.border}`, marginBottom: 16 }}>
            <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 12 }}>📋 Order Summary</h3>
            {cartItems.map((item) => (
              <div key={item.id} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 6, color: theme.textLight }}>
                <span>{item.name} × {item.qty}</span><span style={{ fontWeight: 600, color: theme.text }}>₹{item.price * item.qty}</span>
              </div>
            ))}
            <div style={{ borderTop: `1.5px dashed ${theme.border}`, marginTop: 10, paddingTop: 10, display: "flex", justifyContent: "space-between", fontSize: 16, fontWeight: 800 }}>
              <span>Total</span><span style={{ color: theme.primary }}>₹{total}</span>
            </div>
          </div>

          {/* Cancellation policy */}
          <div style={{ background: "#FFF9E6", borderRadius: 10, padding: 12, marginBottom: 20, fontSize: 12, color: "#856404", lineHeight: 1.5 }}>
            <strong>⚠️ Cancellation Policy:</strong> Orders cannot be cancelled or modified after 7:00 PM. By placing this order, you agree to these terms.
          </div>

          <button
            onClick={handleCheckout}
            disabled={!customerInfo.name || !customerInfo.phone || !customerInfo.address}
            style={{
              width: "100%", padding: "16px",
              background: (!customerInfo.name || !customerInfo.phone || !customerInfo.address) ? "#CCC" : `linear-gradient(135deg, ${theme.success}, #219A52)`,
              color: "white", border: "none", borderRadius: 14, fontSize: 16, fontWeight: 700, cursor: (!customerInfo.name || !customerInfo.phone || !customerInfo.address) ? "not-allowed" : "pointer",
              fontFamily: "'DM Sans', sans-serif", boxShadow: (!customerInfo.name || !customerInfo.phone || !customerInfo.address) ? "none" : `0 6px 20px ${theme.success}44`,
              transition: "all 0.2s"
            }}
          >
            Pay ₹{total} via UPI
          </button>
        </div>
      )}

      {/* ─── CONFIRMATION VIEW ─── */}
      {view === "confirmed" && (
        <div style={{ padding: "40px 20px", textAlign: "center", animation: "fadeIn 0.5s ease" }}>
          <div style={{ position: "relative", display: "inline-block" }}>
            <div style={{ fontSize: 72, animation: "popIn 0.5s ease" }}>✅</div>
            {["🎉", "✨", "🌟", "💫"].map((e, i) => (
              <span key={i} style={{ position: "absolute", fontSize: 24, animation: `confetti 1s ease ${i * 0.15}s both`, top: -10, left: `${20 + i * 20}%` }}>{e}</span>
            ))}
          </div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, marginTop: 20 }}>Order Confirmed!</h2>
          <p style={{ color: theme.textLight, marginTop: 8, fontSize: 14, lineHeight: 1.6 }}>
            Your breakfast will be delivered on<br />
            <strong style={{ color: theme.text, fontSize: 16 }}>{formatDate(deliveryDate)}</strong><br />
            between <strong>6:30 AM – 9:00 AM</strong>
          </p>

          <div style={{ background: "white", borderRadius: 14, padding: 20, margin: "24px 0", border: `1px solid ${theme.border}`, textAlign: "left" }}>
            <div style={{ fontSize: 13, color: theme.textLight, marginBottom: 6 }}>Order ID</div>
            <div style={{ fontFamily: "monospace", fontSize: 18, fontWeight: 700, color: theme.primary, marginBottom: 16 }}>
              KG{Date.now().toString().slice(-8)}
            </div>
            <div style={{ fontSize: 13, color: theme.textLight, marginBottom: 4 }}>Delivering to</div>
            <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 2 }}>{customerInfo.name}</div>
            <div style={{ fontSize: 13, color: theme.textLight }}>{customerInfo.address}{customerInfo.area ? `, ${customerInfo.area}` : ""}</div>
            <div style={{ borderTop: `1px solid ${theme.border}`, marginTop: 14, paddingTop: 14 }}>
              {cartItems.map((item) => (
                <div key={item.id} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 4 }}>
                  <span>{item.name} × {item.qty}</span><span style={{ fontWeight: 600 }}>₹{item.price * item.qty}</span>
                </div>
              ))}
              <div style={{ borderTop: `1.5px dashed ${theme.border}`, marginTop: 8, paddingTop: 8, display: "flex", justifyContent: "space-between", fontWeight: 800, fontSize: 15 }}>
                <span>Paid via UPI</span><span style={{ color: theme.primary }}>₹{total}</span>
              </div>
            </div>
          </div>

          <div style={{ background: "#FFF9E6", borderRadius: 10, padding: 12, fontSize: 12, color: "#856404", lineHeight: 1.5, marginBottom: 24 }}>
            ⚠️ Cancellation is not allowed after 7:00 PM the previous day.
          </div>

          <button
            onClick={() => { setCart({}); setView("menu"); setOrderPlaced(false); setCustomerInfo({ name: "", phone: "", address: "", area: "" }); }}
            style={{
              padding: "14px 32px", background: theme.primary, color: "white", border: "none",
              borderRadius: 12, fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: "'DM Sans', sans-serif"
            }}
          >
            Order More for Another Day
          </button>
        </div>
      )}

      {/* ─── FLOATING CART BAR ─── */}
      {view === "menu" && totalItems > 0 && (
        <div
          onClick={() => setView("cart")}
          style={{
            position: "fixed", bottom: 16, left: "50%", transform: "translateX(-50%)",
            width: "calc(100% - 32px)", maxWidth: 448,
            background: `linear-gradient(135deg, ${theme.primary}, ${theme.primaryDark})`,
            color: "white", borderRadius: 16, padding: "14px 20px",
            display: "flex", justifyContent: "space-between", alignItems: "center",
            cursor: "pointer", boxShadow: `0 8px 30px ${theme.primary}55`,
            animation: "slideUp 0.3s ease", zIndex: 100
          }}
        >
          <div>
            <div style={{ fontWeight: 700, fontSize: 15 }}>{totalItems} item{totalItems > 1 ? "s" : ""} added</div>
            <div style={{ fontSize: 11, opacity: 0.85 }}>{subtotal < MIN_ORDER_FREE_DELIVERY ? `Add ₹${MIN_ORDER_FREE_DELIVERY - subtotal} for free delivery` : "🎉 Free delivery unlocked!"}</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontWeight: 800, fontSize: 18 }}>₹{total}</span>
            <span style={{ fontSize: 18 }}>→</span>
          </div>
        </div>
      )}
    </div>
  );
}
