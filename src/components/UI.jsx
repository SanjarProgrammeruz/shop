import { useEffect } from "react";

// ==================== STARS ====================
export const Stars = ({ rating, size = 14 }) => {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  return (
    <span style={{ color: "#FFAD33", fontSize: size }}>
      {"★".repeat(full)}{half ? "½" : ""}{"☆".repeat(5 - full - (half ? 1 : 0))}
    </span>
  );
};

// ==================== BADGE ====================
export const Badge = ({ text, style = {} }) =>
  text ? (
    <span style={{
      background: "#DB4444", color: "#fff", fontSize: 11, padding: "2px 8px",
      borderRadius: 4, fontWeight: 700, ...style
    }}>{text}</span>
  ) : null;

// ==================== BREADCRUMB ====================
export const Breadcrumb = ({ items }) => (
  <div style={{ display: "flex", gap: 8, alignItems: "center", padding: "16px 0", fontSize: 13, color: "var(--gray)" }}>
    {items.map((item, i) => (
      <span key={i}>
        {item}
        {i < items.length - 1 && <span style={{ margin: "0 8px" }}>/</span>}
      </span>
    ))}
  </div>
);

// ==================== TOAST ====================
export const Toast = ({ msg, onClose }) => {
  useEffect(() => {
    const t = setTimeout(onClose, 2500);
    return () => clearTimeout(t);
  }, [msg]);

  if (!msg) return null;
  return (
    <div style={{
      position: "fixed", bottom: 24, right: 24, background: "var(--dark)", color: "#fff",
      padding: "14px 20px", borderRadius: 8, fontSize: 14, zIndex: 2000,
      boxShadow: "0 4px 20px rgba(0,0,0,0.2)", display: "flex", alignItems: "center", gap: 10,
    }}>
      ✅ {msg}
    </div>
  );
};
