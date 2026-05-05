import { Sidebar, HeroBanner, FlashSales, CategoriesSection, BestSelling, PromoBanner, ExploreProducts, NewArrival, ServiceFeatures } from "../components/HomeSections";

// ==================== HOME PAGE ====================
const HomePage = ({ onAddToCart, onWishlist, onView, wishlist, setPage, setCategory }) => (
  <div className="page">
    <div className="container">
      <div style={{ display: "flex", gap: 40, padding: "32px 0" }}>
        <Sidebar setPage={setPage} setCategory={setCategory} />
        <div style={{ flex: 1 }}>
          <HeroBanner />
        </div>
      </div>
    </div>
    <div className="container">
      <FlashSales onAddToCart={onAddToCart} onWishlist={onWishlist} onView={onView} wishlist={wishlist} setPage={setPage} />
      <div style={{ borderTop: "1px solid var(--border)" }} />
      <CategoriesSection />
      <div style={{ borderTop: "1px solid var(--border)" }} />
      <BestSelling onAddToCart={onAddToCart} onWishlist={onWishlist} onView={onView} wishlist={wishlist} setPage={setPage} />
      <PromoBanner />
      <ExploreProducts onAddToCart={onAddToCart} onWishlist={onWishlist} onView={onView} wishlist={wishlist} setPage={setPage} />
      <NewArrival setPage={setPage} />
      <ServiceFeatures />
    </div>
  </div>
);

export default HomePage;
