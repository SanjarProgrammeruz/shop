import { useState } from "react";

// ==================== ANNOUNCEMENT BAR ====================
export const AnnouncementBar = () => (
  <div style={{ background: "#000", color: "#fff", textAlign: "center", padding: "12px 24px", fontSize: 13, position: "relative" }}>
    Summer Sale For All Swim Suits And Free Express Delivery — OFF 50%!{" "}
    <strong style={{ textDecoration: "underline", cursor: "pointer" }}>ShopNow</strong>
    <span style={{ position: "absolute", right: 24, top: "50%", transform: "translateY(-50%)", cursor: "pointer", fontSize: 12 }}>English ▼</span>
  </div>
);

// ==================== NAVBAR ====================
const Navbar = ({ page, setPage, cart, wishlist }) => {
  const [search, setSearch] = useState("");
  const navLinks = ["Home", "Contact", "About", "Sign Up"];

  return (
    <nav style={{ borderBottom: "1px solid var(--border)", background: "#fff", position: "sticky", top: 0, zIndex: 100 }}>
      <div className="container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 72 }}>
        {/* Logo */}
        <div
          onClick={() => setPage("home")}
          style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 800, fontSize: 24, cursor: "pointer", letterSpacing: -1 }}
        >
          Exclusive
        </div>

        {/* Nav Links */}
        <ul style={{ display: "flex", gap: 40, listStyle: "none" }}>
          {navLinks.map(l => (
            <li key={l}>
              <span
                onClick={() => setPage(l.toLowerCase().replace(" ", ""))}
                style={{
                  cursor: "pointer", fontSize: 15, fontWeight: 500,
                  borderBottom: page === l.toLowerCase().replace(" ", "") ? "2px solid var(--dark)" : "2px solid transparent",
                  paddingBottom: 4, transition: "border 0.2s"
                }}
              >{l}</span>
            </li>
          ))}
        </ul>

        {/* Right: Search + Icons */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ display: "flex", alignItems: "center", background: "var(--light)", borderRadius: 4, padding: "8px 14px", gap: 8 }}>
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="What are you looking for?"
              style={{ background: "transparent", border: "none", fontSize: 13, width: 180 }}
            />
            <span style={{ cursor: "pointer", fontSize: 16 }}>🔍</span>
          </div>

          {/* Wishlist */}
          <button onClick={() => setPage("wishlist")} style={{ background: "none", position: "relative" }}>
            <span style={{ fontSize: 22 }}>🤍</span>
            {wishlist.length > 0 && (
              <span style={{ position: "absolute", top: -6, right: -6, background: "var(--red)", color: "#fff", borderRadius: "50%", width: 18, height: 18, fontSize: 10, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 }}>
                {wishlist.length}
              </span>
            )}
          </button>

          {/* Cart */}
          <button onClick={() => setPage("cart")} style={{ background: "none", position: "relative" }}>
            <span style={{ fontSize: 22 }}>🛒</span>
            {cart.length > 0 && (
              <span style={{ position: "absolute", top: -6, right: -6, background: "var(--red)", color: "#fff", borderRadius: "50%", width: 18, height: 18, fontSize: 10, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 }}>
                {cart.reduce((s, i) => s + i.qty, 0)}
              </span>
            )}
          </button>

          {/* Account */}
          <button onClick={() => setPage("account")} style={{ background: "none" }}>
            <span style={{ fontSize: 22 }}>👤</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
