import { useState, useEffect } from "react";
import { CATEGORIES, PRODUCTS } from "../data/products";
import ProductCard from "../components/ProductCard";

// ==================== SIDEBAR ====================
export const Sidebar = ({ setPage, setCategory }) => {
  const cats = ["Woman's Fashion", "Men's Fashion", "Electronics", "Home & Lifestyle", "Medicine", "Sports & Outdoor", "Baby's & Toys", "Groceries & Pets", "Health & Beauty"];
  return (
    <div style={{ borderRight: "1px solid var(--border)", paddingRight: 24, minWidth: 200 }}>
      {cats.map(c => (
        <div
          key={c}
          onClick={() => { setPage("products"); setCategory(c); }}
          style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", cursor: "pointer", fontSize: 14, color: "var(--dark)", borderBottom: "1px solid #f0f0f0", transition: "color 0.2s" }}
          onMouseEnter={e => e.currentTarget.style.color = "var(--red)"}
          onMouseLeave={e => e.currentTarget.style.color = "var(--dark)"}
        >
          {c} <span style={{ color: "#ccc" }}>›</span>
        </div>
      ))}
    </div>
  );
};

// ==================== HERO BANNER ====================
export const HeroBanner = () => (
  <div style={{ background: "#000", borderRadius: 4, padding: "48px", display: "flex", alignItems: "center", justifyContent: "space-between", color: "#fff", minHeight: 340, position: "relative", overflow: "hidden" }}>
    <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 70% 50%, #2d1a5e55, transparent)" }} />
    <div style={{ position: "relative", zIndex: 1, maxWidth: 380 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16, fontSize: 13, color: "#ccc" }}>
        <span style={{ fontSize: 20 }}>🍎</span> iPhone 14 Series
      </div>
      <h1 style={{ fontFamily: "'Poppins',sans-serif", fontSize: 52, fontWeight: 800, lineHeight: 1.1, marginBottom: 24 }}>
        Up to 10%<br />off Voucher
      </h1>
      <button style={{ display: "flex", alignItems: "center", gap: 8, background: "transparent", border: "2px solid #fff", color: "#fff", padding: "12px 24px", borderRadius: 4, fontWeight: 600 }}>
        Shop Now →
      </button>
    </div>
    <div style={{ fontSize: 160, position: "absolute", right: 60, top: "50%", transform: "translateY(-50%)" }}>📱</div>
    <div style={{ position: "absolute", bottom: 20, left: "50%", transform: "translateX(-50%)", display: "flex", gap: 8 }}>
      {[0,1,2,3].map(i => (
        <div key={i} style={{ width: i===0?24:8, height: 8, borderRadius: 4, background: i===0?"var(--red)":"#555", transition: "all 0.3s" }} />
      ))}
    </div>
  </div>
);

// ==================== COUNTDOWN ====================
export const Countdown = () => {
  const [time, setTime] = useState({ d: 3, h: 23, m: 19, s: 56 });
  useEffect(() => {
    const t = setInterval(() => {
      setTime(prev => {
        let { d, h, m, s } = prev;
        s--; if (s < 0) { s = 59; m--; } if (m < 0) { m = 59; h--; } if (h < 0) { h = 23; d--; }
        return { d: Math.max(d,0), h, m, s };
      });
    }, 1000);
    return () => clearInterval(t);
  }, []);

  const Box = ({ val, label }) => (
    <div style={{ textAlign: "center" }}>
      <div style={{ fontSize: 11, color: "var(--dark)", fontWeight: 600, marginBottom: 4 }}>{label}</div>
      <div style={{ fontSize: 32, fontWeight: 700, fontFamily: "'Poppins',sans-serif", minWidth: 48 }}>
        {String(val).padStart(2, "0")}
      </div>
    </div>
  );

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
      <Box val={time.d} label="Days" />
      <span style={{ fontSize: 28, color: "var(--red)", fontWeight: 700, marginTop: 16 }}>:</span>
      <Box val={time.h} label="Hours" />
      <span style={{ fontSize: 28, color: "var(--red)", fontWeight: 700, marginTop: 16 }}>:</span>
      <Box val={time.m} label="Minutes" />
      <span style={{ fontSize: 28, color: "var(--red)", fontWeight: 700, marginTop: 16 }}>:</span>
      <Box val={time.s} label="Seconds" />
    </div>
  );
};

// ==================== FLASH SALES ====================
export const FlashSales = ({ onAddToCart, onWishlist, onView, wishlist, setPage }) => {
  const [start, setStart] = useState(0);
  const show = PRODUCTS.slice(start, start + 4);

  return (
    <section style={{ margin: "60px 0" }}>
      <div className="section-label"><span>Today's</span></div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 32, flexWrap: "wrap", gap: 20 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 40, flexWrap: "wrap" }}>
          <h2 style={{ fontFamily: "'Poppins',sans-serif", fontSize: 32, fontWeight: 700 }}>Flash Sales</h2>
          <Countdown />
        </div>
        <div className="arrow-nav">
          <button className="arrow-btn" onClick={() => setStart(Math.max(0, start - 4))}>←</button>
          <button className="arrow-btn" onClick={() => setStart(Math.min(PRODUCTS.length - 4, start + 4))}>→</button>
        </div>
      </div>
      <div className="product-grid">
        {show.map(p => (
          <ProductCard key={p.id} product={p} onAddToCart={onAddToCart} onWishlist={onWishlist} onView={onView} wishlisted={wishlist.some(w => w.id === p.id)} />
        ))}
      </div>
      <div style={{ textAlign: "center", marginTop: 40 }}>
        <button className="btn-primary" onClick={() => setPage("products")}>View All Products</button>
      </div>
    </section>
  );
};

// ==================== CATEGORIES SECTION ====================
export const CategoriesSection = () => {
  const [active, setActive] = useState("Camera");
  return (
    <section style={{ margin: "60px 0" }}>
      <div className="section-label"><span>Categories</span></div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 40 }}>
        <h2 style={{ fontFamily: "'Poppins',sans-serif", fontSize: 32, fontWeight: 700 }}>Browse By Category</h2>
        <div className="arrow-nav">
          <button className="arrow-btn">←</button>
          <button className="arrow-btn">→</button>
        </div>
      </div>
      <div style={{ display: "flex", gap: 16, overflowX: "auto", paddingBottom: 8 }}>
        {CATEGORIES.map(c => (
          <div
            key={c.name}
            onClick={() => setActive(c.name)}
            style={{
              minWidth: 160, height: 120, border: `2px solid ${active === c.name ? "var(--red)" : "var(--border)"}`,
              borderRadius: 4, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
              gap: 12, cursor: "pointer", background: active === c.name ? "var(--red)" : "#fff",
              color: active === c.name ? "#fff" : "var(--dark)", transition: "all 0.2s"
            }}
          >
            <span style={{ fontSize: 36 }}>{c.icon}</span>
            <span style={{ fontSize: 13, fontWeight: 500 }}>{c.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

// ==================== BEST SELLING ====================
export const BestSelling = ({ onAddToCart, onWishlist, onView, wishlist, setPage }) => (
  <section style={{ margin: "60px 0" }}>
    <div className="section-label"><span>This Month</span></div>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 40 }}>
      <h2 style={{ fontFamily: "'Poppins',sans-serif", fontSize: 32, fontWeight: 700 }}>Best Selling Products</h2>
      <button className="btn-primary" onClick={() => setPage("products")}>View All</button>
    </div>
    <div className="product-grid">
      {PRODUCTS.slice(4, 8).map(p => (
        <ProductCard key={p.id} product={p} onAddToCart={onAddToCart} onWishlist={onWishlist} onView={onView} wishlisted={wishlist.some(w => w.id === p.id)} />
      ))}
    </div>
  </section>
);

// ==================== PROMO BANNER ====================
export const PromoBanner = () => (
  <section style={{ background: "#000", borderRadius: 4, padding: "48px 60px", display: "flex", alignItems: "center", justifyContent: "space-between", color: "#fff", margin: "60px 0", overflow: "hidden", position: "relative" }}>
    <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 30% 50%, #1a3a5555, transparent)" }} />
    <div style={{ position: "relative", zIndex: 1 }}>
      <div style={{ color: "#00d4aa", fontSize: 13, fontWeight: 600, marginBottom: 12 }}>Categories</div>
      <h2 style={{ fontFamily: "'Poppins',sans-serif", fontSize: 40, fontWeight: 800, marginBottom: 24, lineHeight: 1.2 }}>
        Enhance Your<br />Music Experience
      </h2>
      <div style={{ display: "flex", gap: 12, marginBottom: 28 }}>
        {["23h", "05m", "59s", "35ms"].map((v, i) => (
          <div key={i} style={{ background: "#fff", color: "#000", borderRadius: "50%", width: 56, height: 56, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700 }}>
            {v}
          </div>
        ))}
      </div>
      <button style={{ background: "#00d4aa", color: "#000", padding: "12px 24px", borderRadius: 4, fontWeight: 700, fontSize: 14 }}>Buy Now!</button>
    </div>
    <div style={{ fontSize: 180 }}>🔊</div>
  </section>
);

// ==================== EXPLORE PRODUCTS ====================
export const ExploreProducts = ({ onAddToCart, onWishlist, onView, wishlist, setPage }) => (
  <section style={{ margin: "60px 0" }}>
    <div className="section-label"><span>Our Products</span></div>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 40 }}>
      <h2 style={{ fontFamily: "'Poppins',sans-serif", fontSize: 32, fontWeight: 700 }}>Explore Our Products</h2>
      <div className="arrow-nav">
        <button className="arrow-btn">←</button>
        <button className="arrow-btn">→</button>
      </div>
    </div>
    <div className="product-grid">
      {PRODUCTS.slice(8).map(p => (
        <ProductCard key={p.id} product={p} onAddToCart={onAddToCart} onWishlist={onWishlist} onView={onView} wishlisted={wishlist.some(w => w.id === p.id)} />
      ))}
    </div>
    <div style={{ textAlign: "center", marginTop: 40 }}>
      <button className="btn-primary" onClick={() => setPage("products")}>View All Products</button>
    </div>
  </section>
);

// ==================== NEW ARRIVAL ====================
export const NewArrival = ({ setPage }) => (
  <section style={{ margin: "60px 0" }}>
    <div className="section-label"><span>Featured</span></div>
    <h2 style={{ fontFamily: "'Poppins',sans-serif", fontSize: 32, fontWeight: 700, marginBottom: 40 }}>New Arrival</h2>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, minHeight: 480 }}>
      <div onClick={() => setPage("product")} style={{ background: "#000", borderRadius: 4, display: "flex", alignItems: "flex-end", padding: 32, cursor: "pointer", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 200, opacity: 0.4 }}>🎮</div>
        <div style={{ position: "relative", zIndex: 1, color: "#fff" }}>
          <div style={{ fontSize: 11, marginBottom: 8 }}>New Arrival</div>
          <h3 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 800, fontSize: 22, marginBottom: 8 }}>PlayStation 5</h3>
          <p style={{ fontSize: 12, color: "#ccc", marginBottom: 12 }}>Black and White version of the PS5 coming out on sale.</p>
          <span style={{ color: "#fff", fontSize: 13, textDecoration: "underline", cursor: "pointer" }}>Shop Now</span>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateRows: "1fr 1fr", gap: 24 }}>
        <div style={{ background: "#f0efe9", borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "space-between", padding: 24, cursor: "pointer" }}>
          <div>
            <div style={{ fontSize: 11, marginBottom: 8, color: "var(--gray)" }}>New Arrival</div>
            <h3 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 800, fontSize: 18, marginBottom: 8 }}>Women's Collections</h3>
            <p style={{ fontSize: 11, color: "var(--gray)", marginBottom: 12 }}>Featured woman collections that give you another vibe.</p>
            <span style={{ fontSize: 13, textDecoration: "underline", cursor: "pointer" }}>Shop Now</span>
          </div>
          <span style={{ fontSize: 80 }}>👗</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          {[{ emoji: "🔊", label: "Speakers" }, { emoji: "🌸", label: "Perfume" }].map(item => (
            <div key={item.label} style={{ background: "#f0efe9", borderRadius: 4, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 20, gap: 8, cursor: "pointer" }}>
              <span style={{ fontSize: 60 }}>{item.emoji}</span>
              <div style={{ fontWeight: 700, fontSize: 14 }}>{item.label}</div>
              <span style={{ fontSize: 12, textDecoration: "underline", cursor: "pointer" }}>Shop Now</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

// ==================== SERVICE FEATURES ====================
export const ServiceFeatures = () => {
  const features = [
    { icon: "🚚", title: "FREE AND FAST DELIVERY", desc: "Free delivery for all orders over $140" },
    { icon: "🎧", title: "24/7 CUSTOMER SERVICE", desc: "Friendly 24/7 customer support" },
    { icon: "✅", title: "MONEY BACK GUARANTEE", desc: "We return money within 30 days" },
  ];
  return (
    <section style={{ margin: "60px 0", padding: "40px 0" }}>
      <div style={{ display: "flex", justifyContent: "center", gap: 80, flexWrap: "wrap" }}>
        {features.map(f => (
          <div key={f.title} style={{ textAlign: "center", maxWidth: 200 }}>
            <div style={{ width: 64, height: 64, background: "#000", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", fontSize: 28, border: "8px solid #ccc" }}>
              {f.icon}
            </div>
            <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 6 }}>{f.title}</div>
            <div style={{ color: "var(--gray)", fontSize: 13 }}>{f.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
};
