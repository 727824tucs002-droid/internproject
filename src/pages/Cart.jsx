import React, { useState } from 'react';
import { Trash2, Phone, CreditCard, ShoppingBag, ArrowRight } from 'lucide-react';
import { handleImageError } from '../data/products';

const Cart = ({
  cart,
  onUpdateCartQty,
  onRemoveFromCart,
  onNavigate
}) => {
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);
  const [useCardOption, setUseCardOption] = useState(false);
  const [cardForm, setCardForm] = useState({ number: "", name: "", expiry: "", cvc: "" });

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = 0; // Complimentary Insured Courier
  const taxRate = 0.085; // 8.5% estimated
  const estimatedTax = subtotal * taxRate;
  const grandTotal = subtotal + estimatedTax;

  const handleQtyChange = (itemId, currentQty, amount, metal, size) => {
    const nextQty = currentQty + amount;
    if (nextQty < 1) return;
    onUpdateCartQty(itemId, nextQty, metal, size);
  };

  const handleCardSubmit = (e) => {
    e.preventDefault();
    if (cardForm.number && cardForm.name) {
      setCheckoutSuccess(true);
      // Wait for clean simulation reset
      setTimeout(() => {
        setCheckoutSuccess(false);
        setUseCardOption(false);
        // Reset cart inside App or alert
      }, 5000);
    }
  };

  const getWhatsAppCartCheckoutText = () => {
    const brand = "AURÉLLISE";
    let listText = "";
    cart.forEach((item, index) => {
      listText += `${index + 1}. ${item.name}\n   • Ref: ${item.id}\n   • Alloy: ${item.selectedMetal || '18k Champagne Gold'}\n   • Size: ${item.selectedSize || 'N/A'}\n   • Qty: ${item.quantity}\n   • Price: $${(item.price * item.quantity).toLocaleString()}\n\n`;
    });

    const baseText = `Hello ${brand} Concierge,\n\nI would like to submit an order request for the following items in my shopping bag:\n\n${listText}------------------------\n• Subtotal: $${subtotal.toLocaleString()}\n• Est Tax (8.5%): $${estimatedTax.toLocaleString()}\n• Shipping: Complimentary Insured Courier\n• Total Order Value: $${grandTotal.toLocaleString()}\n\nPlease verify availability and invoice details.\n\nThank you.`;
    return `https://wa.me/18008433269?text=${encodeURIComponent(baseText)}`;
  };

  return (
    <div className="pt-32 pb-24 text-luxury-ivory min-h-[80vh]">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="border-b border-luxury-gold/15 pb-6 mb-10 flex items-baseline justify-between">
          <h1 className="text-3xl md:text-4xl font-serif font-light uppercase tracking-wide">
            Shopping Bag
          </h1>
          <span className="text-xs font-sans font-light text-luxury-ivory/50">
            ({cart.reduce((sum, item) => sum + item.quantity, 0)} Items)
          </span>
        </div>

        {checkoutSuccess ? (
          <div className="py-24 text-center max-w-md mx-auto space-y-6">
            <h2 className="text-3xl font-serif text-luxury-gold uppercase tracking-wide">
              Invoice Generated
            </h2>
            <p className="text-sm font-sans font-light leading-relaxed text-luxury-ivory/80">
              Thank you for choosing AURÉLLISE. Your checkout reservation is success. A boutique manager has sent a verification receipt to your profile details.
            </p>
            <button
              onClick={() => {
                onNavigate("home");
                // Clear cart trigger could go here
              }}
              className="btn-luxury-solid px-8 py-3.5 text-xs uppercase tracking-widest font-sans"
            >
              Return to Salon
            </button>
          </div>
        ) : cart.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left side: Cart items list */}
            <div className="lg:col-span-8 space-y-6">
              {cart.map((item, idx) => (
                <div
                  key={`${item.id}-${item.selectedMetal}-${item.selectedSize}-${idx}`}
                  className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between p-4 bg-luxury-gold/5 border border-luxury-gold/10 rounded-sm gap-6"
                >
                  {/* Image & Details */}
                  <div className="flex items-center space-x-5">
                    <div className="w-20 h-20 bg-neutral-950 overflow-hidden border border-luxury-gold/10 rounded-sm flex-shrink-0">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        onError={(e) => handleImageError(e, item.category)}
                        className="w-full h-full object-cover" 
                      />
                    </div>
                    <div className="text-left space-y-1.5">
                      <span className="text-[9px] uppercase tracking-widest text-luxury-gold font-sans font-light">
                        {item.collection}
                      </span>
                      <h3
                        onClick={() => onNavigate(`product-${item.id}`)}
                        className="text-sm md:text-base font-serif font-light hover:text-luxury-gold cursor-pointer line-clamp-1"
                      >
                        {item.name}
                      </h3>
                      <p className="text-[10px] text-luxury-ivory/50 font-sans font-light">
                        Metal: {item.selectedMetal || "18k Champagne Gold"} | Size: {item.selectedSize || "Standard"}
                      </p>
                    </div>
                  </div>

                  {/* Quantity and Value controls */}
                  <div className="flex items-center justify-between sm:justify-end gap-6 sm:gap-10">
                    {/* Quantity selectors */}
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleQtyChange(item.id, item.quantity, -1, item.selectedMetal, item.selectedSize)}
                        className="w-8 h-8 border border-luxury-gold/10 hover:border-luxury-gold/40 flex items-center justify-center text-xs font-bold rounded-sm luxury-interactive"
                      >
                        -
                      </button>
                      <span className="w-8 text-center text-xs font-sans">{item.quantity}</span>
                      <button
                        onClick={() => handleQtyChange(item.id, item.quantity, 1, item.selectedMetal, item.selectedSize)}
                        className="w-8 h-8 border border-luxury-gold/10 hover:border-luxury-gold/40 flex items-center justify-center text-xs font-bold rounded-sm luxury-interactive"
                      >
                        +
                      </button>
                    </div>

                    {/* Total Price */}
                    <div className="text-right">
                      <span className="text-sm font-sans text-luxury-champagne">
                        ${(item.price * item.quantity).toLocaleString()}
                      </span>
                    </div>

                    {/* Remove */}
                    <button
                      onClick={() => onRemoveFromCart(item.id, item.selectedMetal, item.selectedSize)}
                      className="text-luxury-ivory/40 hover:text-red-400 p-2 transition-colors luxury-interactive"
                      title="Remove Item"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                </div>
              ))}
            </div>

            {/* Right side: Calculations Summary Panel */}
            <div className="lg:col-span-4 bg-luxury-gold/5 border border-luxury-gold/10 p-6 rounded-sm space-y-6">
              <h2 className="text-lg font-serif uppercase tracking-wider text-left border-b border-luxury-gold/10 pb-3">
                Order Summary
              </h2>

              <div className="space-y-3.5 text-xs font-sans font-light tracking-wide text-left">
                <div className="flex justify-between">
                  <span className="text-luxury-ivory/60">Cart Subtotal</span>
                  <span>${subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-luxury-ivory/60">Insured Shipping</span>
                  <span className="text-luxury-gold uppercase text-[10px]">Complimentary</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-luxury-ivory/60">Estimated Tax (8.5%)</span>
                  <span>${estimatedTax.toLocaleString()}</span>
                </div>
                <div className="flex justify-between border-t border-luxury-gold/10 pt-4 text-sm font-medium">
                  <span>Grand Total</span>
                  <span className="text-luxury-gold font-sans">${grandTotal.toLocaleString()}</span>
                </div>
              </div>

              {/* Checkout channels */}
              <div className="space-y-3 pt-4 border-t border-luxury-gold/10">
                
                {/* WhatsApp checkout */}
                <a
                  href={getWhatsAppCartCheckoutText()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full btn-luxury-solid py-4 text-xs uppercase tracking-widest font-sans font-medium flex items-center justify-center space-x-2 shadow-md luxury-interactive"
                >
                  <Phone size={15} />
                  <span>Submit Bag to WhatsApp</span>
                </a>

                {/* Mock Card Toggle */}
                <button
                  onClick={() => setUseCardOption(!useCardOption)}
                  className="w-full btn-luxury-outline py-4 text-xs uppercase tracking-widest font-sans flex items-center justify-center space-x-2 luxury-interactive"
                >
                  <CreditCard size={15} />
                  <span>Credit Card Reservation</span>
                </button>
              </div>

              {/* Card Reservation Form */}
              {useCardOption && (
                <form onSubmit={handleCardSubmit} className="space-y-4 pt-4 border-t border-luxury-gold/10 animate-fade-in text-left">
                  <div className="space-y-1.5">
                    <label className="text-[9px] uppercase tracking-ultra text-luxury-gold font-sans font-light">
                      Card Number
                    </label>
                    <input
                      type="text"
                      placeholder="4111 •••• •••• ••••"
                      required
                      value={cardForm.number}
                      onChange={(e) => setCardForm({ ...cardForm, number: e.target.value })}
                      className="w-full bg-transparent border border-luxury-gold/25 focus:border-luxury-gold px-3 py-2 text-xs font-sans focus:outline-none rounded-sm"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[9px] uppercase tracking-ultra text-luxury-gold font-sans font-light">
                        Expiry
                      </label>
                      <input
                        type="text"
                        placeholder="MM/YY"
                        required
                        value={cardForm.expiry}
                        onChange={(e) => setCardForm({ ...cardForm, expiry: e.target.value })}
                        className="w-full bg-transparent border border-luxury-gold/25 focus:border-luxury-gold px-3 py-2 text-xs font-sans focus:outline-none rounded-sm"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[9px] uppercase tracking-ultra text-luxury-gold font-sans font-light">
                        CVC
                      </label>
                      <input
                        type="text"
                        placeholder="•••"
                        required
                        value={cardForm.cvc}
                        onChange={(e) => setCardForm({ ...cardForm, cvc: e.target.value })}
                        className="w-full bg-transparent border border-luxury-gold/25 focus:border-luxury-gold px-3 py-2 text-xs font-sans focus:outline-none rounded-sm"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-luxury-ivory text-luxury-black hover:bg-luxury-champagne py-3 text-xs uppercase tracking-widest font-sans font-medium rounded-sm transition-colors luxury-interactive"
                  >
                    Authorize Mock Booking
                  </button>
                </form>
              )}

            </div>

          </div>
        ) : (
          <div className="py-24 text-center border border-dashed border-luxury-gold/15 rounded-sm max-w-lg mx-auto">
            <ShoppingBag size={40} className="mx-auto text-luxury-gold/60 mb-4 stroke-[1.2]" />
            <p className="text-sm font-sans font-light text-luxury-ivory/60 tracking-wider">
              Your shopping bag is empty.
            </p>
            <button
              onClick={() => onNavigate("product-list")}
              className="btn-luxury-solid px-8 py-3 text-xs uppercase tracking-widest font-sans font-medium mt-6"
            >
              Browse Catalog
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
