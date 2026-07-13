import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ShoppingBag, Heart, X, Trash2, Phone, Sparkles } from 'lucide-react';
import { handleImageError } from './data/products';

// Components
import AnimatedBackground from './components/AnimatedBackground';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Collections from './pages/Collections';
import Categories from './pages/Categories';
import ProductList from './pages/ProductList';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Wishlist from './pages/Wishlist';
import SearchResults from './pages/SearchResults';
import Locations from './pages/Locations';
import RecentlyViewed from './pages/RecentlyViewed';

function App() {
  const [currentPage, setCurrentPage] = useState("home"); // home, about, contact, collections, categories, product-list, product-details, cart, wishlist, locations, search-results
  const [activeProductId, setActiveProductId] = useState(null);
  
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [toast, setToast] = useState({ visible: false, message: "" });
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  useEffect(() => {
    const handleQuickViewEvent = (e) => {
      setQuickViewProduct(e.detail);
    };
    window.addEventListener("aurellise_quick_view", handleQuickViewEvent);
    return () => window.removeEventListener("aurellise_quick_view", handleQuickViewEvent);
  }, []);

  // Scroll to top on page navigation
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage, activeProductId]);

  // Toast helper
  const showToast = (message) => {
    setToast({ visible: true, message });
    setTimeout(() => {
      setToast({ visible: false, message: "" });
    }, 3500);
  };

  // Add to Bag action
  const handleAddToCart = (product) => {
    setCart((prevCart) => {
      const metal = product.selectedMetal || "18k Champagne Gold";
      const size = product.selectedSize || "Standard";
      const qty = product.quantity || 1;

      const existingIndex = prevCart.findIndex(
        (item) => item.id === product.id && item.selectedMetal === metal && item.selectedSize === size
      );

      if (existingIndex > -1) {
        const newCart = [...prevCart];
        newCart[existingIndex].quantity += qty;
        return newCart;
      } else {
        return [...prevCart, { ...product, quantity: qty, selectedMetal: metal, selectedSize: size }];
      }
    });
    showToast(`Added ${product.name} to Shopping Bag`);
  };

  // Update Cart Quantity
  const handleUpdateCartQty = (id, quantity, metal, size) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id && item.selectedMetal === metal && item.selectedSize === size
          ? { ...item, quantity }
          : item
      )
    );
  };

  // Remove from Cart
  const handleRemoveFromCart = (id, metal, size) => {
    setCart((prevCart) =>
      prevCart.filter(
        (item) => !(item.id === id && item.selectedMetal === metal && item.selectedSize === size)
      )
    );
    showToast("Removed creation from Bag");
  };

  // Wishlist Action Toggle
  const handleToggleWishlist = (product) => {
    setWishlist((prevWishlist) => {
      const isSaved = prevWishlist.some((item) => item.id === product.id);
      if (isSaved) {
        showToast("Removed creation from curations");
        return prevWishlist.filter((item) => item.id !== product.id);
      } else {
        showToast(`Saved ${product.name} to private curations`);
        return [...prevWishlist, product];
      }
    });
  };

  const addToRecentlyViewed = (id) => {
    try {
      const stored = localStorage.getItem("aurellise_recently_viewed");
      let list = stored ? JSON.parse(stored) : [];
      list = list.filter(item => item !== id);
      list.unshift(id);
      if (list.length > 8) {
        list = list.slice(0, 8);
      }
      localStorage.setItem("aurellise_recently_viewed", JSON.stringify(list));
      window.dispatchEvent(new Event("aurellise_recently_viewed_updated"));
    } catch (e) {
      console.warn("localStorage not accessible:", e);
    }
  };

  // Navigation controller supporting dynamic product details Routing
  const handleNavigate = (path) => {
    if (path.startsWith("product-") && path !== "product-list") {
      const id = path.replace("product-", "");
      setActiveProductId(id);
      setCurrentPage("product-details");
      addToRecentlyViewed(id);
    } else {
      setCurrentPage(path);
      setActiveProductId(null);
    }
    setIsCartDrawerOpen(false);
  };

  // WhatsApp checkout formatting for Slide-out Drawer
  const getWhatsAppCartText = () => {
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const tax = subtotal * 0.085;
    const total = subtotal + tax;
    
    let text = "Hello AURÉLLISE Concierge,\n\nI would like to place an order for:\n\n";
    cart.forEach((item, idx) => {
      text += `${idx + 1}. ${item.name}\n   Metal: ${item.selectedMetal} | Size: ${item.selectedSize}\n   Qty: ${item.quantity} | Subtotal: $${(item.price * item.quantity).toLocaleString()}\n\n`;
    });
    text += `------------------------\nTotal Value: $${total.toLocaleString()}\n\nPlease verify availability. Thank you.`;
    return `https://wa.me/18008433269?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="min-h-screen flex flex-col relative select-none">
      {/* 60fps continuous Animated Background */}
      <AnimatedBackground />

      {/* Luxury Sticky Navbar */}
      <Navbar
        cart={cart}
        wishlist={wishlist}
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenCart={() => setIsCartDrawerOpen(true)}
        onOpenWishlist={() => handleNavigate("wishlist")}
        onSearch={setSearchQuery}
      />

      {/* Main Pages viewport with cinematic transitions */}
      <main className="flex-grow flex flex-col relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 12, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.99 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex-grow flex flex-col w-full"
          >
            {currentPage === "home" && (
              <Home
                onNavigate={handleNavigate}
                onAddToCart={handleAddToCart}
                onToggleWishlist={handleToggleWishlist}
                wishlist={wishlist}
              />
            )}
            {currentPage === "about" && <About onNavigate={handleNavigate} />}
            {currentPage === "contact" && <Contact onNavigate={handleNavigate} />}
            {currentPage === "collections" && (
              <Collections
                onNavigate={handleNavigate}
                onAddToCart={handleAddToCart}
                onToggleWishlist={handleToggleWishlist}
                wishlist={wishlist}
              />
            )}
            {currentPage === "categories" && (
              <Categories
                onNavigate={handleNavigate}
                onSetCategoryFilter={setCategoryFilter}
              />
            )}
            {currentPage === "product-list" && (
              <ProductList
                onNavigate={handleNavigate}
                onAddToCart={handleAddToCart}
                onToggleWishlist={handleToggleWishlist}
                wishlist={wishlist}
                categoryFilter={categoryFilter}
                onSetCategoryFilter={setCategoryFilter}
              />
            )}
            {currentPage === "product-details" && (
              <ProductDetails
                productId={activeProductId}
                onNavigate={handleNavigate}
                onAddToCart={handleAddToCart}
                onToggleWishlist={handleToggleToggleWishlist || handleToggleWishlist}
                wishlist={wishlist}
              />
            )}
            {currentPage === "cart" && (
              <Cart
                cart={cart}
                onUpdateCartQty={handleUpdateCartQty}
                onRemoveFromCart={handleRemoveFromCart}
                onNavigate={handleNavigate}
              />
            )}
            {currentPage === "wishlist" && (
              <Wishlist
                wishlist={wishlist}
                onNavigate={handleNavigate}
                onAddToCart={handleAddToCart}
                onToggleWishlist={handleToggleWishlist}
              />
            )}
            {currentPage === "locations" && <Locations onNavigate={handleNavigate} />}
            {currentPage === "search-results" && (
              <SearchResults
                searchQuery={searchQuery}
                onNavigate={handleNavigate}
                onAddToCart={handleAddToCart}
                onToggleWishlist={handleToggleWishlist}
                wishlist={wishlist}
              />
            )}
            {currentPage === "recently-viewed" && (
              <RecentlyViewed
                onNavigate={handleNavigate}
                onAddToCart={handleAddToCart}
                onToggleWishlist={handleToggleWishlist}
                wishlist={wishlist}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Luxury Cart Drawer (Slide in from right) */}
      <div
        className={`fixed inset-y-0 right-0 z-50 w-full max-w-md bg-luxury-black/85 border-l border-luxury-gold/20 backdrop-blur-xl shadow-2xl p-6 transition-transform duration-500 ease-in-out flex flex-col ${
          isCartDrawerOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Drawer Header */}
        <div className="flex justify-between items-center border-b border-luxury-gold/10 pb-4 mb-6">
          <div className="flex items-center space-x-2 text-luxury-gold">
            <ShoppingBag size={18} className="stroke-[1.5]" />
            <h2 className="text-base uppercase tracking-widest font-sans font-medium">Shopping Bag</h2>
          </div>
          <button
            onClick={() => setIsCartDrawerOpen(false)}
            className="text-luxury-ivory hover:text-luxury-gold transition-colors flex items-center space-x-1"
          >
            <span className="text-[9px] uppercase tracking-widest font-sans font-light">Close</span>
            <X size={18} />
          </button>
        </div>

        {/* Drawer Content */}
        <div className="flex-grow overflow-y-auto space-y-4 pr-1">
          {cart.length > 0 ? (
            cart.map((item, idx) => (
              <div
                key={`${item.id}-${item.selectedMetal}-${item.selectedSize}-${idx}`}
                className="flex items-center justify-between p-3 bg-luxury-gold/5 border border-luxury-gold/5 rounded-sm gap-4"
              >
                <div className="flex items-center space-x-3.5">
                  <div className="w-14 h-14 bg-neutral-950 overflow-hidden border border-luxury-gold/10 rounded-sm flex-shrink-0">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      onError={(e) => handleImageError(e, item.category)}
                      className="w-full h-full object-cover" 
                    />
                  </div>
                  <div className="text-left space-y-1">
                    <h3 className="text-xs font-serif font-light text-luxury-ivory line-clamp-1">
                      {item.name}
                    </h3>
                    <p className="text-[9px] text-luxury-gold font-sans font-light">
                      Qty: {item.quantity} | Size: {item.selectedSize}
                    </p>
                    <p className="text-[9px] text-luxury-ivory/50 font-sans font-light truncate max-w-[150px]">
                      {item.selectedMetal}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-xs font-sans text-luxury-champagne">
                    ${(item.price * item.quantity).toLocaleString()}
                  </span>
                  <button
                    onClick={() => handleRemoveFromCart(item.id, item.selectedMetal, item.selectedSize)}
                    className="text-luxury-ivory/40 hover:text-red-400 p-1"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="py-20 text-center space-y-3">
              <p className="text-xs font-sans font-light text-luxury-ivory/40">Your bag is currently empty.</p>
              <button
                onClick={() => {
                  handleNavigate("product-list");
                  setIsCartDrawerOpen(false);
                }}
                className="btn-luxury-outline px-6 py-2.5 text-[10px] uppercase tracking-widest font-sans"
              >
                Discover Jewelry
              </button>
            </div>
          )}
        </div>

        {/* Drawer Footer Actions */}
        {cart.length > 0 && (
          <div className="border-t border-luxury-gold/10 pt-4 mt-6 space-y-4">
            <div className="flex justify-between text-xs font-sans font-light">
              <span className="text-luxury-ivory/60">Subtotal:</span>
              <span className="text-luxury-gold">${cart.reduce((sum, item) => sum + item.price * item.quantity, 0).toLocaleString()}</span>
            </div>
            <div className="grid grid-cols-2 gap-3.5">
              <button
                onClick={() => {
                  handleNavigate("cart");
                  setIsCartDrawerOpen(false);
                }}
                className="btn-luxury-outline py-3 text-[10px] uppercase tracking-widest font-sans"
              >
                View Bag
              </button>
              <a
                href={getWhatsAppCartText()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-luxury-solid py-3 text-[10px] uppercase tracking-widest font-sans font-medium flex items-center justify-center space-x-1"
              >
                <Phone size={11} />
                <span>WhatsApp checkout</span>
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Drawer Overlay Backdrop */}
      {isCartDrawerOpen && (
        <div
          onClick={() => setIsCartDrawerOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity"
        />
      )}

      {/* Floating Concierge Feedback Toast */}
      <div
        className={`fixed bottom-6 left-6 z-50 bg-[#0c0c0c] border border-luxury-gold/30 p-4 rounded-sm shadow-2xl flex items-center space-x-3.5 transition-all duration-500 ease-out transform ${
          toast.visible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0 pointer-events-none'
        }`}
      >
        <div className="p-1 bg-luxury-gold/10 rounded-full border border-luxury-gold/20">
          <Sparkles size={14} className="text-luxury-gold animate-spin" style={{ animationDuration: '4s' }} />
        </div>
        <p className="text-xs font-sans font-light tracking-wide text-luxury-ivory">
          {toast.message}
        </p>
      </div>

      {/* Quick View Glassmorphic Modal */}
      <AnimatePresence>
        {quickViewProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop with premium blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setQuickViewProduct(null)}
              className="absolute inset-0 bg-black/75 backdrop-blur-md"
            />
            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-2xl bg-luxury-black/85 backdrop-blur-xl border border-luxury-gold/25 p-6 md:p-8 rounded-sm shadow-2xl flex flex-col md:flex-row gap-8 overflow-hidden"
            >
              {/* Dynamic ambient gold reflection sweep */}
              <div className="absolute inset-0 pointer-events-none opacity-20 bg-gradient-to-tr from-transparent via-luxury-gold/10 to-transparent -translate-x-full hover:translate-x-full transition-transform duration-1000 ease-in-out" />
              
              {/* Close Button */}
              <button
                onClick={() => setQuickViewProduct(null)}
                className="absolute top-4 right-4 text-luxury-ivory/50 hover:text-luxury-gold transition-colors p-1"
                aria-label="Close modal"
              >
                <X size={18} />
              </button>

              {/* Product Image Area */}
              <div className="w-full md:w-1/2 aspect-square bg-neutral-950 overflow-hidden border border-luxury-gold/10 rounded-sm relative group">
                <img
                  src={quickViewProduct.image}
                  alt={quickViewProduct.name}
                  onError={(e) => handleImageError(e, quickViewProduct.category)}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* Details Column */}
              <div className="w-full md:w-1/2 flex flex-col justify-between text-left space-y-4">
                <div className="space-y-2">
                  <span className="text-[9px] uppercase tracking-[0.35em] text-luxury-gold font-sans font-light">
                    {quickViewProduct.category}
                  </span>
                  <h2 className="text-lg md:text-xl font-serif font-light text-luxury-ivory leading-tight uppercase">
                    {quickViewProduct.name}
                  </h2>
                  <p className="text-xs font-sans text-luxury-champagne font-medium">
                    ${quickViewProduct.price.toLocaleString()}
                  </p>
                  <p className="text-[11px] font-sans font-light text-luxury-ivory/70 leading-relaxed pt-1 line-clamp-4">
                    {quickViewProduct.description}
                  </p>
                </div>

                <div className="border-t border-luxury-gold/15 pt-3 space-y-3">
                  <div className="text-[9px] font-sans font-light text-luxury-ivory/60 space-y-0.5">
                    <p><span className="text-luxury-gold/85">Metal:</span> {quickViewProduct.specifications?.metal || "18k White Gold"}</p>
                    <p><span className="text-luxury-gold/85">Gemstone:</span> {quickViewProduct.specifications?.gemstone || "Select VVS Diamonds"}</p>
                    <p><span className="text-luxury-gold/85">Origin:</span> {quickViewProduct.specifications?.origin || "Handcrafted Antwerp Studio"}</p>
                  </div>

                  <div className="flex flex-col gap-2 pt-1">
                    <button
                      onClick={() => {
                        handleAddToCart(quickViewProduct);
                        setQuickViewProduct(null);
                      }}
                      className="btn-luxury-solid w-full py-2.5 text-[9px] uppercase tracking-widest font-sans font-medium flex items-center justify-center gap-1.5"
                    >
                      <ShoppingBag size={11} />
                      <span>Add to Bag</span>
                    </button>
                    <button
                      onClick={() => {
                        setQuickViewProduct(null);
                        handleNavigate(`product-${quickViewProduct.id}`);
                      }}
                      className="btn-luxury-outline w-full py-2.5 text-[9px] uppercase tracking-widest font-sans flex items-center justify-center"
                    >
                      <span>Explore Details</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
