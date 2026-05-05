// ==================== FIREBASE SERVICE ====================
// Barcha ma'lumotlarni Base64 formatda Firebase ga yuklash

import { db } from "./config";
import {
  collection,
  doc,
  setDoc,
  getDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  serverTimestamp,
} from "firebase/firestore";

// ── Yordamchi: har qanday obyektni Base64 ga aylantirish ──
export const toBase64 = (data) => {
  const json = JSON.stringify(data);
  return btoa(unescape(encodeURIComponent(json)));
};

// ── Yordamchi: Base64 ni oddiy obyektga qaytarish ──
export const fromBase64 = (base64) => {
  try {
    const json = decodeURIComponent(escape(atob(base64)));
    return JSON.parse(json);
  } catch {
    return null;
  }
};

// ── Firestore ga Base64 wrapped doc yozish ──
const writeDoc = async (collectionName, id, data) => {
  const encoded = toBase64(data);
  await setDoc(doc(db, collectionName, id), {
    payload: encoded,           // Base64 ma'lumot
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
};

// ── Firestore dan Base64 doc o'qish ──
const readDoc = async (collectionName, id) => {
  const snap = await getDoc(doc(db, collectionName, id));
  if (!snap.exists()) return null;
  return fromBase64(snap.data().payload);
};

// ── Barcha collectionni o'qish ──
const readCollection = async (collectionName) => {
  const snap = await getDocs(collection(db, collectionName));
  return snap.docs.map((d) => fromBase64(d.data().payload)).filter(Boolean);
};

// =====================================================
// PRODUCTS
// =====================================================
export const uploadProducts = async (products) => {
  const promises = products.map((p) =>
    writeDoc("products", String(p.id), p)
  );
  await Promise.all(promises);
  console.log("✅ Products Firebase ga yuklandi (Base64)");
};

export const fetchProducts = () => readCollection("products");

// =====================================================
// CART
// =====================================================
export const saveCart = async (userId, cartItems) => {
  await writeDoc("carts", userId, { userId, items: cartItems });
};

export const fetchCart = (userId) => readDoc("carts", userId);

// =====================================================
// WISHLIST
// =====================================================
export const saveWishlist = async (userId, wishlistItems) => {
  await writeDoc("wishlists", userId, { userId, items: wishlistItems });
};

export const fetchWishlist = (userId) => readDoc("wishlists", userId);

// =====================================================
// ORDERS
// =====================================================
export const saveOrder = async (order) => {
  const orderId = `order_${Date.now()}`;
  await writeDoc("orders", orderId, { ...order, orderId });
  return orderId;
};

export const fetchOrders = (userId) => {
  // Barcha ordersni olib, userId bo'yicha filter qilish
  return readCollection("orders").then((orders) =>
    orders.filter((o) => o.userId === userId)
  );
};

// =====================================================
// USERS / PROFILES
// =====================================================
export const saveUserProfile = async (userId, profileData) => {
  await writeDoc("users", userId, { ...profileData, userId });
};

export const fetchUserProfile = (userId) => readDoc("users", userId);

// =====================================================
// CONTACT MESSAGES
// =====================================================
export const saveContactMessage = async (formData) => {
  const id = `msg_${Date.now()}`;
  await writeDoc("contacts", id, { ...formData, id });
  return id;
};

// =====================================================
// CATEGORIES
// =====================================================
export const uploadCategories = async (categories) => {
  const promises = categories.map((c, i) =>
    writeDoc("categories", String(i), c)
  );
  await Promise.all(promises);
};

export const fetchCategories = () => readCollection("categories");
