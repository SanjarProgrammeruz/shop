import { useState } from "react";
import { PRODUCTS } from "../data/products";
import { Stars } from "../components/UI";
import { Breadcrumb } from "../components/UI";
import ProductCard from "../components/ProductCard";

// ==================== PRODUCT DETAIL PAGE ====================
const ProductDetailPage = ({ product, onAddToCart, onWishlist, wishlist, setPage }) => {
  const [qty, setQty] = useState(1);
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState("M");
  const [activeImg, setActiveImg] = useState(0);

  const related = PRODUCTS.filter(p => p.id !== product.id && p.category === product.category).slice(0, 4);
  const sizes = ["XS", "S", "M", "L", "XL"];
  const imgs = [product.img, product.img, product.img, product.img];

  return (
    <div className="page">
      <div className="container" style={{ padding: "24px" }}>
        <Breadcrumb items={["Account", "Gaming", product.name]} />

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, margin: "24px 0 60px" }}>
          {/* Images */}
          <div style={{ display: "flex", gap: 16 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {imgs.map((img, i) => (
                <div key={i} onClick={() => setActiveImg(i)} style={{
                  width: 80, height: 80, background: i === activeImg ? "var(--light)" : "#f9f9f9",
                  border: `2px solid ${i === activeImg ? "var(--red)" : "var(--border)"}`,
                  borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 36, cursor: "pointer"
                }}>{img}</div>
              ))}
            </div>
            <div style={{ flex: 1, background: "var(--light)", borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 180 }}>
              {product.img}
            </div>
          </div>

          {/* Details */}
          <div>
            <h1 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 24, marginBottom: 12 }}>{product.name}</h1>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
              <Stars rating={product.rating} />
              <span style={{ color: "var(--gray)", fontSize: 13 }}>({product.reviews} Reviews)</span>
              <span style={{ color: "#ccc" }}>|</span>
              <span style={{ color: "#00a86b", fontWeight: 500, fontSize: 13 }}>In Stock</span>
            </div>
            <div style={{ fontSize: 28, fontWeight: 700, marginBottom: 20 }}>${product.price}.00</div>
            <p style={{ color: "var(--gray)", fontSize: 14, lineHeight: 1.6, marginBottom: 24, paddingBottom: 24, borderBottom: "1px solid var(--border)" }}>
              PlayStation 5 Controller Skin High quality vinyl with air channel adhesive for easy bubble free install & mess free removal Pressure sensitive.
            </p>

            {/* Colors */}
            {product.colors.length > 0 && (
              <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
                <span style={{ fontWeight: 600, fontSize: 14 }}>Colours:</span>
                {product.colors.map((c, i) => (
                  <div key={i} onClick={() => setSelectedColor(i)} style={{
                    width: 20, height: 20, borderRadius: "50%", background: c,
                    border: `3px solid ${selectedColor === i ? "var(--dark)" : "transparent"}`,
                    cursor: "pointer", outline: `2px solid ${selectedColor === i ? "var(--dark)" : "transparent"}`
                  }} />
                ))}
              </div>
            )}

            {/* Sizes */}
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
              <span style={{ fontWeight: 600, fontSize: 14 }}>Size:</span>
              {sizes.map(s => (
                <button key={s} onClick={() => setSelectedSize(s)} style={{
                  width: 40, height: 40, borderRadius: 4, border: `1px solid var(--border)`,
                  background: selectedSize === s ? "var(--red)" : "#fff",
                  color: selectedSize === s ? "#fff" : "var(--dark)", fontWeight: 600, fontSize: 13
                }}>{s}</button>
              ))}
            </div>

            {/* Qty + Buy */}
            <div style={{ display: "flex", gap: 16, alignItems: "center", marginBottom: 32 }}>
              <div style={{ display: "flex", alignItems: "center", border: "1px solid var(--border)", borderRadius: 4, overflow: "hidden" }}>
                <button onClick={() => setQty(Math.max(1, qty - 1))} style={{ background: "#f5f5f5", width: 44, height: 44, fontSize: 20, fontWeight: 700 }}>−</button>
                <span style={{ width: 48, textAlign: "center", fontWeight: 600, fontSize: 15 }}>{qty}</span>
                <button onClick={() => setQty(qty + 1)} style={{ background: "var(--red)", color: "#fff", width: 44, height: 44, fontSize: 20, fontWeight: 700 }}>+</button>
              </div>
              <button className="btn-primary" onClick={() => onAddToCart({ ...product, qty })} style={{ flex: 1 }}>Buy Now</button>
              <button onClick={() => onWishlist(product)} style={{ width: 48, height: 48, border: "1px solid var(--border)", borderRadius: 4, background: "#fff", fontSize: 20 }}>
                {wishlist.some(w => w.id === product.id) ? "❤️" : "🤍"}
              </button>
            </div>

            {/* Delivery Info */}
            <div style={{ border: "1px solid var(--border)", borderRadius: 4, overflow: "hidden" }}>
              {[
                { icon: "🚚", title: "Free Delivery", desc: "Enter your postal code for Delivery Availability" },
                { icon: "🔄", title: "Return Delivery", desc: "Free 30 Days Delivery Returns. Details" }
              ].map((item, i) => (
                <div key={i} style={{ display: "flex", gap: 16, padding: "16px 20px", borderTop: i > 0 ? "1px solid var(--border)" : "none" }}>
                  <span style={{ fontSize: 24 }}>{item.icon}</span>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>{item.title}</div>
                    <div style={{ fontSize: 12, color: "var(--gray)" }}>{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <>
            <div className="section-label"><span>Related Item</span></div>
            <div className="product-grid" style={{ marginTop: 24 }}>
              {related.map(p => (
                <ProductCard key={p.id} product={p} onAddToCart={onAddToCart} onWishlist={onWishlist} onView={() => {}} wishlisted={wishlist.some(w => w.id === p.id)} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ProductDetailPage;
