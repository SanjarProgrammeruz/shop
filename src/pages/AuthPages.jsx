import { useState } from "react";
import { saveUserProfile } from "../firebase/firebaseService";

// ==================== LOGIN PAGE ====================
export const LoginPage = ({ setPage }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    // Firebase Auth integratsiyasi bu yerda bo'ladi
    // Hozircha demo uchun oddiy navigate
    setPage("home");
  };

  return (
    <div className="page">
      <div className="container" style={{ padding: "40px 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", minHeight: "70vh", alignItems: "center", gap: 80 }}>
          <div style={{ background: "#dce8f0", borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 200, minHeight: 500 }}>
            🛒
          </div>
          <div style={{ maxWidth: 380 }}>
            <h2 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 32, marginBottom: 8 }}>Log in to Exclusive</h2>
            <p style={{ color: "var(--gray)", marginBottom: 32 }}>Enter your details below</p>

            <input type="email" placeholder="Email or Phone Number" value={email} onChange={e => setEmail(e.target.value)}
              style={{ width: "100%", padding: "12px 0", border: "none", borderBottom: "1px solid var(--border)", fontSize: 14, marginBottom: 28, display: "block" }} />
            <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)}
              style={{ width: "100%", padding: "12px 0", border: "none", borderBottom: "1px solid var(--border)", fontSize: 14, marginBottom: 32, display: "block" }} />

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <button className="btn-primary" onClick={handleLogin}>Log In</button>
              <span style={{ color: "var(--red)", fontSize: 14, cursor: "pointer" }}>Forget Password?</span>
            </div>

            <p style={{ textAlign: "center", marginTop: 32, fontSize: 14, color: "var(--gray)" }}>
              Don't have an account?{" "}
              <span onClick={() => setPage("signup")} style={{ color: "var(--red)", cursor: "pointer", textDecoration: "underline" }}>Sign Up</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

// ==================== SIGNUP PAGE ====================
export const SignupPage = ({ setPage }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    if (!name || !email || !password) {
      alert("Please fill in all fields!");
      return;
    }
    setLoading(true);
    try {
      // Foydalanuvchi profilini Firebase ga Base64 formatda saqlash
      const userId = `user_${Date.now()}`;
      await saveUserProfile(userId, { name, email, createdAt: new Date().toISOString() });
      setPage("home");
    } catch (err) {
      console.error("Signup xatosi:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="container" style={{ padding: "40px 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", minHeight: "70vh", alignItems: "center", gap: 80 }}>
          <div style={{ background: "#dce8f0", borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 200, minHeight: 500 }}>
            🛍️
          </div>
          <div style={{ maxWidth: 380 }}>
            <h2 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 32, marginBottom: 8 }}>Create an account</h2>
            <p style={{ color: "var(--gray)", marginBottom: 32 }}>Enter your details below</p>

            {[
              { ph: "Name", val: name, set: setName, type: "text" },
              { ph: "Email or Phone Number", val: email, set: setEmail, type: "email" },
              { ph: "Password", val: password, set: setPassword, type: "password" },
            ].map(f => (
              <input key={f.ph} type={f.type} placeholder={f.ph} value={f.val} onChange={e => f.set(e.target.value)}
                style={{ width: "100%", padding: "12px 0", border: "none", borderBottom: "1px solid var(--border)", fontSize: 14, marginBottom: 24, display: "block" }} />
            ))}

            <button className="btn-primary" style={{ width: "100%", marginBottom: 16, opacity: loading ? 0.7 : 1 }} onClick={handleSignup} disabled={loading}>
              {loading ? "Creating..." : "Create Account"}
            </button>
            <button style={{ width: "100%", border: "1px solid var(--border)", borderRadius: 4, padding: "12px 0", fontSize: 14, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
              <span style={{ fontSize: 18 }}>G</span> Sign up with Google
            </button>

            <p style={{ textAlign: "center", marginTop: 24, fontSize: 14, color: "var(--gray)" }}>
              Already have account?{" "}
              <span onClick={() => setPage("login")} style={{ color: "var(--red)", cursor: "pointer", textDecoration: "underline" }}>Log in</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
