import { useState } from "react";
import { Breadcrumb } from "../components/UI";
import { ServiceFeatures } from "../components/HomeSections";
import { saveContactMessage, saveUserProfile } from "../firebase/firebaseService";

// ==================== ACCOUNT PAGE ====================
export const AccountPage = ({ setPage }) => {
  const [activeTab, setActiveTab] = useState("profile");
  const [saving, setSaving] = useState(false);

  const tabs = [
    { id: "profile", label: "My Profile" },
    { id: "orders", label: "My Orders" },
    { id: "cancellations", label: "My Cancellations" },
    { id: "reviews", label: "My Reviews" },
    { id: "address", label: "My Address" },
  ];

  const handleSave = async () => {
    setSaving(true);
    try {
      await saveUserProfile("guest_user", {
        firstName: "Md", lastName: "Rimel",
        email: "rimel1111@gmail.com", address: "Kingston, 5236, United State",
        updatedAt: new Date().toISOString(),
      });
      alert("Profile saved to Firebase!");
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="page">
      <div className="container" style={{ padding: "40px 24px" }}>
        <Breadcrumb items={["Home", "My Account"]} />
        <div style={{ display: "grid", gridTemplateColumns: "240px 1fr", gap: 40 }}>
          {/* Sidebar */}
          <div>
            <div style={{ marginBottom: 24 }}>
              <div style={{ fontWeight: 700, marginBottom: 16, fontSize: 15 }}>Manage My Account</div>
              {tabs.map(t => (
                <div key={t.id} onClick={() => setActiveTab(t.id)} style={{
                  padding: "10px 16px", cursor: "pointer", fontSize: 14, borderRadius: 4,
                  color: activeTab === t.id ? "var(--red)" : "var(--gray)", fontWeight: activeTab === t.id ? 600 : 400,
                  background: activeTab === t.id ? "#fff5f5" : "transparent"
                }}>{t.label}</div>
              ))}
            </div>
            <div>
              <div style={{ fontWeight: 700, marginBottom: 16, fontSize: 15 }}>My Orders</div>
              {["Returns", "Cancellations"].map(l => (
                <div key={l} style={{ padding: "10px 16px", color: "var(--gray)", fontSize: 14, cursor: "pointer" }}>{l}</div>
              ))}
            </div>
          </div>

          {/* Content */}
          <div style={{ background: "#fff", borderRadius: 4, padding: 32, boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
            <h2 style={{ color: "var(--red)", fontWeight: 700, fontSize: 18, marginBottom: 32 }}>Edit Your Profile</h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginBottom: 24 }}>
              {[
                { label: "First Name", val: "Md" },
                { label: "Last Name", val: "Rimel" },
                { label: "Email", val: "rimel1111@gmail.com" },
                { label: "Address", val: "Kingston, 5236, United State" },
              ].map(f => (
                <div key={f.label}>
                  <label style={{ display: "block", fontSize: 13, fontWeight: 600, marginBottom: 8 }}>{f.label}</label>
                  <input defaultValue={f.val} style={{ width: "100%", padding: "12px 16px", background: "var(--light)", border: "none", borderRadius: 4, fontSize: 13 }} />
                </div>
              ))}
            </div>
            <div style={{ marginBottom: 32 }}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 600, marginBottom: 8 }}>Password Changes</label>
              {["Current Password", "New Password", "Confirm New Password"].map(ph => (
                <input key={ph} type="password" placeholder={ph} style={{ width: "100%", padding: "12px 16px", background: "var(--light)", border: "none", borderRadius: 4, fontSize: 13, marginBottom: 12, display: "block" }} />
              ))}
            </div>
            <div style={{ display: "flex", justifyContent: "flex-end", gap: 12 }}>
              <button className="btn-outline">Cancel</button>
              <button className="btn-primary" onClick={handleSave} disabled={saving}>{saving ? "Saving..." : "Save Changes"}</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ==================== ABOUT PAGE ====================
export const AboutPage = () => {
  const stats = [
    { val: "10.5k", label: "Sellers active our site" },
    { val: "33k", label: "Monthly Product Sale" },
    { val: "45.5k", label: "Customer active in our site" },
    { val: "25k", label: "Annual gross sale in our site" },
  ];
  const team = [
    { name: "Tom Cruise", role: "Founder & Chairman", img: "👨‍💼" },
    { name: "Emma Watson", role: "Managing Director", img: "👩‍💼" },
    { name: "Will Smith", role: "Product Designer", img: "🧑‍🎨" },
  ];

  return (
    <div className="page">
      <div className="container" style={{ padding: "40px 24px" }}>
        <Breadcrumb items={["Home", "About"]} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center", margin: "40px 0 80px" }}>
          <div>
            <h1 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 800, fontSize: 48, marginBottom: 24, lineHeight: 1.2 }}>Our Story</h1>
            <p style={{ color: "var(--gray)", fontSize: 15, lineHeight: 1.8, marginBottom: 16 }}>
              Launched in 2015, Exclusive is South Asia's premier online shopping marketplace with an active presence in Bangladesh. Supported by wide range of tailored marketing, data and service solutions, Exclusive has 10,500 sellers and 300 brands and serves 3 million customers across the region.
            </p>
            <p style={{ color: "var(--gray)", fontSize: 15, lineHeight: 1.8 }}>
              Exclusive has more than 1 Million products to offer, growing at a very fast. Exclusive offers a diverse assortment in categories ranging from consumer.
            </p>
          </div>
          <div style={{ background: "#f0ede0", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", minHeight: 400, fontSize: 200 }}>🛍️</div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24, margin: "60px 0" }}>
          {stats.map((s, i) => (
            <div key={i} style={{
              border: "1px solid var(--border)", borderRadius: 4, padding: "36px 24px", textAlign: "center",
              background: i === 1 ? "var(--red)" : "#fff", color: i === 1 ? "#fff" : "var(--dark)", transition: "all 0.2s"
            }}
              onMouseEnter={e => { if (i !== 1) { e.currentTarget.style.background = "var(--red)"; e.currentTarget.style.color = "#fff"; }}}
              onMouseLeave={e => { if (i !== 1) { e.currentTarget.style.background = "#fff"; e.currentTarget.style.color = "var(--dark)"; }}}
            >
              <div style={{ fontSize: 36, fontWeight: 800, fontFamily: "'Poppins',sans-serif", marginBottom: 8 }}>{s.val}</div>
              <div style={{ fontSize: 13, opacity: 0.8 }}>{s.label}</div>
            </div>
          ))}
        </div>

        <div style={{ margin: "60px 0" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 32 }}>
            {team.map((m, i) => (
              <div key={i} style={{ textAlign: "center" }}>
                <div style={{ background: "#f0ede0", borderRadius: 4, height: 300, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 120, marginBottom: 20 }}>{m.img}</div>
                <h3 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 18, marginBottom: 6 }}>{m.name}</h3>
                <p style={{ color: "var(--gray)", fontSize: 14 }}>{m.role}</p>
                <div style={{ display: "flex", justifyContent: "center", gap: 12, marginTop: 12 }}>
                  {["𝕏", "📸", "in"].map(s => <span key={s} style={{ cursor: "pointer", fontSize: 16 }}>{s}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
        <ServiceFeatures />
      </div>
    </div>
  );
};

// ==================== CONTACT PAGE ====================
export const ContactPage = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!form.name || !form.email || !form.message) {
      alert("Please fill required fields!");
      return;
    }
    setLoading(true);
    try {
      await saveContactMessage({ ...form, sentAt: new Date().toISOString() });
      setSent(true);
    } catch (err) {
      console.error("Message yuborishda xato:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="container" style={{ padding: "40px 24px" }}>
        <Breadcrumb items={["Home", "Contact"]} />
        <h1 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 32, marginBottom: 48 }}>Contact</h1>
        <div style={{ display: "grid", gridTemplateColumns: "320px 1fr", gap: 40 }}>
          {/* Info */}
          <div style={{ background: "#fff", boxShadow: "0 2px 20px rgba(0,0,0,0.08)", borderRadius: 4, padding: 32 }}>
            {[
              { icon: "📞", title: "Call To Us", lines: ["We are available 24/7, 7 days a week.", "Phone: +8801611112222"] },
              { icon: "✉️", title: "Write To Us", lines: ["Fill out our form and we will contact you within 24 hours.", "Email: customer@exclusive.com", "Emails: support@exclusive.com"] }
            ].map((item, i) => (
              <div key={i} style={{ marginBottom: i === 0 ? 32 : 0, paddingBottom: i === 0 ? 32 : 0, borderBottom: i === 0 ? "1px solid var(--border)" : "none" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                  <div style={{ width: 40, height: 40, background: "var(--red)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>{item.icon}</div>
                  <span style={{ fontWeight: 600 }}>{item.title}</span>
                </div>
                {item.lines.map(l => <p key={l} style={{ fontSize: 13, color: "var(--gray)", marginBottom: 6 }}>{l}</p>)}
              </div>
            ))}
          </div>

          {/* Form */}
          <div style={{ background: "#fff", boxShadow: "0 2px 20px rgba(0,0,0,0.08)", borderRadius: 4, padding: 32 }}>
            {sent ? (
              <div style={{ textAlign: "center", padding: "40px 0" }}>
                <div style={{ fontSize: 60, marginBottom: 16 }}>✅</div>
                <h3 style={{ marginBottom: 8 }}>Message Sent!</h3>
                <p style={{ color: "var(--gray)" }}>We'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, marginBottom: 16 }}>
                  {[{ key: "name", ph: "Your Name *" }, { key: "email", ph: "Your Email *" }, { key: "phone", ph: "Your Phone *" }].map(f => (
                    <input key={f.key} placeholder={f.ph} value={form[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                      style={{ padding: "14px 16px", background: "var(--light)", border: "none", borderRadius: 4, fontSize: 13 }} />
                  ))}
                </div>
                <textarea placeholder="Your Message" rows={8} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
                  style={{ width: "100%", padding: "14px 16px", background: "var(--light)", border: "none", borderRadius: 4, fontSize: 13, resize: "vertical", marginBottom: 24 }} />
                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <button className="btn-primary" onClick={handleSend} disabled={loading}>
                    {loading ? "Sending..." : "Send Message"}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// ==================== 404 PAGE ====================
export const NotFoundPage = ({ setPage }) => (
  <div className="page" style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "70vh" }}>
    <div style={{ textAlign: "center" }}>
      <Breadcrumb items={["Home", "404 Error"]} />
      <h1 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 800, fontSize: 110, color: "var(--dark)", lineHeight: 1 }}>404</h1>
      <h2 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 24, marginBottom: 16 }}>Page Not Found</h2>
      <p style={{ color: "var(--gray)", marginBottom: 32, maxWidth: 400 }}>
        The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
      </p>
      <button className="btn-primary" onClick={() => setPage("home")}>Back to Home Page</button>
    </div>
  </div>
);
