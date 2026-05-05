import { useState } from "react";
import { PRODUCTS } from "../data/products";
import ProductCard from "../components/ProductCard";

// ==================== PRODUCTS PAGE ====================
const ProductsPage = ({ onAddToCart, onWishlist, onView, wishlist, category, setCategory }) => {
  const [sort, setSort] = useState("default");
  const [filter, setFilter] = useState(category || "All");
  const cats = ["All", "Electronics", "Fashion", "Furniture", "Gaming", "Grocery"];

  const filtered = filter === "All" ? PRODUCTS : PRODUCTS.filter(p => p.category === filter);
  const sorted = [...filtered].sort((a, b) =>
    sort === "price-asc" ? a.price - b.price :
    sort === "price-desc" ? b.price - a.price :
    sort === "rating" ? b.rating - a.rating : 0
  );

  return (
    <div className="page">
      <div className="container" style={{ padding: "40px 24px" }}>
        <h1 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 32, marginBottom: 32 }}>All Products</h1>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32, flexWrap: "wrap", gap: 16 }}>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {cats.map(c => (
              <button key={c} onClick={() => setFilter(c)} style={{
                padding: "8px 18px", borderRadius: 4, border: "1px solid var(--border)",
                background: filter === c ? "var(--red)" : "#fff", color: filter === c ? "#fff" : "var(--dark)",
                fontWeight: 500, fontSize: 13, transition: "all 0.2s"
              }}>{c}</button>
            ))}
          </div>
          <select value={sort} onChange={e => setSort(e.target.value)} style={{ padding: "8px 16px", border: "1px solid var(--border)", borderRadius: 4, fontSize: 13 }}>
            <option value="default">Default</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Best Rated</option>
          </select>
        </div>

        <div className="product-grid">
          {sorted.map(p => (
            <ProductCard key={p.id} product={p} onAddToCart={onAddToCart} onWishlist={onWishlist} onView={onView} wishlisted={wishlist.some(w => w.id === p.id)} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;
