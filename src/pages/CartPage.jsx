import { useEffect } from "react";
import { Breadcrumb } from "../components/UI";
import { saveCart } from "../firebase/firebaseService";

// ==================== CART PAGE ====================
const CartPage = ({ cart, setCart, setPage }) => {
  const USER_ID = "guest_user"; // Real auth bo'lsa auth.currentUser.uid ishlatiladi

  // Cart o'zgarganda Firebase ga saqlash
  useEffect(() => {
    if (cart.length >= 0) {
      saveCart(USER_ID, cart).catch(console.error);
    }
  }, [cart]);

  const updateQty = (id, qty) => {
    if (qty <= 0) setCart(cart.filter(i => i.id !== id));
    else setCart(cart.map(i => i.id === id ? { ...i, qty } : i));
  };

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <div className="page">
      <div className="container" style={{ padding: "40px 24px" }}>
        <Breadcrumb items={["Home", "Cart"]} />
        <h1 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 28, marginBottom: 32 }}>Shopping Cart</h1>

        {cart.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 0" }}>
            <div style={{ fontSize: 80, marginBottom: 20 }}>🛒</div>
            <h2 style={{ marginBottom: 12 }}>Your cart is empty</h2>
            <p style={{ color: "var(--gray)", marginBottom: 24 }}>Add products to your cart to get started</p>
            <button className="btn-primary" onClick={() => setPage("products")}>Shop Now</button>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 40 }}>
            {/* Cart Items */}
            <div>
              <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 16, padding: "12px 0", borderBottom: "1px solid var(--border)", fontWeight: 600, fontSize: 14, color: "var(--gray)" }}>
                <span>Product</span><span>Price</span><span>Quantity</span><span>Subtotal</span>
              </div>

              {cart.map(item => (
                <div key={item.id} style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 16, padding: "20px 0", borderBottom: "1px solid var(--border)", alignItems: "center" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                    <button onClick={() => updateQty(item.id, 0)} style={{ color: "var(--red)", background: "none", fontSize: 18, fontWeight: 700 }}>×</button>
                    <div style={{ width: 60, height: 60, background: "var(--light)", borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32 }}>{item.img}</div>
                    <span style={{ fontSize: 14, fontWeight: 500 }}>{item.name}</span>
                  </div>
                  <span style={{ fontSize: 14 }}>${item.price}</span>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <button onClick={() => updateQty(item.id, item.qty - 1)} style={{ width: 32, height: 32, border: "1px solid var(--border)", borderRadius: 4, background: "#fff", fontWeight: 700 }}>-</button>
                    <span style={{ width: 32, textAlign: "center", fontSize: 14 }}>{String(item.qty).padStart(2, "0")}</span>
                    <button onClick={() => updateQty(item.id, item.qty + 1)} style={{ width: 32, height: 32, border: "1px solid var(--border)", borderRadius: 4, background: "#fff", fontWeight: 700 }}>+</button>
                  </div>
                  <span style={{ fontWeight: 600 }}>${item.price * item.qty}</span>
                </div>
              ))}

              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 24 }}>
                <button className="btn-outline" onClick={() => setPage("products")}>Return To Shop</button>
                <button className="btn-outline">Update Cart</button>
              </div>
            </div>

            {/* Coupon + Totals */}
            <div>
              <div style={{ display: "flex", gap: 12, marginBottom: 32 }}>
                <input placeholder="Coupon Code" style={{ flex: 1, padding: "12px 16px", border: "1px solid var(--border)", borderRadius: 4, fontSize: 13 }} />
                <button className="btn-primary" style={{ whiteSpace: "nowrap" }}>Apply Coupon</button>
              </div>

              <div style={{ border: "1px solid var(--border)", borderRadius: 4, padding: 24 }}>
                <h3 style={{ fontWeight: 700, fontSize: 18, marginBottom: 20 }}>Cart Total</h3>
                {[
                  { label: "Subtotal", val: `$${subtotal}` },
                  { label: "Shipping", val: "Free" },
                  { label: "Total", val: `$${subtotal}` }
                ].map((row, i) => (
                  <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", borderBottom: i < 2 ? "1px solid var(--border)" : "none", fontWeight: i === 2 ? 700 : 400 }}>
                    <span>{row.label}</span><span>{row.val}</span>
                  </div>
                ))}
                <button className="btn-primary" onClick={() => setPage("checkout")} style={{ width: "100%", marginTop: 20, textAlign: "center" }}>
                  Proceed to checkout
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;
