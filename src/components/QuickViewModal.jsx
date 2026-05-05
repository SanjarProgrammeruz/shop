import { Stars } from "./UI";

// ==================== QUICK VIEW MODAL ====================
const QuickViewModal = ({ product, onClose, onAddToCart, onWishlist, wishlist }) => {
  if (!product) return null;

  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 1000,
      display: "flex", alignItems: "center", justifyContent: "center", padding: 24
    }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{
        background: "#fff", borderRadius: 8, padding: 40, maxWidth: 700, width: "100%",
        display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, position: "relative"
      }}>
        <button onClick={onClose} style={{ position: "absolute", top: 16, right: 16, background: "none", fontSize: 24, color: "var(--gray)" }}>×</button>

        <div style={{ background: "var(--light)", borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 140, minHeight: 280 }}>
          {product.img}
        </div>

        <div>
          <h2 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 20, marginBottom: 12 }}>{product.name}</h2>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
            <Stars rating={product.rating} />
            <span style={{ color: "var(--gray)", fontSize: 12 }}>({product.reviews})</span>
          </div>
          <div style={{ fontSize: 24, fontWeight: 700, marginBottom: 16, color: "var(--red)" }}>${product.price}</div>
          {product.oldPrice && <div style={{ color: "#999", textDecoration: "line-through", marginBottom: 16 }}>${product.oldPrice}</div>}
          <p style={{ color: "var(--gray)", fontSize: 13, lineHeight: 1.6, marginBottom: 24 }}>
            High quality product with premium materials. Excellent for everyday use.
          </p>
          <div style={{ display: "flex", gap: 12 }}>
            <button className="btn-primary" onClick={() => { onAddToCart(product); onClose(); }}>Add To Cart</button>
            <button onClick={() => onWishlist(product)} style={{ width: 44, height: 44, border: "1px solid var(--border)", borderRadius: 4, background: "#fff", fontSize: 20 }}>
              {wishlist.some(w => w.id === product.id) ? "❤️" : "🤍"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickViewModal;
