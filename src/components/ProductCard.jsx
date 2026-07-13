import React, { useState } from 'react';
import { Heart, ShoppingBag, Eye } from 'lucide-react';
import { handleImageError } from '../data/products';

const ProductCard = ({
  product,
  onNavigate,
  onAddToCart,
  onToggleWishlist,
  isWishlisted
}) => {
  const [hovered, setHovered] = useState(false);

  // Get primary image directly from the model
  const primaryImage = product.image;

  const handleCardClick = () => {
    onNavigate(`product-${product.id}`);
  };

  return (
    <div
      className="group relative luxury-interactive flex flex-col bg-luxury-gold/5 border border-luxury-gold/5 hover:border-luxury-gold/20 transition-all duration-700 ease-in-out p-4 rounded-sm shadow-sm hover:shadow-[0_15px_30px_-5px_rgba(212,175,55,0.06)] hover:-translate-y-1"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Product Image and Actions Overlay */}
      <div 
        className="relative aspect-square overflow-hidden cursor-pointer bg-neutral-950 mb-5 rounded-sm"
        onClick={handleCardClick}
      >
        <img
          src={primaryImage}
          alt={product.name}
          onError={(e) => handleImageError(e, product.category)}
          className="w-full h-full object-cover transition-all duration-[1200ms] cubic-bezier(0.16, 1, 0.3, 1) scale-100 group-hover:scale-105"
        />

        {/* Dynamic metallic reflection sweep */}
        <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-15 bg-gradient-to-tr from-transparent via-luxury-gold to-transparent -translate-x-full group-hover:translate-x-full transition-all duration-1000 ease-in-out z-10" />

        {/* Shadow Overlay */}
        <div className="absolute inset-0 bg-black/5 group-hover:bg-black/20 transition-colors duration-500" />

        {/* Hover Quick Actions */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-black/35 backdrop-blur-[2px]">
          <div className="flex space-x-3.5 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
            <button
              onClick={(e) => {
                e.stopPropagation();
                window.dispatchEvent(new CustomEvent("aurellise_quick_view", { detail: product }));
              }}
              className="bg-luxury-ivory text-luxury-black hover:bg-luxury-gold hover:text-luxury-black p-3 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 luxury-interactive"
              title="Quick View"
            >
              <Eye size={18} className="stroke-[1.5]" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onAddToCart(product);
              }}
              className="bg-luxury-ivory text-luxury-black hover:bg-luxury-gold hover:text-luxury-black p-3 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 luxury-interactive"
              title="Add to Bag"
            >
              <ShoppingBag size={18} className="stroke-[1.5]" />
            </button>
          </div>
        </div>

        {/* Availability Badge */}
        {product.availability === "Limited Release" && (
          <span className="absolute top-3 left-3 bg-luxury-gold/90 text-luxury-black text-[9px] font-sans font-semibold tracking-widest px-2.5 py-1 uppercase rounded-sm">
            Limited
          </span>
        )}
        {product.availability === "Made to Order" && (
          <span className="absolute top-3 left-3 bg-[#111111]/90 text-luxury-champagne text-[9px] font-sans font-semibold tracking-widest px-2.5 py-1 uppercase rounded-sm border border-luxury-gold/20">
            Bespoke
          </span>
        )}
      </div>

      {/* Wishlist Button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onToggleWishlist(product);
        }}
        className="absolute top-6 right-6 z-10 p-2 text-luxury-ivory hover:text-luxury-gold transition-colors duration-300"
        aria-label="Toggle Wishlist"
      >
        <Heart
          size={18}
          className={`stroke-[1.5] transition-all duration-300 ${
            isWishlisted ? 'fill-luxury-gold stroke-luxury-gold scale-110' : 'hover:scale-105'
          }`}
        />
      </button>

      {/* Product Details (Grid layout) */}
      <div className="flex flex-col flex-grow text-left">
        <span className="text-[10px] uppercase tracking-[0.2em] text-luxury-gold/80 mb-1.5 font-sans font-light">
          {product.collection}
        </span>
        <h3 
          className="text-base md:text-lg font-serif font-light text-luxury-ivory hover:text-luxury-gold transition-colors cursor-pointer line-clamp-1 mb-2"
          onClick={handleCardClick}
        >
          {product.name}
        </h3>
        <div className="flex justify-between items-center mt-auto pt-2 border-t border-luxury-gold/5">
          <span className="text-sm text-luxury-champagne font-sans font-light tracking-wide">
            ${product.price.toLocaleString()}
          </span>
          <span className="text-[10px] font-sans font-light text-luxury-ivory/40 uppercase tracking-widest">
            {product.category}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
