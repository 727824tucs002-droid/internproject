import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Star, ShieldCheck, HelpCircle } from 'lucide-react';
import { products, collections, handleImageError } from '../data/products';
import ProductCard from '../components/ProductCard';

const LuxuryTitle = ({ text }) => {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
      }
    }
  };

  const letterVariants = {
    hidden: { 
      opacity: 0, 
      y: 12,
      textShadow: "0 0 0px rgba(212, 175, 55, 0)"
    },
    visible: { 
      opacity: 1, 
      y: 0,
      textShadow: [
        "0 0 0px rgba(212, 175, 55, 0)",
        "0 0 12px rgba(212, 175, 55, 0.35)",
        "0 0 2px rgba(212, 175, 55, 0.1)"
      ],
      transition: {
        duration: 1.4,
        ease: [0.16, 1, 0.3, 1],
        times: [0, 0.7, 1]
      }
    }
  };

  return (
    <motion.h2 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="text-4xl md:text-7xl font-serif font-light text-luxury-ivory tracking-[0.15em] uppercase mb-6 leading-tight flex flex-wrap justify-center font-smooth-always"
    >
      {text.split(" ").map((word, wordIdx) => (
        <span key={wordIdx} className="whitespace-nowrap mr-6 flex">
          {word.split("").map((char, charIdx) => (
            <motion.span 
              key={charIdx} 
              variants={letterVariants}
              className="inline-block relative hero-shimmer-letter"
              style={{ display: "inline-block" }}
            >
              {char}
            </motion.span>
          ))}
        </span>
      ))}
    </motion.h2>
  );
};


const Home = ({ onNavigate, onAddToCart, onToggleWishlist, wishlist }) => {
  const featuredProducts = products.filter(p => p.featured);
  const newArrivals = products.filter(p => p.newArrival);
  const bestSellers = products.filter(p => p.bestSeller);

  return (
    <div className="pt-20">
      
      {/* Premium Hero Banner Section */}
      <section className="relative h-[95vh] w-full flex items-center justify-center overflow-hidden">
        {/* Background Image with volumetric zoom */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1600&auto=format&fit=crop"
            alt="AURÉLLISE High Jewelry"
            onError={(e) => handleImageError(e, "Necklaces")}
            className="w-full h-full object-cover opacity-35 scale-105 animate-pulse-slow"
            style={{ animationDuration: '20s' }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/60 via-transparent to-[#050505]" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center max-w-4xl px-6 flex flex-col items-center">
          <span className="text-[10px] md:text-xs uppercase tracking-[0.45em] text-luxury-gold mb-4 font-sans font-light animate-fade-in">
            Introducing the Summer High Jewelry Collection
          </span>
          <LuxuryTitle text="Eternal Splendour" />
          <p className="text-sm md:text-base font-sans font-light text-luxury-ivory/70 tracking-widest max-w-xl mb-10 leading-relaxed uppercase">
            Sculptural contours in 18k champagne gold & flawlessly cut Antwerp diamonds. Handcrafted to order.
          </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
            <button
              onClick={() => onNavigate("product-list")}
              className="btn-luxury-solid px-9 py-4 text-xs uppercase tracking-widest font-sans font-medium luxury-interactive"
            >
              Explore Collection
            </button>
            <button
              onClick={() => onNavigate("contact")}
              className="btn-luxury-outline px-9 py-4 text-xs uppercase tracking-widest font-sans luxury-interactive"
            >
              Book Consultation
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center space-y-2 opacity-65 animate-bounce">
          <span className="text-[9px] uppercase tracking-ultra font-sans font-light text-luxury-ivory/50">Scroll</span>
          <div className="w-[1px] h-10 bg-luxury-gold/50" />
        </div>
      </section>

      {/* Featured Collections Grid Section */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto border-t border-luxury-gold/5">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] uppercase tracking-ultra text-luxury-gold font-sans font-light">
            Signature Catalogs
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-normal uppercase tracking-wider text-luxury-ivory mt-2 mb-4">
            Curated Collections
          </h2>
          <div className="w-12 h-[1px] bg-luxury-gold/40 mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {collections.map((coll, idx) => (
            <div
              key={coll.id}
              className="group relative h-[450px] overflow-hidden flex items-end p-8 border border-luxury-gold/10 rounded-sm cursor-pointer luxury-interactive"
              onClick={() => onNavigate("collections")}
            >
              {/* Background cover image */}
              <div className="absolute inset-0 z-0 bg-neutral-950">
                <img
                  src={coll.image}
                  alt={coll.name}
                  onError={(e) => handleImageError(e, coll.name.includes("Gold") ? "Bracelets" : (coll.name.includes("Diamond") ? "Necklaces" : "Rings"))}
                  className="w-full h-full object-cover opacity-40 group-hover:scale-105 group-hover:opacity-55 transition-all duration-[1200ms] ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/20 to-transparent" />
              </div>

              {/* Text overlays */}
              <div className="relative z-10 w-full">
                <span className="text-[9px] uppercase tracking-widest text-luxury-gold font-sans font-light mb-2 block">
                  Collection {idx + 1}
                </span>
                <h3 className="text-2xl md:text-3xl font-serif text-luxury-ivory uppercase tracking-wider mb-2">
                  {coll.name}
                </h3>
                <p className="text-xs text-luxury-ivory/60 font-sans font-light max-w-sm mb-5 leading-relaxed">
                  {coll.tagline}
                </p>
                <button className="flex items-center space-x-2 text-xs uppercase tracking-widest text-luxury-gold hover:text-luxury-champagne transition-colors duration-300 font-sans">
                  <span>View pieces</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* New Arrivals Section */}
      <section className="py-20 bg-luxury-gold/5 border-t border-b border-luxury-gold/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row items-baseline justify-between mb-12">
            <div>
              <span className="text-[10px] uppercase tracking-ultra text-luxury-gold font-sans font-light">
                Freshly Cast
              </span>
              <h2 className="text-3xl md:text-4xl font-serif uppercase tracking-wider text-luxury-ivory mt-1">
                New Acquisitions
              </h2>
            </div>
            <button
              onClick={() => onNavigate("product-list")}
              className="text-xs uppercase tracking-widest text-luxury-gold hover:text-luxury-champagne font-sans border-b border-luxury-gold/20 pb-1 mt-4 md:mt-0 transition-all"
            >
              Browse all new designs
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {newArrivals.slice(0, 3).map((prod) => (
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
      </section>

      {/* Craftsmanship Highlights Section */}
      <section className="py-24 max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="order-2 lg:order-1 relative">
          <div className="aspect-[4/5] md:aspect-video lg:aspect-[4/5] bg-neutral-950 overflow-hidden rounded-sm border border-luxury-gold/10">
            <img
              src="https://images.unsplash.com/photo-1543294001-f7cbfe92237e?q=80&w=800&auto=format&fit=crop"
              alt="Artisan workspace"
              onError={(e) => handleImageError(e, "Rings")}
              className="w-full h-full object-cover opacity-60 hover:scale-105 transition-transform duration-[1200ms]"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 hidden md:block bg-luxury-black border border-luxury-gold/15 p-6 rounded-sm max-w-xs shadow-2xl">
            <h4 className="text-sm uppercase tracking-widest text-luxury-gold font-sans font-medium mb-2">
              The Antwerp Seal
            </h4>
            <p className="text-[11px] font-sans font-light leading-relaxed text-luxury-ivory/70">
              Each diamond in the Diamond and Gold Heritage collections is selected by hand, calibrated for volumetric density, and seal-certified.
            </p>
          </div>
        </div>

        <div className="order-1 lg:order-2 space-y-6">
          <span className="text-[10px] uppercase tracking-ultra text-luxury-gold font-sans font-light">
            Maison Philosophy
          </span>
          <h2 className="text-3xl md:text-5xl font-serif uppercase tracking-wider text-luxury-ivory leading-tight">
            Handcrafted with Infinite Patience
          </h2>
          <div className="w-12 h-[1px] bg-luxury-gold/40" />
          <p className="text-sm font-sans font-light text-luxury-ivory/80 leading-relaxed tracking-wide">
            At AURÉLLISE, design is a dialogue between material and form. Our metals are alloyed in-house to achieve the precise, soft luster of our signature Champagne Gold. Gems are set using micrometric microscopes, ensuring each prong and bezel remains virtually invisible.
          </p>
          <p className="text-sm font-sans font-light text-luxury-ivory/80 leading-relaxed tracking-wide">
            We operate on a slow-fashion luxury model: making highly limited releases and made-to-order masterpieces that preserve the unique character of fine jewelry creation.
          </p>
          <button
            onClick={() => onNavigate("about")}
            className="btn-luxury-outline px-8 py-3 text-xs uppercase tracking-widest font-sans inline-block mt-4 luxury-interactive"
          >
            Learn Our Heritage
          </button>
        </div>
      </section>

      {/* Best Sellers Section */}
      <section className="py-20 bg-luxury-black border-t border-luxury-gold/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[10px] uppercase tracking-ultra text-luxury-gold font-sans font-light">
              Maison Favorites
            </span>
            <h2 className="text-3xl md:text-4xl font-serif uppercase tracking-wider text-luxury-ivory mt-1">
              Best Selling Creations
            </h2>
            <div className="w-10 h-[1px] bg-luxury-gold/30 mx-auto mt-3" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {bestSellers.slice(0, 3).map((prod) => (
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
      </section>

      {/* Volumetric Promotional Offers Banner */}
      <section className="py-24 relative overflow-hidden flex items-center justify-center text-center">
        <div className="absolute inset-0 bg-neutral-950">
          <img
            src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1200&auto=format&fit=crop"
            alt="Volumetric lighting pendant close"
            onError={(e) => handleImageError(e, "Necklaces")}
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/40 to-[#050505]" />
        </div>

        <div className="relative z-10 max-w-3xl px-6 space-y-6">
          <span className="text-[10px] uppercase tracking-ultra text-luxury-gold font-sans font-light">
            Bespoke Services
          </span>
          <h2 className="text-3xl md:text-5xl font-serif uppercase tracking-wider text-luxury-ivory">
            Personal Concierge Ordering
          </h2>
          <p className="text-xs md:text-sm font-sans font-light text-luxury-ivory/70 leading-relaxed tracking-widest max-w-xl mx-auto uppercase">
            Order any piece directly via WhatsApp with custom sizing, engravings, or metal configurations. Live consultation with a master gemologist.
          </p>
          <div className="pt-4">
            <a
              href="https://wa.me/18008433269?text=Hello%20AURÉLLISE,%20I%20would%20like%20to%20inquire%20about%20a%20bespoke%20jewelry%20design."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-luxury-solid px-10 py-4 text-xs uppercase tracking-widest font-sans inline-flex items-center space-x-2 luxury-interactive"
            >
              <span>Initiate Order Inquiry</span>
            </a>
          </div>
        </div>
      </section>

      {/* Customer Testimonials Section */}
      <section className="py-24 border-t border-luxury-gold/5 max-w-5xl mx-auto px-6 text-center">
        <span className="text-[10px] uppercase tracking-ultra text-luxury-gold font-sans font-light block mb-8">
          Maison Testimonials
        </span>
        
        <div className="space-y-6">
          <p className="text-xl md:text-3xl font-serif italic font-light text-luxury-champagne leading-relaxed">
            "AURÉLLISE is the return of true high-jewelry intimacy. The Champagne Gold alloy has a soft, glowing warmth that feels modern yet vintage, and the craftsmanship of the diamond solitaire exceeds all expectations."
          </p>
          <div className="flex items-center justify-center space-x-1.5 text-luxury-gold">
            <Star size={12} className="fill-luxury-gold" />
            <Star size={12} className="fill-luxury-gold" />
            <Star size={12} className="fill-luxury-gold" />
            <Star size={12} className="fill-luxury-gold" />
            <Star size={12} className="fill-luxury-gold" />
          </div>
          <p className="text-xs uppercase tracking-widest text-luxury-ivory/60 font-sans font-light">
            Lady Catherine V. &mdash; Collector, Milan
          </p>
        </div>
      </section>

    </div>
  );
};

export default Home;
