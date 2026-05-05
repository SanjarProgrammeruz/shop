import { Stars, Badge } from "./UI";

// ==================== PRODUCT CARD ====================
const ProductCard = ({ product, onAddToCart, onWishlist, onView, wishlisted }) => (
  <div className="product-card">
    <div className="product-img">
      {product.badge && <Badge text={product.badge} style={{ position: "absolute", top: 12, left: 12 }} />}
      <div className="product-actions">
        <button className="icon-btn" onClick={() => onWishlist(product)} title="Wishlist">
          {wishlisted ? "❤️" : "🤍"}
        </button>
        <button className="icon-btn" onClick={() => onView(product)} title="Quick view">👁️</button>
      </div>
      <span style={{ fontSize: 72 }}>{product.img}</span>
    </div>
    <button className="add-to-cart" onClick={() => onAddToCart(product)}>Add To Cart</button>
    <div className="product-info">
      <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 6 }}>{product.name}</div>
      <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 6 }}>
        <span style={{ color: "var(--red)", fontWeight: 700 }}>${product.price}</span>
        {product.oldPrice && <span style={{ color: "#999", textDecoration: "line-through", fontSize: 13 }}>${product.oldPrice}</span>}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <Stars rating={product.rating} />
        <span style={{ color: "var(--gray)", fontSize: 12 }}>({product.reviews})</span>
      </div>
    </div>
  </div>
);

export default ProductCard;
