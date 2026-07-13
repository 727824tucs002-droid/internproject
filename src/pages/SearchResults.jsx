import React from 'react';
import { Search } from 'lucide-react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

const SearchResults = ({
  searchQuery,
  onNavigate,
  onAddToCart,
  onToggleWishlist,
  wishlist
}) => {
  
  // Filter products based on search term
  const query = searchQuery.toLowerCase().trim();
  const searchResults = products.filter(prod => {
    return (
      prod.name.toLowerCase().includes(query) ||
      prod.category.toLowerCase().includes(query) ||
      prod.collection.toLowerCase().includes(query) ||
      prod.description.toLowerCase().includes(query) ||
      prod.specifications.metal.toLowerCase().includes(query) ||
      (prod.specifications.gemstone && prod.specifications.gemstone.toLowerCase().includes(query))
    );
  });

  // Fallback recommendations if empty
  const recommendations = products.filter(p => p.bestSeller || p.featured).slice(0, 3);

  return (
    <div className="pt-32 pb-24 text-luxury-ivory min-h-[80vh]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] uppercase tracking-ultra text-luxury-gold font-sans font-light">
            Search Inquiry
          </span>
          <h1 className="text-3xl md:text-4xl font-serif font-light uppercase tracking-wider mt-2 mb-4">
            Search Results
          </h1>
          <div className="w-12 h-[1px] bg-luxury-gold/40 mx-auto mb-4" />
          <p className="text-xs text-luxury-ivory/60 font-sans font-light">
            Results for: <strong className="text-luxury-gold">"{searchQuery}"</strong>
          </p>
        </div>

        {searchResults.length > 0 ? (
          <div className="space-y-8">
            <p className="text-xs font-sans font-light tracking-wide text-luxury-ivory/50 text-left border-b border-luxury-gold/10 pb-3">
              Found {searchResults.length} creations matching your search
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
              {searchResults.map((prod) => (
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
          </div>
        ) : (
          <div className="space-y-16">
            <div className="py-16 text-center border border-dashed border-luxury-gold/15 rounded-sm max-w-lg mx-auto">
              <Search size={36} className="mx-auto text-luxury-gold/60 mb-4 stroke-[1.2]" />
              <p className="text-sm font-sans font-light text-luxury-ivory/60 tracking-wider">
                We couldn't find any designs matching your inquiry.
              </p>
            </div>

            {/* Recommendations Grid */}
            <div className="space-y-10">
              <h2 className="text-xl md:text-2xl font-serif uppercase tracking-wide text-center">
                Recommended For You
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {recommendations.map((prod) => (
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
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchResults;
