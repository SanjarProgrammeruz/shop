// ==================== FOOTER ====================
const Footer = ({ setPage }) => (
  <footer style={{ background: "#000", color: "#fff", padding: "60px 0 32px" }}>
    <div className="container">
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 40, marginBottom: 48 }}>
        {/* Brand */}
        <div>
          <div style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 800, fontSize: 22, marginBottom: 16 }}>Exclusive</div>
          <div style={{ fontWeight: 600, marginBottom: 12, fontSize: 14 }}>Subscribe</div>
          <p style={{ fontSize: 12, color: "#ccc", marginBottom: 16 }}>Get 10% off your first order</p>
          <div style={{ display: "flex", border: "1px solid #fff", borderRadius: 4, overflow: "hidden" }}>
            <input placeholder="Enter your email" style={{ background: "transparent", border: "none", padding: "10px 12px", flex: 1, color: "#fff", fontSize: 12 }} />
            <button style={{ background: "none", color: "#fff", padding: "0 12px", fontSize: 18 }}>→</button>
          </div>
        </div>

        {/* Support */}
        <div>
          <div style={{ fontWeight: 700, marginBottom: 20, fontSize: 16 }}>Support</div>
          {["111 Bijoy sarani, Dhaka, DH 1515, Bangladesh.", "exclusive@gmail.com", "+88015-88888-9999"].map(l => (
            <p key={l} style={{ fontSize: 13, color: "#ccc", marginBottom: 10, lineHeight: 1.5 }}>{l}</p>
          ))}
        </div>

        {/* Account */}
        <div>
          <div style={{ fontWeight: 700, marginBottom: 20, fontSize: 16 }}>Account</div>
          {["My Account", "Login / Register", "Cart", "Wishlist", "Shop"].map(l => (
            <p key={l} style={{ fontSize: 13, color: "#ccc", marginBottom: 10, cursor: "pointer" }}
              onMouseEnter={e => e.target.style.color = "#fff"}
              onMouseLeave={e => e.target.style.color = "#ccc"}
            >{l}</p>
          ))}
        </div>

        {/* Quick Link */}
        <div>
          <div style={{ fontWeight: 700, marginBottom: 20, fontSize: 16 }}>Quick Link</div>
          {["Privacy Policy", "Terms Of Use", "FAQ", "Contact"].map(l => (
            <p key={l} onClick={() => l === "Contact" && setPage("contact")} style={{ fontSize: 13, color: "#ccc", marginBottom: 10, cursor: "pointer" }}
              onMouseEnter={e => e.target.style.color = "#fff"}
              onMouseLeave={e => e.target.style.color = "#ccc"}
            >{l}</p>
          ))}
        </div>

        {/* Download App */}
        <div>
          <div style={{ fontWeight: 700, marginBottom: 16, fontSize: 16 }}>Download App</div>
          <p style={{ fontSize: 11, color: "#ccc", marginBottom: 12 }}>Save $3 with App New User Only</p>
          <div style={{ display: "flex", gap: 12, marginBottom: 20 }}>
            <div style={{ width: 64, height: 64, background: "#fff", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, color: "#000", textAlign: "center", padding: 4 }}>QR Code</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <div style={{ background: "#fff", color: "#000", borderRadius: 4, padding: "6px 12px", fontSize: 11, fontWeight: 700 }}>📱 App Store</div>
              <div style={{ background: "#fff", color: "#000", borderRadius: 4, padding: "6px 12px", fontSize: 11, fontWeight: 700 }}>▶ Google Play</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 12 }}>
            {["f", "𝕏", "📸", "in"].map(s => (
              <div key={s} style={{ width: 32, height: 32, border: "1px solid #555", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, cursor: "pointer" }}>{s}</div>
            ))}
          </div>
        </div>
      </div>
      <div style={{ borderTop: "1px solid #333", paddingTop: 20, textAlign: "center", color: "#555", fontSize: 12 }}>
        © Copyright Exclusive 2024. All right reserved
      </div>
    </div>
  </footer>
);

export default Footer;
