import { useEffect } from "react";
import ProductCard from "../components/ProductCard";
import { saveWishlist } from "../firebase/firebaseService";

// ==================== WISHLIST PAGE ====================
const WishlistPage = ({ wishlist, setWishlist, onAddToCart, setPage }) => {
  const USER_ID = "guest_user";

  useEffect(() => {
    saveWishlist(USER_ID, wishlist).catch(console.error);
  }, [wishlist]);

  const remove = (id) => setWishlist(wishlist.filter(w => w.id !== id));

  return (
    <div className="page">
      <div className="container" style={{ padding: "40px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 40 }}>
          <h1 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 24 }}>Wishlist ({wishlist.length})</h1>
          <button className="btn-outline" onClick={() => { wishlist.forEach(p => onAddToCart(p)); setWishlist([]); }}>Move All To Bag</button>
        </div>

        {wishlist.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 0" }}>
            <div style={{ fontSize: 80, marginBottom: 20 }}>💔</div>
            <h2 style={{ marginBottom: 12 }}>Your wishlist is empty</h2>
            <button className="btn-primary" onClick={() => setPage("products")} style={{ marginTop: 16 }}>Explore Products</button>
          </div>
        ) : (
          <div className="product-grid">
            {wishlist.map(p => (
              <div key={p.id} style={{ position: "relative" }}>
                <button onClick={() => remove(p.id)} style={{ position: "absolute", top: 12, left: 12, background: "var(--red)", color: "#fff", width: 28, height: 28, borderRadius: "50%", zIndex: 2, fontSize: 14, fontWeight: 700 }}>×</button>
                <ProductCard product={p} onAddToCart={onAddToCart} onWishlist={() => remove(p.id)} onView={() => {}} wishlisted={true} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default WishlistPage;
