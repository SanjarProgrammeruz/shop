import { useState, useEffect } from "react";
import { globalStyle } from "./utils/styles";
import { PRODUCTS, CATEGORIES } from "./data/products";
import { uploadProducts, uploadCategories } from "./firebase/firebaseService";

// Layout components
import { AnnouncementBar } from "./components/Navbar";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import QuickViewModal from "./components/QuickViewModal";
import { Toast } from "./components/UI";

// Pages
import HomePage from "./pages/HomePage";
import ProductsPage from "./pages/ProductsPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import WishlistPage from "./pages/WishlistPage";
import { LoginPage, SignupPage } from "./pages/AuthPages";
import { AccountPage, AboutPage, ContactPage, NotFoundPage } from "./pages/OtherPages";

// ==================== MAIN APP ====================
export default function App() {
  const [page, setPage] = useState("home");
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [quickView, setQuickView] = useState(null);
  const [toast, setToast] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(PRODUCTS[0]);
  const [category, setCategory] = useState("All");

  // ── Ilk yuklanishda barcha ma'lumotlarni Firebase ga yuklash ──
  useEffect(() => {
    const seedFirebase = async () => {
      try {
        await uploadProducts(PRODUCTS);
        await uploadCategories(CATEGORIES);
        console.log("🔥 Firebase seed completed (Base64 format)");
      } catch (err) {
        console.warn("Firebase seed failed (check config):", err.message);
      }
    };
    seedFirebase();
  }, []);

  const showToast = (msg) => setToast(msg);

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + (product.qty || 1) } : i);
      return [...prev, { ...product, qty: product.qty || 1 }];
    });
    showToast(`${product.name} added to cart!`);
  };

  const toggleWishlist = (product) => {
    const exists = wishlist.some(w => w.id === product.id);
    if (exists) {
      setWishlist(wishlist.filter(w => w.id !== product.id));
      showToast("Removed from wishlist");
    } else {
      setWishlist([...wishlist, product]);
      showToast(`${product.name} added to wishlist!`);
    }
  };

  const navigateToProduct = (product) => {
    setSelectedProduct(product);
    handleSetPage("product");
  };

  const handleSetPage = (p) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSetCategory = (c) => {
    setCategory(c);
    setPage("products");
  };

  const renderPage = () => {
    const props = { onAddToCart: addToCart, onWishlist: toggleWishlist, wishlist, setPage: handleSetPage };
    switch (page) {
      case "home":       return <HomePage {...props} onView={navigateToProduct} setCategory={handleSetCategory} />;
      case "products":   return <ProductsPage {...props} onView={navigateToProduct} category={category} setCategory={setCategory} />;
      case "product":    return <ProductDetailPage product={selectedProduct} {...props} onView={navigateToProduct} />;
      case "cart":       return <CartPage cart={cart} setCart={setCart} setPage={handleSetPage} />;
      case "checkout":   return <CheckoutPage cart={cart} setCart={setCart} setPage={handleSetPage} />;
      case "wishlist":   return <WishlistPage wishlist={wishlist} setWishlist={setWishlist} onAddToCart={addToCart} setPage={handleSetPage} />;
      case "login":      return <LoginPage setPage={handleSetPage} />;
      case "signup":     return <SignupPage setPage={handleSetPage} />;
      case "account":    return <AccountPage setPage={handleSetPage} />;
      case "about":      return <AboutPage />;
      case "contact":    return <ContactPage />;
      default:           return <NotFoundPage setPage={handleSetPage} />;
    }
  };

  return (
    <>
      <style>{globalStyle}</style>
      <AnnouncementBar />
      <Navbar page={page} setPage={handleSetPage} cart={cart} wishlist={wishlist} />
      {renderPage()}
      <Footer setPage={handleSetPage} />
      {quickView && (
        <QuickViewModal
          product={quickView}
          onClose={() => setQuickView(null)}
          onAddToCart={addToCart}
          onWishlist={toggleWishlist}
          wishlist={wishlist}
        />
      )}
      <Toast msg={toast} onClose={() => setToast("")} />
    </>
  );
}
