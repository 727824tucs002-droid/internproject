import React from 'react';
import { Heart, ArrowRight } from 'lucide-react';
import ProductCard from '../components/ProductCard';

const Wishlist = ({
  wishlist,
  onNavigate,
  onAddToCart,
  onToggleWishlist
}) => {
  return (
    <div className="pt-32 pb-24 text-luxury-ivory min-h-[80vh]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] uppercase tracking-ultra text-luxury-gold font-sans font-light">
            My Curations
          </span>
          <h1 className="text-4xl md:text-5xl font-serif font-light uppercase tracking-wider mt-2 mb-4">
            Private Wishlist
          </h1>
          <div className="w-12 h-[1px] bg-luxury-gold/40 mx-auto" />
        </div>

        {wishlist.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {wishlist.map((prod) => (
              <ProductCard
                key={prod.id}
                product={prod}
                onNavigate={onNavigate}
                onAddToCart={onAddToCart}
                onToggleWishlist={onToggleWishlist}
                isWishlisted={true}
              />
            ))}
          </div>
        ) : (
          <div className="py-24 text-center border border-dashed border-luxury-gold/15 rounded-sm max-w-lg mx-auto">
            <Heart size={40} className="mx-auto text-luxury-gold/60 mb-4 stroke-[1.2]" />
            <p className="text-sm font-sans font-light text-luxury-ivory/60 tracking-wider">
              Your wishlist board is currently empty.
            </p>
            <button
              onClick={() => onNavigate("product-list")}
              className="btn-luxury-solid px-8 py-3 text-xs uppercase tracking-widest font-sans font-medium mt-6"
            >
              Discover Fine Jewelry
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;
