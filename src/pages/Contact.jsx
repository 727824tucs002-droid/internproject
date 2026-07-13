import React, { useState } from 'react';
import { Phone, Calendar, Mail, MapPin, CheckCircle, ArrowRight, MessageSquare } from 'lucide-react';

const Contact = ({ onNavigate }) => {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "Private Viewing",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formState.name && formState.email && formState.message) {
      setSubmitted(true);
      setFormState({
        name: "",
        email: "",
        phone: "",
        subject: "Private Viewing",
        message: ""
      });
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  const handleChange = (e) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="pt-32 pb-24 text-luxury-ivory">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] uppercase tracking-ultra text-luxury-gold font-sans font-light">
            Salon Concierge
          </span>
          <h1 className="text-4xl md:text-5xl font-serif font-light uppercase tracking-wider mt-2 mb-4">
            Contact the Maison
          </h1>
          <div className="w-12 h-[1px] bg-luxury-gold/40 mx-auto" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Column: Direct channels and bookings */}
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-4">
              <h2 className="text-xl md:text-2xl font-serif uppercase tracking-wide">
                Direct Inquiry Channels
              </h2>
              <p className="text-xs text-luxury-ivory/60 font-sans font-light leading-relaxed">
                Connect directly with our salon team for immediate assistance with collections, bespoke custom casting, or custom sizing.
              </p>
            </div>

            {/* Inquiries list (Tiffany style layout) */}
            <div className="divide-y divide-luxury-gold/10 border-t border-b border-luxury-gold/10">
              <a
                href="https://wa.me/18008433269?text=Hello%20AURÉLLISE%20concierge,%20I%20would%20like%20to%20arrange%20a%20viewing."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between py-5 group hover:text-luxury-gold transition-colors duration-300"
              >
                <div className="flex items-center space-x-4">
                  <div className="p-2.5 bg-luxury-gold/5 rounded-full border border-luxury-gold/15 group-hover:border-luxury-gold/30">
                    <MessageSquare size={18} className="text-luxury-gold" />
                  </div>
                  <div>
                    <span className="block text-xs uppercase tracking-widest font-sans font-medium">WhatsApp Chat</span>
                    <span className="text-[10px] text-luxury-ivory/50 font-sans font-light">Instant Salon Assistance</span>
                  </div>
                </div>
                <ArrowRight size={16} className="text-luxury-ivory/40 group-hover:text-luxury-gold transition-colors" />
              </a>

              <a
                href="tel:18008433269"
                className="flex items-center justify-between py-5 group hover:text-luxury-gold transition-colors duration-300"
              >
                <div className="flex items-center space-x-4">
                  <div className="p-2.5 bg-luxury-gold/5 rounded-full border border-luxury-gold/15 group-hover:border-luxury-gold/30">
                    <Phone size={18} className="text-luxury-gold" />
                  </div>
                  <div>
                    <span className="block text-xs uppercase tracking-widest font-sans font-medium">Call Concierge</span>
                    <span className="text-[10px] text-luxury-ivory/50 font-sans font-light">+1 (800) 843-3269</span>
                  </div>
                </div>
                <ArrowRight size={16} className="text-luxury-ivory/40 group-hover:text-luxury-gold transition-colors" />
              </a>

              <div className="flex items-center justify-between py-5 group hover:text-luxury-gold transition-all duration-300 cursor-pointer">
                <div className="flex items-center space-x-4">
                  <div className="p-2.5 bg-luxury-gold/5 rounded-full border border-luxury-gold/15 group-hover:border-luxury-gold/30">
                    <Calendar size={18} className="text-luxury-gold" />
                  </div>
                  <div>
                    <span className="block text-xs uppercase tracking-widest font-sans font-medium">Book Salon Appointment</span>
                    <span className="text-[10px] text-luxury-ivory/50 font-sans font-light">In-Store Private Viewings</span>
                  </div>
                </div>
                <ArrowRight size={16} className="text-luxury-ivory/40 group-hover:text-luxury-gold transition-colors" />
              </div>

              <div className="flex items-center justify-between py-5 group hover:text-luxury-gold transition-all duration-300 cursor-pointer">
                <div className="flex items-center space-x-4">
                  <div className="p-2.5 bg-luxury-gold/5 rounded-full border border-luxury-gold/15 group-hover:border-luxury-gold/30">
                    <Calendar size={18} className="text-luxury-gold" />
                  </div>
                  <div>
                    <span className="block text-xs uppercase tracking-widest font-sans font-medium">Virtual Consultation</span>
                    <span className="text-[10px] text-luxury-ivory/50 font-sans font-light">Video call with Gemologist</span>
                  </div>
                </div>
                <ArrowRight size={16} className="text-luxury-ivory/40 group-hover:text-luxury-gold transition-colors" />
              </div>

              <div
                onClick={() => onNavigate && onNavigate('locations')}
                className="flex items-center justify-between py-5 group hover:text-luxury-gold transition-all duration-300 cursor-pointer"
              >
                <div className="flex items-center space-x-4">
                  <div className="p-2.5 bg-luxury-gold/5 rounded-full border border-luxury-gold/15 group-hover:border-luxury-gold/30">
                    <MapPin size={18} className="text-luxury-gold" />
                  </div>
                  <div>
                    <span className="block text-xs uppercase tracking-widest font-sans font-medium">Visit Our Boutiques</span>
                    <span className="text-[10px] text-luxury-ivory/50 font-sans font-light">5 Worldwide Salon Locations</span>
                  </div>
                </div>
                <ArrowRight size={16} className="text-luxury-ivory/40 group-hover:text-luxury-gold transition-colors" />
              </div>
            </div>

            {/* Address & Hours */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-xs font-sans font-light tracking-wide">
              <div className="space-y-2">
                <h3 className="uppercase text-luxury-gold tracking-widest font-medium flex items-center space-x-1.5">
                  <MapPin size={14} />
                  <span>The Salon</span>
                </h3>
                <p className="text-luxury-ivory/70 leading-relaxed">
                  AURÉLLISE S.A.<br />
                  730 Fifth Avenue, 18th Floor<br />
                  New York, NY 10019
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="uppercase text-luxury-gold tracking-widest font-medium flex items-center space-x-1.5">
                  <span>Hours</span>
                </h3>
                <p className="text-luxury-ivory/70 leading-relaxed">
                  Monday &ndash; Saturday:<br />
                  10:00 AM &ndash; 7:00 PM EST<br />
                  Sunday: By Private Salon Appt Only
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Contact form */}
          <div className="lg:col-span-7 bg-luxury-gold/5 border border-luxury-gold/10 p-6 md:p-10 rounded-sm">
            <h2 className="text-2xl font-serif uppercase tracking-wide mb-6">
              Online Consultation Request
            </h2>
            <p className="text-xs text-luxury-ivory/60 font-sans font-light mb-8 leading-relaxed">
              For collection catalogs, custom bridal commissions, or wholesale enquiries, please complete the form below. A salon representative will reply within one business day.
            </p>

            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="flex justify-center text-luxury-gold">
                  <CheckCircle size={48} className="stroke-[1.5]" />
                </div>
                <h3 className="text-xl font-serif uppercase tracking-widest text-luxury-gold">
                  Inquiry Registered
                </h3>
                <p className="text-xs text-luxury-ivory/75 font-sans font-light tracking-wide max-w-sm mx-auto leading-relaxed">
                  Thank you for contacting AURÉLLISE. Our salon concierge will be in touch shortly to assist you.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-ultra text-luxury-gold font-sans font-light">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formState.name}
                      onChange={handleChange}
                      required
                      className="w-full bg-transparent border border-luxury-gold/25 focus:border-luxury-gold px-4 py-3 text-xs text-luxury-ivory font-sans focus:outline-none transition-colors rounded-sm"
                      placeholder="e.g. Eleanor Vance"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-ultra text-luxury-gold font-sans font-light">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formState.email}
                      onChange={handleChange}
                      required
                      className="w-full bg-transparent border border-luxury-gold/25 focus:border-luxury-gold px-4 py-3 text-xs text-luxury-ivory font-sans focus:outline-none transition-colors rounded-sm"
                      placeholder="e.g. eleanor@vance.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-ultra text-luxury-gold font-sans font-light">
                      Phone Number (Optional)
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formState.phone}
                      onChange={handleChange}
                      className="w-full bg-transparent border border-luxury-gold/25 focus:border-luxury-gold px-4 py-3 text-xs text-luxury-ivory font-sans focus:outline-none transition-colors rounded-sm"
                      placeholder="e.g. +1 555-0199"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-ultra text-luxury-gold font-sans font-light">
                      Topic
                    </label>
                    <select
                      name="subject"
                      value={formState.subject}
                      onChange={handleChange}
                      className="w-full bg-[#050505] border border-luxury-gold/25 focus:border-luxury-gold px-4 py-3 text-xs text-luxury-ivory font-sans focus:outline-none transition-colors rounded-sm"
                    >
                      <option value="Private Viewing">Request Private Viewing</option>
                      <option value="Bespoke Commission">Bespoke Diamond Commission</option>
                      <option value="Sizing & Custody">Sizing & Concierge Support</option>
                      <option value="General Inquiry">General Information</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-ultra text-luxury-gold font-sans font-light">
                    Message Details *
                  </label>
                  <textarea
                    name="message"
                    value={formState.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full bg-transparent border border-luxury-gold/25 focus:border-luxury-gold px-4 py-3 text-xs text-luxury-ivory font-sans focus:outline-none transition-colors rounded-sm resize-none"
                    placeholder="Describe your request in detail..."
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full btn-luxury-solid py-4 text-xs uppercase tracking-widest font-sans font-medium"
                  >
                    Submit Request
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
