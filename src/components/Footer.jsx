import React, { useState } from 'react';
import { Mail, ShieldCheck } from 'lucide-react';
import BrandLogo from './BrandLogo';

const Footer = ({ onNavigate }) => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="relative border-t border-luxury-gold/15 bg-luxury-black/95 pt-20 pb-10 text-luxury-ivory/80 overflow-hidden">
      {/* Background Volumetric Glow in Footer */}
      <div 
        className="absolute bottom-[-15%] left-[50%] -translate-x-1/2 w-[70vw] h-[400px] rounded-full bg-radial-glow luxury-glow"
        style={{
          background: 'radial-gradient(circle, rgba(140, 106, 47, 0.08) 0%, rgba(5, 5, 5, 0) 70%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 pb-16">
          
          {/* Column 1: Editorial Branding */}
          <div className="space-y-6">
            <BrandLogo subtitle={false} textClass="text-xl" />
            <p className="text-xs leading-relaxed font-sans font-light tracking-wide max-w-xs">
              Every AURÉLLISE design represents a legacy of uncompromising craftsmanship, ethically sourced gemstones, and architectural sophistication. Created for the discerning collector.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="text-luxury-ivory/60 hover:text-luxury-gold transition-colors duration-300" aria-label="Instagram">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a href="#" className="text-luxury-ivory/60 hover:text-luxury-gold transition-colors duration-300" aria-label="Twitter">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
              </a>
              <a href="#" className="text-luxury-ivory/60 hover:text-luxury-gold transition-colors duration-300" aria-label="Facebook">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="#" className="text-luxury-ivory/60 hover:text-luxury-gold transition-colors duration-300" aria-label="YouTube">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z"/><path d="m10 15 5-3-5-3z"/></svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-[0.2em] text-luxury-gold font-sans font-medium">
              The Collections
            </h4>
            <ul className="space-y-2.5 text-xs font-sans font-light tracking-wide">
              <li>
                <button onClick={() => onNavigate("collections")} className="hover:text-luxury-gold transition-colors duration-300">
                  Gold Heritage
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate("collections")} className="hover:text-luxury-gold transition-colors duration-300">
                  Diamond Collection
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate("collections")} className="hover:text-luxury-gold transition-colors duration-300">
                  Bridal Collection
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate("collections")} className="hover:text-luxury-gold transition-colors duration-300">
                  Signature Arc
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate("product-list")} className="hover:text-luxury-gold transition-colors duration-300">
                  All Fine Jewelry
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Store & Concierge Info */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-[0.2em] text-luxury-gold font-sans font-medium">
              Concierge & Salon
            </h4>
            <div className="space-y-3 text-xs font-sans font-light tracking-wide">
              <p>
                <strong className="block text-luxury-gold/90 font-light mb-1">Maison Salon:</strong>
                730 Fifth Avenue, 18th Floor<br />
                New York, NY 10019
              </p>
              <p>
                <strong className="block text-luxury-gold/90 font-light mb-1">Business Hours:</strong>
                Mon – Sat: 10:00 AM – 7:00 PM<br />
                Sunday: By Private Salon Appt Only
              </p>
              <p>
                <strong className="block text-luxury-gold/90 font-light mb-1">Concierge Line:</strong>
                +1 (800) 843-3269
              </p>
              <button
                onClick={() => onNavigate("locations")}
                className="text-luxury-gold hover:text-luxury-champagne transition-colors duration-300 text-xs font-sans font-light tracking-wide mt-2 inline-block"
              >
                Visit Our Boutiques →
              </button>
              <br />
              <button
                onClick={() => onNavigate("recently-viewed")}
                className="text-luxury-gold/80 hover:text-luxury-gold transition-colors duration-300 text-xs font-sans font-light tracking-wide mt-1.5 inline-block"
              >
                Recently Viewed History →
              </button>
            </div>
          </div>

          {/* Column 4: Newsletter */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-[0.2em] text-luxury-gold font-sans font-medium">
              Maison Newsletter
            </h4>
            <p className="text-xs leading-relaxed font-sans font-light tracking-wide">
              Subscribe to receive exclusive invitations to private viewings, seasonal catalogs, and collection previews.
            </p>
            
            {subscribed ? (
              <div className="text-xs text-luxury-gold py-2 transition-all font-sans font-light flex items-center space-x-2">
                <ShieldCheck size={16} />
                <span>You have been added to the register.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="relative mt-2">
                <input
                  type="email"
                  placeholder="Enter email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-transparent border-b border-luxury-gold/30 pb-2 text-xs font-sans text-luxury-ivory placeholder-luxury-ivory/30 focus:outline-none focus:border-luxury-gold transition-colors"
                  required
                />
                <button
                  type="submit"
                  className="absolute right-0 bottom-2 text-luxury-gold hover:text-luxury-champagne transition-colors"
                  aria-label="Subscribe"
                >
                  <Mail size={16} className="stroke-[1.5]" />
                </button>
              </form>
            )}
            
            <p className="text-[9px] text-luxury-ivory/40 leading-relaxed font-sans font-light">
              By subscribing, you agree to our Terms of Use and confirm you have read our Privacy Policy. You can unsubscribe at any time.
            </p>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-luxury-gold/10 pt-10 flex flex-col md:flex-row items-center justify-between text-[10px] tracking-widest text-luxury-ivory/50 uppercase font-sans font-light space-y-4 md:space-y-0">
          <div>
            &copy; {new Date().getFullYear()} AURÉLLISE S.A. ALL RIGHTS RESERVED.
          </div>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-luxury-gold transition-colors duration-300">Privacy Policy</a>
            <a href="#" className="hover:text-luxury-gold transition-colors duration-300">Terms of Service</a>
            <a href="#" className="hover:text-luxury-gold transition-colors duration-300">Sourcing & Ethics</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
