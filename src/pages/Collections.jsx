import React, { useState } from 'react';
import { collections, products, handleImageError } from '../data/products';
import ProductCard from '../components/ProductCard';
import { Eye, ArrowRight, Grid, LayoutList } from 'lucide-react';

const Collections = ({ onNavigate, onAddToCart, onToggleWishlist, wishlist }) => {
  const [selectedCollection, setSelectedCollection] = useState(null);

  const handleCollectionSelect = (colName) => {
    setSelectedCollection(colName);
    // Scroll down to pieces grid smoothly
    setTimeout(() => {
      document.getElementById("collection-pieces")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const filteredProducts = selectedCollection
    ? products.filter(p => p.collection === selectedCollection)
    : products;

  return (
    <div className="pt-32 pb-24 text-luxury-ivory">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Page Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-[10px] uppercase tracking-ultra text-luxury-gold font-sans font-light">
            Creative Portfolio
          </span>
          <h1 className="text-4xl md:text-5xl font-serif font-light uppercase tracking-wider mt-2 mb-4">
            Maison Collections
          </h1>
          <div className="w-12 h-[1px] bg-luxury-gold/40 mx-auto mb-4" />
          <p className="text-xs text-luxury-ivory/60 uppercase font-sans font-light tracking-widest">
            Hand-cast signatures embodying distinct jewelry philosophies.
          </p>
        </div>

        {/* Alternating Editorial Collections Display */}
        <div className="space-y-28 mb-24">
          {collections.map((col, idx) => {
            const isEven = idx % 2 === 0;
            const itemCount = products.filter(p => p.collection === col.name).length;
            
            return (
              <div 
                key={col.id} 
                className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center ${
                  isEven ? '' : 'lg:flex-row-reverse'
                }`}
              >
                {/* Text Block */}
                <div className={`lg:col-span-5 space-y-6 ${
                  isEven ? 'lg:order-1' : 'lg:order-2'
                }`}>
                  <span className="text-[9px] uppercase tracking-[0.25em] text-luxury-gold font-sans font-light block">
                    Collection 0{idx + 1} &mdash; {itemCount} Pieces
                  </span>
                  <h2 className="text-3xl md:text-4xl font-serif uppercase tracking-wide">
                    {col.name}
                  </h2>
                  <p className="text-xs text-luxury-gold italic font-sans font-light tracking-wide">
                    {col.tagline}
                  </p>
                  <p className="text-sm font-sans font-light leading-relaxed text-luxury-ivory/70 tracking-wide">
                    {col.description}
                  </p>
                  <div className="pt-2 flex flex-wrap gap-4">
                    <button
                      onClick={() => handleCollectionSelect(col.name)}
                      className="btn-luxury-solid px-6 py-3 text-[11px] uppercase tracking-widest font-sans font-medium luxury-interactive"
                    >
                      View Pieces
                    </button>
                    <button
                      onClick={() => {
                        setSelectedCollection(col.name);
                        onNavigate("product-list");
                      }}
                      className="btn-luxury-outline px-6 py-3 text-[11px] uppercase tracking-widest font-sans luxury-interactive"
                    >
                      Shop All
                    </button>
                  </div>
                </div>

                {/* Image Block */}
                <div className={`lg:col-span-7 relative group overflow-hidden ${
                  isEven ? 'lg:order-2' : 'lg:order-1'
                }`}>
                  <div 
                    onClick={() => handleCollectionSelect(col.name)}
                    className="aspect-[16/10] bg-neutral-950 border border-luxury-gold/10 overflow-hidden cursor-pointer rounded-sm relative luxury-interactive"
                  >
                    <img
                      src={col.image}
                      alt={col.name}
                      onError={(e) => handleImageError(e, col.name.includes("Gold") ? "Bracelets" : (col.name.includes("Diamond") ? "Necklaces" : "Rings"))}
                      className="w-full h-full object-cover opacity-50 group-hover:scale-105 group-hover:opacity-75 transition-all duration-[1500ms] ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Dynamic Catalog Section (triggered when user clicks View Pieces) */}
        <section id="collection-pieces" className="border-t border-luxury-gold/15 pt-20">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-12">
            <div>
              <span className="text-[10px] uppercase tracking-ultra text-luxury-gold font-sans font-light">
                Catalog Showcase
              </span>
              <h2 className="text-2xl md:text-3xl font-serif uppercase tracking-wider text-luxury-ivory mt-1">
                {selectedCollection ? `${selectedCollection} Pieces` : "All Collection Masterpieces"}
              </h2>
            </div>
            {selectedCollection && (
              <button
                onClick={() => setSelectedCollection(null)}
                className="text-xs uppercase tracking-widest text-luxury-gold hover:text-luxury-champagne font-sans border-b border-luxury-gold/20 pb-1 mt-4 md:mt-0 transition-all"
              >
                Show all collections merged
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((prod) => (
              <ProductCard
                key={prod.id}
                product={prod}
                onNavigate={onNavigate}
                onAddToCart={onAddToCart}
                onToggleWishlist={onToggleWishlist}
                isWishlisted={wishlist.some(w => w.id === prod.id)}
              />
            ))}
          </div>
        </section>

      </div>
    </div>
  );
};

export default Collections;
