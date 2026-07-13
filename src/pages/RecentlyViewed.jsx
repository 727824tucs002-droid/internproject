import React, { useState, useEffect } from 'react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

const RecentlyViewed = ({ onNavigate, onAddToCart, onToggleWishlist, wishlist }) => {
  const [recentlyViewed, setRecentlyViewed] = useState([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("aurellise_recently_viewed");
      if (stored) {
        const ids = JSON.parse(stored);
        const items = ids
          .map(id => products.find(p => p.id === id))
          .filter(Boolean);
        setRecentlyViewed(items);
      }
    } catch (e) {
      console.warn("Could not retrieve recently viewed items:", e);
    }
  }, []);

  const handleClearHistory = () => {
    try {
      localStorage.removeItem("aurellise_recently_viewed");
      setRecentlyViewed([]);
    } catch (e) {
      console.warn(e);
    }
  };

  return (
    <div className="pt-32 pb-24 text-luxury-ivory wrapper min-h-[75vh] flex flex-col">
      {/* Page Header */}
      <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
        <span className="text-[10px] uppercase tracking-[0.4em] text-luxury-gold font-sans font-light">
          Your Collection Browsing History
        </span>
        <h1 className="text-3xl md:text-5xl font-serif font-light tracking-wide uppercase">
          Recently Viewed
        </h1>
        <div className="w-12 h-[1px] bg-luxury-gold/40 mx-auto my-4" />
        {recentlyViewed.length > 0 && (
          <button
            onClick={handleClearHistory}
            className="text-[10px] uppercase tracking-[0.25em] text-luxury-ivory/50 hover:text-luxury-gold transition-colors duration-300 font-sans font-light"
          >
            Clear History
          </button>
        )}
      </div>

      {recentlyViewed.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {recentlyViewed.map((prod) => (
            <ProductCard
              key={prod.id}
              product={prod}
              onNavigate={onNavigate}
              onAddToCart={onAddToCart}
              onToggleWishlist={onToggleWishlist}
              isWishlisted={wishlist.some((w) => w.id === prod.id)}
            />
          ))}
        </div>
      ) : (
        <div className="flex-grow flex flex-col items-center justify-center py-20 space-y-4">
          <p className="text-base md:text-lg font-serif font-light italic tracking-widest text-luxury-ivory/50">
            "Your curated history awaits."
          </p>
          <button
            onClick={() => onNavigate("product-list")}
            className="btn-luxury-outline px-8 py-3 text-[10px] uppercase tracking-widest font-sans font-light mt-4 luxury-interactive"
          >
            Explore Creations
          </button>
        </div>
      )}
    </div>
  );
};

export default RecentlyViewed;
