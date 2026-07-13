import React, { useState, useEffect } from 'react';
import { products, categories, collections } from '../data/products';
import ProductCard from '../components/ProductCard';
import { SlidersHorizontal, ArrowUpDown } from 'lucide-react';

const ProductList = ({
  onNavigate,
  onAddToCart,
  onToggleWishlist,
  wishlist,
  categoryFilter,
  onSetCategoryFilter
}) => {
  const [selectedCollection, setSelectedCollection] = useState("All");
  const [sortBy, setSortBy] = useState("featured"); // featured, price-low-high, price-high-low, rating
  const [priceRange, setPriceRange] = useState(15000); // Max budget

  // Keep state sync in case of changes
  const activeCategory = categoryFilter || "All";

  const handleCategoryChange = (catName) => {
    onSetCategoryFilter(catName);
  };

  // Filter products
  const filteredProducts = products.filter(prod => {
    const matchesCategory = activeCategory === "All" || prod.category === activeCategory;
    const matchesCollection = selectedCollection === "All" || prod.collection === selectedCollection;
    const matchesPrice = prod.price <= priceRange;
    return matchesCategory && matchesCollection && matchesPrice;
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "price-low-high") return a.price - b.price;
    if (sortBy === "price-high-low") return b.price - a.price;
    if (sortBy === "rating") return b.rating - a.rating;
    // Default featured: prioritizing product featured list or index
    return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
  });

  return (
    <div className="pt-32 pb-24 text-luxury-ivory">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] uppercase tracking-ultra text-luxury-gold font-sans font-light">
            Collections Catalog
          </span>
          <h1 className="text-4xl md:text-5xl font-serif font-light uppercase tracking-wider mt-2 mb-4">
            Fine Jewelry
          </h1>
          <div className="w-12 h-[1px] bg-luxury-gold/40 mx-auto" />
        </div>

        {/* Filter Bar Panel */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between border-t border-b border-luxury-gold/15 py-6 mb-12 gap-6">
          
          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => handleCategoryChange("All")}
              className={`px-4 py-2 text-xs uppercase tracking-widest font-sans font-light transition-all rounded-sm ${
                activeCategory === "All"
                  ? 'bg-luxury-gold text-luxury-black font-medium'
                  : 'hover:text-luxury-gold text-luxury-ivory/60 border border-transparent hover:border-luxury-gold/10'
              }`}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={`px-4 py-2 text-xs uppercase tracking-widest font-sans font-light transition-all rounded-sm ${
                  activeCategory === cat
                    ? 'bg-luxury-gold text-luxury-black font-medium'
                    : 'hover:text-luxury-gold text-luxury-ivory/60 border border-transparent hover:border-luxury-gold/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Sorters / Specifiers */}
          <div className="flex flex-wrap items-center gap-6 text-xs font-sans font-light">
            {/* Collection Filter */}
            <div className="flex items-center space-x-2.5">
              <span className="text-luxury-ivory/40 uppercase tracking-wider">Collection:</span>
              <select
                value={selectedCollection}
                onChange={(e) => setSelectedCollection(e.target.value)}
                className="bg-[#050505] border border-luxury-gold/20 focus:border-luxury-gold/50 text-luxury-ivory px-3 py-2 focus:outline-none transition-colors rounded-sm"
              >
                <option value="All">All Collections</option>
                {collections.map(c => (
                  <option key={c.id} value={c.name}>{c.name}</option>
                ))}
              </select>
            </div>

            {/* Price Budget Filter */}
            <div className="flex items-center space-x-2.5">
              <span className="text-luxury-ivory/40 uppercase tracking-wider">Max Budget:</span>
              <input
                type="range"
                min="1000"
                max="15000"
                step="500"
                value={priceRange}
                onChange={(e) => setPriceRange(Number(e.target.value))}
                className="w-24 md:w-32 accent-luxury-gold bg-luxury-gold/10"
              />
              <span className="text-luxury-gold">${priceRange.toLocaleString()}</span>
            </div>

            {/* Sort Selector */}
            <div className="flex items-center space-x-2.5">
              <span className="text-luxury-ivory/40 uppercase tracking-wider">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-[#050505] border border-luxury-gold/20 focus:border-luxury-gold/50 text-luxury-ivory px-3 py-2 focus:outline-none transition-colors rounded-sm"
              >
                <option value="featured">Featured</option>
                <option value="price-low-high">Price: Low to High</option>
                <option value="price-high-low">Price: High to Low</option>
                <option value="rating">Rating</option>
              </select>
            </div>
          </div>
        </div>

        {/* Catalog Summary */}
        <div className="flex items-center justify-between mb-8 text-xs font-sans font-light tracking-wide text-luxury-ivory/50">
          <p>Showing {sortedProducts.length} masterpieces</p>
          {(activeCategory !== "All" || selectedCollection !== "All" || priceRange < 15000) && (
            <button
              onClick={() => {
                onSetCategoryFilter("All");
                setSelectedCollection("All");
                setPriceRange(15000);
              }}
              className="text-luxury-gold hover:underline"
            >
              Clear filters
            </button>
          )}
        </div>

        {/* Product Cards Grid */}
        {sortedProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {sortedProducts.map((prod) => (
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
        ) : (
          <div className="py-24 text-center border border-dashed border-luxury-gold/15 rounded-sm">
            <p className="text-sm font-sans font-light text-luxury-ivory/60 tracking-wider">
              No creations match the selected criteria.
            </p>
            <button
              onClick={() => {
                onSetCategoryFilter("All");
                setSelectedCollection("All");
                setPriceRange(15000);
              }}
              className="btn-luxury-solid px-6 py-2.5 text-xs uppercase tracking-widest font-sans font-medium mt-6"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductList;
