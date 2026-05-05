import { useState } from "react";
import { Breadcrumb } from "../components/UI";
import { saveOrder } from "../firebase/firebaseService";

// ==================== CHECKOUT PAGE ====================
const CheckoutPage = ({ cart, setCart, setPage }) => {
  const [form, setForm] = useState({ firstName: "", company: "", street: "", apt: "", city: "", phone: "", email: "" });
  const [payment, setPayment] = useState("cash");
  const [coupon, setCoupon] = useState("");
  const [ordered, setOrdered] = useState(false);
  const [loading, setLoading] = useState(false);

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);

  const handleOrder = async () => {
    if (!form.firstName || !form.street || !form.city || !form.phone || !form.email) {
      alert("Please fill in all required fields!");
      return;
    }
    setLoading(true);
    try {
      // Orderni Firebase ga Base64 formatda saqlash
      await saveOrder({
        userId: "guest_user",
        form,
        payment,
        coupon,
        items: cart,
        subtotal,
        total: subtotal,
        status: "pending",
        placedAt: new Date().toISOString(),
      });
      setOrdered(true);
      setCart([]);
    } catch (err) {
      console.error("Order saqlashda xato:", err);
      alert("Buyurtma saqlashda xatolik yuz berdi!");
    } finally {
      setLoading(false);
    }
  };

  if (ordered) return (
    <div className="page" style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "60vh" }}>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 100, marginBottom: 20 }}>✅</div>
        <h2 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 28, marginBottom: 12 }}>Order Placed!</h2>
        <p style={{ color: "var(--gray)", marginBottom: 24 }}>Thank you for your purchase. We'll send a confirmation email shortly.</p>
        <button className="btn-primary" onClick={() => setPage("home")}>Back to Home</button>
      </div>
    </div>
  );

  return (
    <div className="page">
      <div className="container" style={{ padding: "40px 24px" }}>
        <Breadcrumb items={["Account", "My Account", "Product", "View Cart", "CheckOut"]} />
        <h1 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 28, marginBottom: 40 }}>Billing Details</h1>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 400px", gap: 60 }}>
          {/* Form */}
          <div>
            {[
              { key: "firstName", label: "First Name*" },
              { key: "company", label: "Company Name" },
              { key: "street", label: "Street Address*" },
              { key: "apt", label: "Apartment, floor, etc. (optional)" },
              { key: "city", label: "Town/City*" },
              { key: "phone", label: "Phone Number*" },
              { key: "email", label: "Email Address*" },
            ].map(f => (
              <div key={f.key} style={{ marginBottom: 24 }}>
                <label style={{ display: "block", fontSize: 13, color: "var(--gray)", marginBottom: 8 }}>{f.label}</label>
                <input
                  value={form[f.key]}
                  onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                  style={{ width: "100%", padding: "12px 16px", border: "none", background: "var(--light)", borderRadius: 4, fontSize: 13 }}
                />
              </div>
            ))}
            <label style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13, cursor: "pointer" }}>
              <input type="checkbox" defaultChecked />
              Save this information for faster check-out next time
            </label>
          </div>

          {/* Order Summary */}
          <div>
            {cart.map(item => (
              <div key={item.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: "1px solid var(--border)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span style={{ fontSize: 28 }}>{item.img}</span>
                  <span style={{ fontSize: 14 }}>{item.name}</span>
                </div>
                <span style={{ fontWeight: 600 }}>${item.price * item.qty}</span>
              </div>
            ))}

            <div style={{ marginTop: 20 }}>
              {[
                { label: "Subtotal", val: `$${subtotal}` },
                { label: "Shipping", val: "Free" },
                { label: "Total", val: `$${subtotal}` }
              ].map((row, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid var(--border)", fontWeight: i === 2 ? 700 : 400 }}>
                  <span>{row.label}</span><span>{row.val}</span>
                </div>
              ))}
            </div>

            {/* Payment */}
            <div style={{ margin: "20px 0" }}>
              {["bank", "cash"].map(type => (
                <label key={type} style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 0", cursor: "pointer", fontSize: 14 }}>
                  <input type="radio" name="payment" value={type} checked={payment === type} onChange={() => setPayment(type)} />
                  {type === "bank" ? "Bank" : "Cash on delivery"}
                  {type === "bank" && <span style={{ marginLeft: 8, fontSize: 20 }}>💳</span>}
                </label>
              ))}
            </div>

            <div style={{ display: "flex", gap: 12, marginBottom: 20 }}>
              <input value={coupon} onChange={e => setCoupon(e.target.value)} placeholder="Coupon Code" style={{ flex: 1, padding: "12px 16px", border: "1px solid var(--border)", borderRadius: 4, fontSize: 13 }} />
              <button className="btn-primary">Apply Coupon</button>
            </div>

            <button
              className="btn-primary"
              onClick={handleOrder}
              disabled={loading}
              style={{ width: "100%", textAlign: "center", opacity: loading ? 0.7 : 1 }}
            >
              {loading ? "Saving..." : "Place Order"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
