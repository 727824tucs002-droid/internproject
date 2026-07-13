import React, { useState, useEffect } from 'react';
import { Search, Heart, ShoppingBag, Menu, X, Phone, User } from 'lucide-react';
import { products, handleImageError } from '../data/products';
import BrandLogo from './BrandLogo';

const Navbar = ({
  cart,
  wishlist,
  currentPage,
  onNavigate,
  onOpenCart,
  onOpenWishlist,
  onSearch
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  
  // Search spotlight products
  const spotlightProducts = products.slice(0, 3);
  const popularTags = ["Rings", "Necklaces", "Bridal", "Emerald", "Hoops", "Gold"];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch(searchQuery);
      setIsSearchOpen(false);
      onNavigate("search-results");
    }
  };

  const handleTagClick = (tag) => {
    setSearchQuery(tag);
    onSearch(tag);
    setIsSearchOpen(false);
    onNavigate("search-results");
  };

  const handleSpotlightClick = (prodId) => {
    setIsSearchOpen(false);
    onNavigate(`product-${prodId}`);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ease-in-out ${
          isScrolled
            ? 'bg-luxury-black/90 backdrop-blur-md border-b border-luxury-gold/10 py-3 shadow-lg'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Left Actions (Desktop Search & Concierge) */}
          <div className="hidden md:flex items-center space-x-6 text-sm font-sans tracking-widest text-luxury-ivory/80">
            <button
              onClick={() => setIsSearchOpen(true)}
              className="flex items-center space-x-2 luxury-link-interactive"
              aria-label="Search Catalog"
            >
              <Search size={18} className="stroke-[1.5]" />
              <span className="uppercase text-xs font-light">Search</span>
            </button>
            <button
              onClick={() => onNavigate("contact")}
              className="flex items-center space-x-2 luxury-link-interactive"
            >
              <Phone size={16} className="stroke-[1.5]" />
              <span className="uppercase text-xs font-light">Concierge</span>
            </button>
          </div>

          {/* Left Actions Mobile */}
          <div className="flex md:hidden items-center space-x-4">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-luxury-ivory hover:text-luxury-gold transition-colors"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
            <button
              onClick={() => setIsSearchOpen(true)}
              className="text-luxury-ivory hover:text-luxury-gold transition-colors"
              aria-label="Search"
            >
              <Search size={20} className="stroke-[1.5]" />
            </button>
          </div>

          <div className="text-center">
            <button
              onClick={() => {
                onNavigate("home");
                setIsMobileMenuOpen(false);
              }}
              className="block focus:outline-none text-center"
            >
              <BrandLogo />
            </button>
          </div>

          {/* Right Actions (Wishlist, Cart, Profile Mock) */}
          <div className="flex items-center space-x-5 md:space-x-7 text-luxury-ivory/80">
            <button
              onClick={() => onNavigate("about")}
              className="hidden lg:block text-xs uppercase tracking-widest hover:text-luxury-gold transition-colors duration-300 font-light"
            >
              About
            </button>
            <button
              onClick={() => onNavigate("collections")}
              className="hidden lg:block text-xs uppercase tracking-widest hover:text-luxury-gold transition-colors duration-300 font-light"
            >
              Collections
            </button>
            
            <button
              onClick={onOpenWishlist}
              className="relative luxury-interactive hover:text-luxury-gold p-1 rounded-full transition-all duration-300"
              aria-label="Wishlist"
            >
              <Heart size={20} className={`stroke-[1.5] ${wishlist.length > 0 ? 'fill-luxury-gold stroke-luxury-gold' : ''}`} />
              {wishlist.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-luxury-gold text-luxury-black text-[9px] font-sans font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button
              onClick={onOpenCart}
              className="relative luxury-interactive hover:text-luxury-gold p-1 rounded-full transition-all duration-300"
              aria-label="Shopping Bag"
            >
              <ShoppingBag size={20} className="stroke-[1.5]" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-luxury-gold text-luxury-black text-[9px] font-sans font-bold w-4 h-4 rounded-full flex items-center justify-center animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Desktop Main Navigation Links bar */}
        <nav className="hidden md:flex justify-center border-t border-luxury-gold/5 mt-3 pt-3">
          <ul className="flex space-x-10 text-[11px] uppercase tracking-[0.25em] font-sans font-light text-luxury-ivory/70">
            <li>
              <button
                onClick={() => onNavigate("home")}
                className={`luxury-link-interactive ${currentPage === 'home' ? 'text-luxury-gold border-b border-luxury-gold/30 pb-1' : ''}`}
              >
                Home
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigate("collections")}
                className={`luxury-link-interactive ${currentPage === 'collections' ? 'text-luxury-gold border-b border-luxury-gold/30 pb-1' : ''}`}
              >
                Collections
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigate("categories")}
                className={`luxury-link-interactive ${currentPage === 'categories' ? 'text-luxury-gold border-b border-luxury-gold/30 pb-1' : ''}`}
              >
                Categories
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigate("product-list")}
                className={`luxury-link-interactive ${currentPage === 'product-list' ? 'text-luxury-gold border-b border-luxury-gold/30 pb-1' : ''}`}
              >
                All Jewelry
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigate("about")}
                className={`luxury-link-interactive ${currentPage === 'about' ? 'text-luxury-gold border-b border-luxury-gold/30 pb-1' : ''}`}
              >
                Our Maison
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigate("contact")}
                className={`luxury-link-interactive ${currentPage === 'contact' ? 'text-luxury-gold border-b border-luxury-gold/30 pb-1' : ''}`}
              >
                Contact
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigate("locations")}
                className={`luxury-link-interactive ${currentPage === 'locations' ? 'text-luxury-gold border-b border-luxury-gold/30 pb-1' : ''}`}
              >
                Boutiques
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigate("recently-viewed")}
                className={`luxury-link-interactive ${currentPage === 'recently-viewed' ? 'text-luxury-gold border-b border-luxury-gold/30 pb-1' : ''}`}
              >
                History
              </button>
            </li>
          </ul>
        </nav>
      </header>

      {/* Mobile Menu Drawer */}
      <div
        className={`fixed inset-y-0 left-0 z-50 w-full max-w-[300px] bg-luxury-black/98 border-r border-luxury-gold/10 backdrop-blur-xl shadow-2xl p-6 transition-transform duration-500 ease-in-out md:hidden ${
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex justify-between items-center mb-10">
          <BrandLogo subtitle={false} textClass="text-xl" />
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-luxury-ivory hover:text-luxury-gold transition-colors"
          >
            <X size={20} />
          </button>
        </div>
        <ul className="space-y-6 text-sm uppercase tracking-[0.2em] font-sans font-light">
          <li>
            <button
              onClick={() => {
                onNavigate("home");
                setIsMobileMenuOpen(false);
              }}
              className="w-full text-left py-2 hover:text-luxury-gold transition-colors"
            >
              Home
            </button>
          </li>
          <li>
            <button
              onClick={() => {
                onNavigate("collections");
                setIsMobileMenuOpen(false);
              }}
              className="w-full text-left py-2 hover:text-luxury-gold transition-colors"
            >
              Collections
            </button>
          </li>
          <li>
            <button
              onClick={() => {
                onNavigate("categories");
                setIsMobileMenuOpen(false);
              }}
              className="w-full text-left py-2 hover:text-luxury-gold transition-colors"
            >
              Categories
            </button>
          </li>
          <li>
            <button
              onClick={() => {
                onNavigate("product-list");
                setIsMobileMenuOpen(false);
              }}
              className="w-full text-left py-2 hover:text-luxury-gold transition-colors"
            >
              Shop Jewelry
            </button>
          </li>
          <li>
            <button
              onClick={() => {
                onNavigate("about");
                setIsMobileMenuOpen(false);
              }}
              className="w-full text-left py-2 hover:text-luxury-gold transition-colors"
            >
              Our Story
            </button>
          </li>
          <li>
            <button
              onClick={() => {
                onNavigate("contact");
                setIsMobileMenuOpen(false);
              }}
              className="w-full text-left py-2 hover:text-luxury-gold transition-colors"
            >
              Concierge Contact
            </button>
          </li>
          <li>
            <button
              onClick={() => {
                onNavigate("locations");
                setIsMobileMenuOpen(false);
              }}
              className="w-full text-left py-2 hover:text-luxury-gold transition-colors"
            >
              Boutiques
            </button>
          </li>
          <li>
            <button
              onClick={() => {
                onNavigate("recently-viewed");
                setIsMobileMenuOpen(false);
              }}
              className="w-full text-left py-2 hover:text-luxury-gold transition-colors"
            >
              Recently Viewed
            </button>
          </li>
        </ul>
        <div className="absolute bottom-10 left-6 right-6 border-t border-luxury-gold/10 pt-6">
          <p className="text-[10px] tracking-widest text-luxury-ivory/50 uppercase font-sans font-light mb-2">
            Direct Concierge
          </p>
          <a
            href="https://wa.me/18008433269"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 text-xs text-luxury-gold hover:text-luxury-champagne transition-colors"
          >
            <Phone size={14} />
            <span>+1 (800) 843-3269</span>
          </a>
        </div>
      </div>

      {/* Overlay Backdrop for Mobile Drawer */}
      {isMobileMenuOpen && (
        <div
          onClick={() => setIsMobileMenuOpen(false)}
          className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm md:hidden"
        />
      )}

      <div
        className={`fixed inset-x-0 top-0 z-50 bg-luxury-black/85 border-b border-luxury-gold/20 backdrop-blur-xl transition-all duration-500 ease-in-out overflow-y-auto max-h-[85vh] py-12 px-6 md:px-16 ${
          isSearchOpen
            ? 'opacity-100 translate-y-0 visible'
            : 'opacity-0 -translate-y-6 invisible'
        }`}
      >
        <div className="max-w-4xl mx-auto">
          {/* Close button */}
          <div className="flex justify-end mb-6">
            <button
              onClick={() => setIsSearchOpen(false)}
              className="text-luxury-ivory hover:text-luxury-gold transition-colors flex items-center space-x-2"
            >
              <span className="text-[10px] tracking-widest uppercase font-sans font-light">Close</span>
              <X size={18} className="stroke-[1.5]" />
            </button>
          </div>

          {/* Search form */}
          <form onSubmit={handleSearchSubmit} className="relative mb-10">
            <input
              type="text"
              placeholder="Search AURÉLLISE"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent border-b border-luxury-gold/30 pb-4 text-2xl md:text-3xl font-serif text-luxury-ivory placeholder-luxury-ivory/30 focus:outline-none focus:border-luxury-gold transition-colors"
              autoFocus={isSearchOpen}
            />
            <button
              type="submit"
              className="absolute right-0 bottom-4 text-luxury-gold hover:text-luxury-champagne transition-colors"
              aria-label="Search submit"
            >
              <Search size={24} className="stroke-[1.5]" />
            </button>
          </form>

          {/* Popular terms */}
          <div className="mb-10">
            <h3 className="text-xs uppercase tracking-widest text-luxury-gold mb-4 font-sans font-light">
              Popular Searches
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {popularTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => handleTagClick(tag)}
                  className="bg-luxury-gold/5 border border-luxury-gold/10 hover:border-luxury-gold/45 text-xs text-luxury-ivory/80 hover:text-luxury-ivory px-4 py-2 transition-all duration-300 font-sans font-light tracking-wider"
                >
                  {tag.toLowerCase()}
                </button>
              ))}
            </div>
          </div>

          {/* Spotlight products */}
          <div>
            <h3 className="text-xs uppercase tracking-widest text-luxury-gold mb-6 font-sans font-light">
              Featured Spotlights
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {spotlightProducts.map((prod) => (
                <div
                  key={prod.id}
                  onClick={() => handleSpotlightClick(prod.id)}
                  className="group cursor-pointer flex items-center md:flex-col md:items-start space-x-4 md:space-x-0 md:space-y-3 bg-luxury-gold/5 p-3 rounded-sm border border-transparent hover:border-luxury-gold/10 transition-all duration-500"
                >
                  <div className="w-16 h-16 md:w-full md:h-40 overflow-hidden relative">
                    <img
                      src={prod.image}
                      alt={prod.name}
                      onError={(e) => handleImageError(e, prod.category)}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-300" />
                  </div>
                  <div>
                    <h4 className="text-sm font-serif font-light text-luxury-ivory group-hover:text-luxury-gold transition-colors line-clamp-1">
                      {prod.name}
                    </h4>
                    <p className="text-xs text-luxury-gold font-sans font-light mt-1">
                      ${prod.price.toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Overlay Backdrop for Search */}
      {isSearchOpen && (
        <div
          onClick={() => setIsSearchOpen(false)}
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-md"
        />
      )}
    </>
  );
};

export default Navbar;
