import React from 'react';

const About = ({ onNavigate }) => {
  return (
    <div className="pt-32 pb-24 text-luxury-ivory">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Editorial Title */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-[10px] uppercase tracking-ultra text-luxury-gold font-sans font-light">
            The Story of the Maison
          </span>
          <h1 className="text-4xl md:text-6xl font-serif font-light uppercase tracking-wider mt-2 mb-6">
            AURÉLLISE Heritage
          </h1>
          <div className="w-12 h-[1px] bg-luxury-gold/40 mx-auto mb-6" />
          <p className="text-sm font-sans font-light text-luxury-ivory/70 tracking-widest leading-relaxed uppercase">
            ESTABLISHED IN 2021 &mdash; ARCHITECTURAL SYMMETRY, VOLUMETRIC ELEGANCE, AND ETHICAL PERFECTION.
          </p>
        </div>

        {/* Section 1: The Atelier & Craftsmanship */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-28">
          <div className="lg:col-span-7 space-y-6">
            <span className="text-[9px] uppercase tracking-widest text-luxury-gold font-sans font-light">
              Chapter I
            </span>
            <h2 className="text-2xl md:text-4xl font-serif uppercase tracking-wide">
              The Artisan Atelier
            </h2>
            <p className="text-sm font-sans font-light leading-relaxed tracking-wide text-luxury-ivory/80">
              Inside our quiet atelier, time bends to the will of the master jeweler. We reject the rapid pace of mass manufacturing in favor of the slow, deliberate methods of high jewelry. Every wax mold is carved by hand, and every casting is examined under extreme magnification for structural purity.
            </p>
            <p className="text-sm font-sans font-light leading-relaxed tracking-wide text-luxury-ivory/80">
              Our signature alloy &mdash; **Champagne Gold** &mdash; is the result of years of metallurgical research. By combining pure gold with precise ratios of palladium and silver, we created a metal that glows with a soft, warm candlelit radiance, complementing all skin tones without the harsh, brassy yellow of traditional alloys.
            </p>
          </div>
          <div className="lg:col-span-5 relative">
            <div className="aspect-[4/5] bg-neutral-950 overflow-hidden border border-luxury-gold/15 rounded-sm">
              <img
                src="https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?q=80&w=800&auto=format&fit=crop"
                alt="Golden metal processing"
                className="w-full h-full object-cover opacity-60"
              />
            </div>
          </div>
        </section>

        {/* Section 2: Diamond Sourcing Standards */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-28">
          <div className="lg:col-span-5 order-2 lg:order-1 relative">
            <div className="aspect-[4/5] bg-neutral-950 overflow-hidden border border-luxury-gold/15 rounded-sm">
              <img
                src="https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop"
                alt="Emerald inspection"
                className="w-full h-full object-cover opacity-60"
              />
            </div>
          </div>
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
            <span className="text-[9px] uppercase tracking-widest text-luxury-gold font-sans font-light">
              Chapter II
            </span>
            <h2 className="text-2xl md:text-4xl font-serif uppercase tracking-wide">
              The Antwerp Seal
            </h2>
            <p className="text-sm font-sans font-light leading-relaxed tracking-wide text-luxury-ivory/80">
              We believe a gemstone's beauty is hollow without a pure origin. AURÉLLISE works strictly with certified miners who adhere to the highest ecological and social standards.
            </p>
            <p className="text-sm font-sans font-light leading-relaxed tracking-wide text-luxury-ivory/80">
              Our diamonds are sourced from established Antwerp trading partners who guarantee conflict-free origin under the Kimberley Process. Furthermore, 100% of the gold used in our jewelry pieces is recycled, reducing our carbon footprint and avoiding destructive open-pit mining practices.
            </p>
          </div>
        </section>

        {/* Section 3: Vision of the Founder */}
        <section className="bg-luxury-gold/5 border border-luxury-gold/15 p-8 md:p-16 rounded-sm text-center max-w-4xl mx-auto space-y-6">
          <span className="text-[9px] uppercase tracking-widest text-luxury-gold font-sans font-light">
            Maison Philosophy
          </span>
          <h2 className="text-2xl md:text-3xl font-serif uppercase tracking-wide">
            "Jewelry is structural poetry."
          </h2>
          <p className="text-xs md:text-sm font-sans font-light text-luxury-ivory/70 leading-relaxed uppercase tracking-widest max-w-xl mx-auto">
            &mdash; Aurélia Thorne, Creative Director & Founder
          </p>
          <p className="text-sm font-sans font-light leading-relaxed tracking-wide max-w-2xl mx-auto text-luxury-ivory/85">
            "A fine piece of jewelry does not simply sit on the body; it interacts with it. It captures the surrounding light, creates depth, and tells an intimate story. We design each piece to be an architectural monument that can be passed down through generations."
          </p>
          <div className="pt-4">
            <button
              onClick={() => onNavigate("product-list")}
              className="btn-luxury-solid px-8 py-3.5 text-xs uppercase tracking-widest font-sans font-medium"
            >
              Browse The Collections
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
