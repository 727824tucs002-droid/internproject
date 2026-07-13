import React from 'react';
import { ArrowRight } from 'lucide-react';
import { categories, handleImageError } from '../data/products';

const categoryImages = {
  "Rings": "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=800&auto=format&fit=crop",
  "Necklaces": "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?q=80&w=800&auto=format&fit=crop",
  "Earrings": "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800&auto=format&fit=crop",
  "Bracelets": "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop"
};

const categoryDescriptions = {
  "Rings": "From sculptural champagne bands to hand-set marquise diamonds, crafted for stackable harmony or solitaire statements.",
  "Necklaces": "Elegant collars, diamond chokers, and custom drop emeralds designed to trace the neckline with absolute fluidity.",
  "Earrings": "Pearl drop clasps and contour hoop profiles designed to frame the face with soft volumetric reflections.",
  "Bracelets": "Polished yellow gold cuffs and baguettes link chains designed to rest comfortably against the wrist."
};

const Categories = ({ onNavigate, onSetCategoryFilter }) => {
  
  const handleCategoryClick = (catName) => {
    onSetCategoryFilter(catName);
    onNavigate("product-list");
  };

  return (
    <div className="pt-32 pb-24 text-luxury-ivory">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-[10px] uppercase tracking-ultra text-luxury-gold font-sans font-light">
            Maison Classifications
          </span>
          <h1 className="text-4xl md:text-5xl font-serif font-light uppercase tracking-wider mt-2 mb-4">
            Jewelry Categories
          </h1>
          <div className="w-12 h-[1px] bg-luxury-gold/40 mx-auto mb-4" />
          <p className="text-xs text-luxury-ivory/60 uppercase font-sans font-light tracking-widest">
            Browse our signature castings sorted by archetype.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {categories.map((cat) => (
            <div
              key={cat}
              onClick={() => handleCategoryClick(cat)}
              className="group relative luxury-interactive h-[380px] border border-luxury-gold/10 rounded-sm overflow-hidden flex flex-col justify-end p-8 cursor-pointer"
            >
              {/* Image background */}
              <div className="absolute inset-0 z-0 bg-neutral-950">
                <img
                  src={categoryImages[cat]}
                  alt={cat}
                  onError={(e) => handleImageError(e, cat)}
                  className="w-full h-full object-cover opacity-35 group-hover:scale-105 group-hover:opacity-55 transition-all duration-[1200ms] ease-out"
                />
                {/* Gold-cast mesh shade */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/30 to-transparent" />
              </div>

              {/* Text metadata */}
              <div className="relative z-10 space-y-3">
                <h2 className="text-2xl md:text-3xl font-serif uppercase tracking-wide group-hover:text-luxury-champagne transition-colors">
                  {cat}
                </h2>
                <p className="text-xs leading-relaxed text-luxury-ivory/60 font-sans font-light max-w-sm">
                  {categoryDescriptions[cat]}
                </p>
                <div className="pt-2 flex items-center space-x-2 text-xs uppercase tracking-widest text-luxury-gold group-hover:text-luxury-champagne font-sans transition-colors duration-300">
                  <span>Browse catalog</span>
                  <ArrowRight size={14} className="transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Categories;
