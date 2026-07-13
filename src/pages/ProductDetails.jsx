import React, { useState, useEffect } from 'react';
import { products, handleImageError } from '../data/products';
import ProductCard from '../components/ProductCard';
import { Heart, ShoppingBag, Send, Phone, ShieldCheck, Truck, RotateCcw } from 'lucide-react';

const ProductDetails = ({
  productId,
  onNavigate,
  onAddToCart,
  onToggleWishlist,
  wishlist
}) => {
  const [product, setProduct] = useState(null);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedMetal, setSelectedMetal] = useState("18k Champagne Gold");
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [recentlyViewed, setRecentlyViewed] = useState([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("aurellise_recently_viewed");
      if (stored) {
        const ids = JSON.parse(stored);
        const items = ids
          .filter(id => id !== productId)
          .map(id => products.find(p => p.id === id))
          .filter(Boolean)
          .slice(0, 4);
        setRecentlyViewed(items);
      }
    } catch (e) {
      console.warn("Could not retrieve recently viewed items:", e);
    }
  }, [productId]);

  useEffect(() => {
    const prod = products.find(p => p.id === productId);
    if (prod) {
      setProduct(prod);
      setActiveImageIdx(0);
      setSelectedMetal(prod.specifications.metal || "18k Champagne Gold");
      // Choose default sizes based on category
      if (prod.category === "Rings") setSelectedSize("6");
      else if (prod.category === "Bracelets") setSelectedSize("17cm");
      else if (prod.category === "Pendant Necklace") setSelectedSize("18\"");
      else setSelectedSize("Standard");
    }
  }, [productId]);

  if (!product) {
    return (
      <div className="pt-40 pb-24 text-center">
        <p className="text-sm font-sans font-light text-luxury-ivory/60">Loading masterpiece details...</p>
      </div>
    );
  }

  // Handle WhatsApp message formatting
  const getWhatsAppLink = () => {
    const brand = "AURÉLLISE";
    const baseText = `Hello ${brand} Concierge,\n\nI would like to place an order inquiry for the following creation:\n\n• Name: ${product.name}\n• Reference: ${product.id}\n• Metal Selection: ${selectedMetal}\n• Size Selection: ${selectedSize}\n• Quantity: ${quantity}\n• Value: $${(product.price * quantity).toLocaleString()}\n\nPlease advise on production timing and delivery options.\n\nThank you.`;
    return `https://wa.me/18008433269?text=${encodeURIComponent(baseText)}`;
  };

  const handleQuantityChange = (val) => {
    if (val < 1) return;
    setQuantity(val);
  };

  // Get related products
  const relatedProducts = products
    .filter(p => p.id !== product.id && (p.category === product.category || p.collection === product.collection))
    .slice(0, 3);

  const isWishlisted = wishlist.some(w => w.id === product.id);

  // Size list options based on category
  const ringSizes = ["5", "6", "7", "8", "9"];
  const braceletSizes = ["16cm", "17cm", "18cm"];
  const necklaceSizes = ["16 inches", "18 inches"];

  return (
    <div className="pt-32 pb-24 text-luxury-ivory">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center space-x-2 text-[10px] uppercase tracking-widest text-luxury-ivory/50 mb-10 font-sans font-light">
          <button onClick={() => onNavigate("home")} className="hover:text-luxury-gold">Home</button>
          <span>/</span>
          <button onClick={() => onNavigate("product-list")} className="hover:text-luxury-gold">Fine Jewelry</button>
          <span>/</span>
          <button onClick={() => onNavigate("product-list")} className="hover:text-luxury-gold">{product.category === "Pendant Necklace" ? "Pendants" : product.category}</button>
          <span>/</span>
          <span className="text-luxury-gold">{product.name}</span>
        </div>

        {/* Main Product Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-24">
          
          {/* Left Block: Single Product Image */}
          <div className="lg:col-span-7">
            {/* Primary Display */}
            <div className="aspect-square bg-neutral-950 overflow-hidden border border-luxury-gold/10 relative rounded-sm">
              <img
                src={product.image}
                alt={product.name}
                onError={(e) => handleImageError(e, product.category)}
                className="w-full h-full object-cover transition-all duration-700 hover:scale-105"
              />
            </div>
          </div>

          {/* Right Block: Configuration & Details */}
          <div className="lg:col-span-5 space-y-8">
            {/* Meta */}
            <div className="space-y-3 text-left">
              <span className="text-[10px] uppercase tracking-ultra text-luxury-gold font-sans font-light">
                {product.collection} Catalog
              </span>
              <h1 className="text-3xl md:text-4xl font-serif font-light uppercase tracking-wide">
                {product.name}
              </h1>
              <p className="text-xs font-sans font-light text-luxury-ivory/50">REF: {product.id}</p>
              <div className="flex items-center justify-between border-b border-luxury-gold/10 pb-4 mt-4">
                <span className="text-xl md:text-2xl text-luxury-champagne font-sans font-light">
                  ${product.price.toLocaleString()}
                </span>
                <span className={`text-[10px] uppercase tracking-widest px-2.5 py-1 font-sans font-semibold rounded-sm ${
                  product.availability === "In Stock"
                    ? 'bg-luxury-gold/10 text-luxury-gold border border-luxury-gold/25'
                    : 'bg-neutral-900 text-luxury-ivory/50 border border-luxury-gold/5'
                }`}>
                  {product.availability}
                </span>
              </div>
            </div>

            {/* Description */}
            <p className="text-sm font-sans font-light leading-relaxed tracking-wide text-luxury-ivory/80 text-left">
              {product.description}
            </p>

            {/* Sizing & Options selectors */}
            <div className="space-y-6">
              
              {/* Metal Alloy Selector */}
              <div className="space-y-2 text-left">
                <span className="text-[10px] uppercase tracking-ultra text-luxury-gold font-sans font-light block">
                  Select Alloy Metal
                </span>
                <div className="flex flex-wrap gap-2">
                  {["18k Champagne Gold", "18k Warm Metallic Gold", "18k White Gold", "18k Rose Gold"].map((metal) => (
                    <button
                      key={metal}
                      onClick={() => setSelectedMetal(metal)}
                      className={`px-4 py-2.5 text-xs font-sans font-light rounded-sm border luxury-interactive ${
                        selectedMetal === metal
                          ? 'border-luxury-gold bg-luxury-gold/5 text-luxury-gold font-medium'
                          : 'border-luxury-gold/15 text-luxury-ivory/60 hover:border-luxury-gold/40'
                      }`}
                    >
                      {metal}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dynamic Size Selector */}
              <div className="space-y-2 text-left">
                <span className="text-[10px] uppercase tracking-ultra text-luxury-gold font-sans font-light block">
                  {product.category === "Pendant Necklace" ? "Pendant Length" : "Select Size"}
                </span>
                <div className="flex flex-wrap gap-2">
                  {product.category === "Rings" && ringSizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`w-11 h-11 text-xs font-sans font-light rounded-sm border luxury-interactive flex items-center justify-center ${
                        selectedSize === size
                          ? 'border-luxury-gold bg-luxury-gold/5 text-luxury-gold font-medium'
                          : 'border-luxury-gold/15 text-luxury-ivory/60 hover:border-luxury-gold/40'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                  {product.category === "Bracelets" && braceletSizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2.5 text-xs font-sans font-light rounded-sm border luxury-interactive flex items-center justify-center ${
                        selectedSize === size
                          ? 'border-luxury-gold bg-luxury-gold/5 text-luxury-gold font-medium'
                          : 'border-luxury-gold/15 text-luxury-ivory/60 hover:border-luxury-gold/40'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                  {product.category === "Pendant Necklace" && ["16\"", "18\"", "20\"", "22\""].map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2.5 text-xs font-sans font-light rounded-sm border luxury-interactive flex items-center justify-center ${
                        selectedSize === size
                          ? 'border-luxury-gold bg-luxury-gold/5 text-luxury-gold font-medium'
                          : 'border-luxury-gold/15 text-luxury-ivory/60 hover:border-luxury-gold/40'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                  {product.category !== "Rings" && product.category !== "Bracelets" && product.category !== "Pendant Necklace" && (
                    <span className="text-xs font-sans font-light text-luxury-ivory/60">Standard size</span>
                  )}
                </div>
              </div>

              {/* Quantity Selector */}
              <div className="space-y-2 text-left">
                <span className="text-[10px] uppercase tracking-ultra text-luxury-gold font-sans font-light block">
                  Quantity
                </span>
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => handleQuantityChange(quantity - 1)}
                    className="w-10 h-10 border border-luxury-gold/15 hover:border-luxury-gold/40 flex items-center justify-center text-luxury-ivory/80 hover:text-luxury-ivory rounded-sm luxury-interactive"
                  >
                    -
                  </button>
                  <span className="w-12 text-center text-sm font-sans">{quantity}</span>
                  <button
                    onClick={() => handleQuantityChange(quantity + 1)}
                    className="w-10 h-10 border border-luxury-gold/15 hover:border-luxury-gold/40 flex items-center justify-center text-luxury-ivory/80 hover:text-luxury-ivory rounded-sm luxury-interactive"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Action Buttons Panel */}
            <div className="space-y-4 pt-4 border-t border-luxury-gold/10">
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <button
                  onClick={() => onAddToCart({ ...product, quantity, selectedMetal, selectedSize })}
                  className="sm:col-span-3 btn-luxury-solid py-4 text-xs uppercase tracking-widest font-sans font-medium flex items-center justify-center space-x-2 luxury-interactive"
                >
                  <ShoppingBag size={16} />
                  <span>Add to Bag</span>
                </button>
                <button
                  onClick={() => onToggleWishlist(product)}
                  className="btn-luxury-outline py-4 text-xs uppercase tracking-widest font-sans flex items-center justify-center space-x-2 luxury-interactive"
                  title="Save Design"
                >
                  <Heart size={16} className={isWishlisted ? 'fill-luxury-gold stroke-luxury-gold' : ''} />
                  <span className="sm:hidden ml-2">Wishlist</span>
                </button>
              </div>

              {/* WhatsApp Checkout Pre-filled button */}
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center space-x-2.5 bg-transparent border border-emerald-500/35 hover:border-emerald-500 text-emerald-400 hover:text-emerald-300 py-4 rounded-sm text-xs uppercase tracking-widest font-sans transition-all duration-300 shadow-md luxury-interactive"
              >
                <Phone size={15} />
                <span>Order via WhatsApp Concierge</span>
              </a>
            </div>

            {/* Sourcing & Trust Badge */}
            <div className="grid grid-cols-3 gap-4 pt-6 text-center border-t border-luxury-gold/10 text-[9px] uppercase tracking-widest text-luxury-ivory/50 font-sans font-light">
              <div className="space-y-1.5 flex flex-col items-center">
                <ShieldCheck size={16} className="text-luxury-gold" />
                <span>Antwerp Seal Certified</span>
              </div>
              <div className="space-y-1.5 flex flex-col items-center">
                <Truck size={16} className="text-luxury-gold" />
                <span>Insured Global Courier</span>
              </div>
              <div className="space-y-1.5 flex flex-col items-center">
                <RotateCcw size={16} className="text-luxury-gold" />
                <span>Complimentary Resizing</span>
              </div>
            </div>

          </div>
        </div>

        {/* Masterpiece Specifications Table */}
        <section className="border-t border-b border-luxury-gold/15 py-12 mb-20">
          <h2 className="text-xl md:text-2xl font-serif uppercase tracking-wide text-left mb-6">
            Masterpiece Specifications
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs font-sans font-light tracking-wide text-left">
            <div className="divide-y divide-luxury-gold/10">
              <div className="flex justify-between py-3">
                <span className="text-luxury-ivory/50">Primary Metal</span>
                <span>{product.specifications.metal || selectedMetal}</span>
              </div>
              <div className="flex justify-between py-3">
                <span className="text-luxury-ivory/50">Featured Gemstone</span>
                <span>{product.specifications.gemstone || "None"}</span>
              </div>
            </div>
            <div className="divide-y divide-luxury-gold/10">
              <div className="flex justify-between py-3">
                <span className="text-luxury-ivory/50">Total Carat Weight</span>
                <span>{product.specifications.carat || "N/A"}</span>
              </div>
              <div className="flex justify-between py-3">
                <span className="text-luxury-ivory/50">Atelier Origin</span>
                <span>{product.specifications.origin || "Italy Atelier"}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Related Creations Section */}
        {relatedProducts.length > 0 && (
          <section className="space-y-10">
            <h2 className="text-2xl md:text-3xl font-serif uppercase tracking-wide text-center">
              You May Also Design
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedProducts.map((prod) => (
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
        )}

        {/* Recently Viewed Section */}
        {recentlyViewed.length > 0 && (
          <section className="space-y-10 mt-24 pt-20 border-t border-luxury-gold/10">
            <h2 className="text-2xl md:text-3xl font-serif uppercase tracking-wide text-center">
              Recently Viewed
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {recentlyViewed.map((prod) => (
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
        )}

      </div>
    </div>
  );
};

export default ProductDetails;
