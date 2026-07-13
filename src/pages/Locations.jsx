import React, { useState, useEffect, useRef } from 'react';
import { MapPin, Phone, Mail, Clock, Compass, ExternalLink, MessageSquare, Search, Navigation } from 'lucide-react';
import { locations } from '../data/locations';

const Locations = ({ onNavigate }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCountry, setSelectedCountry] = useState("All");
  const [selectedCity, setSelectedCity] = useState("All");
  const [selectedBoutique, setSelectedBoutique] = useState(locations[0]);
  const [userCoords, setUserCoords] = useState(null);
  const [nearestBoutiqueId, setNearestBoutiqueId] = useState(null);
  const [distances, setDistances] = useState({}); // id -> distance string

  const [leafletLoaded, setLeafletLoaded] = useState(false);
  const [mapError, setMapError] = useState(false);

  const mapRef = useRef(null);
  const leafletMapInstanceRef = useRef(null);
  const markersRef = useRef({});

  // Dynamic filter lists
  const countries = ["All", ...new Set(locations.map(loc => loc.country))];
  const cities = ["All", ...new Set(
    locations
      .filter(loc => selectedCountry === "All" || loc.country === selectedCountry)
      .map(loc => loc.city)
  )];

  // Reset selected city to All if country changes
  useEffect(() => {
    setSelectedCity("All");
  }, [selectedCountry]);

  // Load Leaflet dynamically from CDN
  useEffect(() => {
    if (window.L) {
      setLeafletLoaded(true);
      return;
    }

    try {
      // Load Leaflet CSS
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      link.onerror = () => setMapError(true);
      document.head.appendChild(link);

      // Load Leaflet JS
      const script = document.createElement('script');
      script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
      script.async = true;
      script.onload = () => {
        if (window.L) {
          setLeafletLoaded(true);
        } else {
          setMapError(true);
        }
      };
      script.onerror = () => setMapError(true);
      document.body.appendChild(script);
    } catch (e) {
      console.error("Failed to load Leaflet resources dynamically:", e);
      setMapError(true);
    }
  }, []);

  // Haversine formula to compute distance in miles
  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 3958.8; // Radius of the Earth in miles
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  const handleFindNearest = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setUserCoords({ latitude, longitude });

          let minDistance = Infinity;
          let nearestId = null;
          const calculatedDistances = {};

          locations.forEach((loc) => {
            const dist = calculateDistance(latitude, longitude, loc.lat, loc.lng);
            calculatedDistances[loc.id] = `${dist.toFixed(1)} miles`;
            if (dist < minDistance) {
              minDistance = dist;
              nearestId = loc.id;
            }
          });

          setDistances(calculatedDistances);
          setNearestBoutiqueId(nearestId);

          // Auto-select the nearest boutique
          const nearest = locations.find((l) => l.id === nearestId);
          if (nearest) {
            setSelectedBoutique(nearest);
          }
        },
        (error) => {
          console.warn("Geolocation access denied or failed:", error);
          alert("We couldn't retrieve your location. Showing boutique listing normally.");
        }
      );
    } else {
      alert("Geolocation is not supported by your browser.");
    }
  };

  // Helper to determine Open/Closed status in location timezone
  const getBoutiqueStatus = (timezone) => {
    try {
      const formatter = new Intl.DateTimeFormat('en-US', {
        timeZone: timezone,
        hour: 'numeric',
        minute: 'numeric',
        hour12: false,
        weekday: 'short'
      });
      const parts = formatter.formatToParts(new Date());
      const partMap = Object.fromEntries(parts.map(p => [p.type, p.value]));
      const hour = parseInt(partMap.hour, 10);
      const min = parseInt(partMap.minute, 10);
      const day = partMap.weekday;

      const currentDecimalTime = hour + min / 60;
      let isOpen = false;

      if (timezone.includes("New_York") || timezone.includes("Paris")) {
        if (day !== "Sun") {
          isOpen = currentDecimalTime >= 10 && currentDecimalTime < 19;
        }
      } else if (timezone.includes("London")) {
        if (day !== "Sun") {
          isOpen = currentDecimalTime >= 10 && currentDecimalTime < 18.5;
        } else {
          isOpen = currentDecimalTime >= 12 && currentDecimalTime < 17;
        }
      } else if (timezone.includes("Dubai")) {
        if (["Fri", "Sat", "Sun"].includes(day)) {
          isOpen = currentDecimalTime >= 10 && currentDecimalTime < 24;
        } else {
          isOpen = currentDecimalTime >= 10 && currentDecimalTime < 23;
        }
      } else if (timezone.includes("Tokyo")) {
        isOpen = currentDecimalTime >= 10.5 && currentDecimalTime < 20.5;
      }

      return isOpen ? { text: "Open Now", open: true } : { text: "Closed", open: false };
    } catch (err) {
      return { text: "Open Now", open: true }; // Fallback
    }
  };

  // Filter boutiques based on search query and dropdown selections
  const filteredBoutiques = locations.filter((loc) => {
    const query = searchQuery.toLowerCase().trim();
    const matchesSearch =
      query === "" ||
      loc.city.toLowerCase().includes(query) ||
      loc.country.toLowerCase().includes(query) ||
      loc.name.toLowerCase().includes(query) ||
      loc.address.toLowerCase().includes(query);

    const matchesCountry = selectedCountry === "All" || loc.country === selectedCountry;
    const matchesCity = selectedCity === "All" || loc.city === selectedCity;

    return matchesSearch && matchesCountry && matchesCity;
  });

  // URL for Google Maps directions
  const getDirectionsUrl = (loc) => {
    return `https://www.google.com/maps/dir/?api=1&destination=${loc.lat},${loc.lng}`;
  };

  // Initialize and update Leaflet Map
  useEffect(() => {
    if (!leafletLoaded || !mapRef.current || mapError) return;

    const L = window.L;

    try {
      if (!leafletMapInstanceRef.current) {
        // Initialize Map Instance
        leafletMapInstanceRef.current = L.map(mapRef.current, {
          zoomControl: false,
          attributionControl: false
        }).setView([selectedBoutique.lat, selectedBoutique.lng], 13);

        // Zoom control in top right
        L.control.zoom({ position: 'topright' }).addTo(leafletMapInstanceRef.current);

        // Dark Matte Tile Layer matching the luxury layout
        L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
          maxZoom: 20
        }).addTo(leafletMapInstanceRef.current);
      }

      // Remove existing markers
      Object.keys(markersRef.current).forEach((key) => {
        markersRef.current[key].remove();
      });
      markersRef.current = {};

      // Draw new markers
      filteredBoutiques.forEach((loc) => {
        // Custom Luxury Gold pulsing pin HTML Marker
        const goldIcon = L.divIcon({
          html: `
            <div class="relative flex items-center justify-center">
              <div class="w-4 h-4 bg-[#D4AF37] rounded-full border-2 border-[#050505] shadow-[0_0_10px_#D4AF37] animate-pulse"></div>
              <div class="absolute -bottom-1.5 w-2.5 h-2.5 bg-[#D4AF37] rotate-45 border-r-2 border-b-2 border-[#050505]"></div>
            </div>
          `,
          className: 'custom-gold-marker',
          iconSize: [24, 24],
          iconAnchor: [12, 24]
        });

        const status = getBoutiqueStatus(loc.timezone);
        const popupContent = `
          <div class="text-left font-sans p-1 max-w-[220px]">
            <h4 class="font-serif text-sm font-medium text-[#F5F5F0] mb-1">${loc.name}</h4>
            <p class="text-[11px] text-neutral-400 mb-2 leading-relaxed">${loc.address}</p>
            <p class="text-[10px] text-neutral-300 font-light mb-1"><b>Phone:</b> ${loc.phone}</p>
            <p class="text-[10px] text-neutral-300 font-light mb-2"><b>Hours:</b> ${loc.hours.weekday}</p>
            <div class="flex justify-between items-center mb-3">
              <span class="inline-block text-[9px] uppercase tracking-wider font-semibold ${status.open ? 'text-emerald-400' : 'text-red-400'}">
                ${status.text}
              </span>
            </div>
            <a href="https://www.google.com/maps/dir/?api=1&destination=${loc.lat},${loc.lng}" target="_blank" rel="noopener noreferrer" class="block w-full text-center bg-[#D4AF37] hover:bg-[#F7E7B6] text-[#050505] py-2 text-[9px] font-semibold uppercase tracking-wider rounded-sm transition-all duration-300 shadow-md">
              Get Directions
            </a>
          </div>
        `;

        const marker = L.marker([loc.lat, loc.lng], { icon: goldIcon })
          .addTo(leafletMapInstanceRef.current)
          .bindPopup(popupContent, { 
            closeButton: false,
            offset: L.point(0, -18)
          });

        marker.on('click', () => {
          setSelectedBoutique(loc);
        });

        markersRef.current[loc.id] = marker;
      });

      // Focus map on the selected boutique
      if (selectedBoutique) {
        leafletMapInstanceRef.current.setView([selectedBoutique.lat, selectedBoutique.lng], 13);
        const targetMarker = markersRef.current[selectedBoutique.id];
        if (targetMarker) {
          setTimeout(() => {
            targetMarker.openPopup();
          }, 100);
        }
      }
    } catch (err) {
      console.error("Error setting up Leaflet Map:", err);
      setMapError(true);
    }
  }, [leafletLoaded, filteredBoutiques, selectedBoutique, mapError]);

  const handleBoutiqueSelect = (loc) => {
    setSelectedBoutique(loc);
  };

  const isLoadingMap = !leafletLoaded && !mapError;

  return (
    <div className="pt-32 pb-24 text-luxury-ivory">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Page Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] uppercase tracking-ultra text-luxury-gold font-sans font-light">
            Our Boutiques
          </span>
          <h1 className="text-4xl md:text-5xl font-serif font-light uppercase tracking-wider mt-2 mb-4">
            AURÉLLISE Worldwide
          </h1>
          <div className="w-12 h-[1px] bg-luxury-gold/40 mx-auto mb-4" />
          <p className="text-xs text-luxury-ivory/60 uppercase font-sans font-light tracking-widest">
            Step into our global salons for a private fine jewelry consultation.
          </p>
        </div>

        {/* Top Control Bar: Search, Country, City Filter & Geolocation */}
        <div className="flex flex-col xl:flex-row gap-4 items-stretch xl:items-center justify-between border-t border-b border-luxury-gold/15 py-6 mb-12">
          
          {/* Search and Filters wrapper */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 flex-grow max-w-4xl">
            {/* Search Box */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search boutique..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent border border-luxury-gold/25 focus:border-luxury-gold px-4 py-3 pl-10 text-xs text-luxury-ivory font-sans focus:outline-none transition-colors rounded-sm"
              />
              <Search size={14} className="absolute left-3.5 top-3.5 text-luxury-gold/60" />
            </div>

            {/* Country Selector */}
            <div className="flex items-center space-x-2">
              <span className="text-[10px] uppercase tracking-widest text-luxury-ivory/40 font-sans flex-shrink-0">Country:</span>
              <select
                value={selectedCountry}
                onChange={(e) => setSelectedCountry(e.target.value)}
                className="w-full bg-[#050505] border border-luxury-gold/25 focus:border-luxury-gold px-3 py-3 text-xs text-luxury-ivory font-sans focus:outline-none transition-colors rounded-sm cursor-pointer"
              >
                {countries.map((c) => (
                  <option key={c} value={c}>{c === "All" ? "All Countries" : c}</option>
                ))}
              </select>
            </div>

            {/* City Selector */}
            <div className="flex items-center space-x-2">
              <span className="text-[10px] uppercase tracking-widest text-luxury-ivory/40 font-sans flex-shrink-0">City:</span>
              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="w-full bg-[#050505] border border-luxury-gold/25 focus:border-luxury-gold px-3 py-3 text-xs text-luxury-ivory font-sans focus:outline-none transition-colors rounded-sm cursor-pointer"
              >
                {cities.map((c) => (
                  <option key={c} value={c}>{c === "All" ? "All Cities" : c}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Use My Location Button */}
          <button
            onClick={handleFindNearest}
            className="btn-luxury-outline px-6 py-3.5 text-xs uppercase tracking-widest font-sans flex items-center justify-center space-x-2 luxury-interactive flex-shrink-0"
          >
            <Compass size={14} />
            <span>Use My Location</span>
          </button>
        </div>

        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Boutique Cards List */}
          <div className="lg:col-span-5 space-y-6 max-h-[700px] overflow-y-auto pr-2 custom-scrollbar">
            {filteredBoutiques.length > 0 ? (
              filteredBoutiques.map((loc) => {
                const isSelected = selectedBoutique && selectedBoutique.id === loc.id;
                const status = getBoutiqueStatus(loc.timezone);
                const isNearest = loc.id === nearestBoutiqueId;

                return (
                  <div
                    key={loc.id}
                    onClick={() => handleBoutiqueSelect(loc)}
                    className={`p-5 rounded-sm border cursor-pointer transition-all duration-500 luxury-interactive text-left ${
                      isSelected
                        ? "bg-luxury-gold/10 border-luxury-gold"
                        : "bg-luxury-gold/5 border-luxury-gold/10 hover:border-luxury-gold/30"
                    }`}
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        {/* Nearest Badge */}
                        {isNearest && (
                          <span className="inline-block bg-luxury-gold text-luxury-black text-[9px] font-sans font-bold tracking-wider px-2 py-0.5 uppercase mb-1.5 rounded-sm">
                            Nearest Boutique
                          </span>
                        )}
                        <h3 className="text-lg font-serif font-light text-luxury-ivory group-hover:text-luxury-gold transition-colors">
                          {loc.name}
                        </h3>
                        <p className="text-[11px] text-luxury-gold font-sans font-light mt-0.5">
                          {loc.city}, {loc.country}
                        </p>
                      </div>

                      {/* Open/Closed status */}
                      <span className="flex items-center space-x-1.5">
                        <span className={`w-1.5 h-1.5 rounded-full ${status.open ? 'bg-emerald-400' : 'bg-red-400'}`} />
                        <span className={`text-[9px] font-sans uppercase tracking-widest ${status.open ? 'text-emerald-400' : 'text-red-400'}`}>
                          {status.text}
                        </span>
                      </span>
                    </div>

                    <div className="aspect-video w-full overflow-hidden border border-luxury-gold/10 mb-4 bg-neutral-900">
                      <img
                        src={loc.image}
                        alt={loc.name}
                        className="w-full h-full object-cover opacity-80"
                      />
                    </div>

                    <div className="space-y-2.5 text-xs font-sans font-light tracking-wide text-luxury-ivory/80">
                      <p className="flex items-start space-x-2">
                        <MapPin size={13} className="text-luxury-gold mt-0.5 flex-shrink-0" />
                        <span>{loc.address}</span>
                      </p>
                      <p className="flex items-start space-x-2">
                        <Clock size={13} className="text-luxury-gold mt-0.5 flex-shrink-0" />
                        <span className="leading-relaxed">
                          {loc.hours.weekday}
                          <br />
                          {loc.hours.weekend}
                        </span>
                      </p>
                      {distances[loc.id] && (
                        <p className="text-[10px] text-luxury-gold font-sans font-semibold uppercase tracking-wider flex items-center space-x-1.5">
                          <Compass size={11} />
                          <span>Distance: {distances[loc.id]}</span>
                        </p>
                      )}
                    </div>

                    {/* Direct Contact links on Card */}
                    <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-luxury-gold/10">
                      <a
                        href={`tel:${loc.phone.replace(/[^+\d]/g, '')}`}
                        className="flex flex-col items-center justify-center py-2 bg-luxury-black/30 border border-luxury-gold/10 hover:border-luxury-gold text-[9px] uppercase tracking-wider font-sans rounded-sm transition-colors text-center"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Phone size={12} className="text-luxury-gold mb-1" />
                        Call
                      </a>
                      <a
                        href={loc.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex flex-col items-center justify-center py-2 bg-luxury-black/30 border border-luxury-gold/10 hover:border-emerald-500 text-[9px] uppercase tracking-wider font-sans rounded-sm transition-colors text-emerald-400 hover:text-emerald-300 text-center"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <MessageSquare size={12} className="mb-1" />
                        WhatsApp
                      </a>
                      <a
                        href={`mailto:${loc.email}`}
                        className="flex flex-col items-center justify-center py-2 bg-luxury-black/30 border border-luxury-gold/10 hover:border-luxury-gold text-[9px] uppercase tracking-wider font-sans rounded-sm transition-colors text-center"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Mail size={12} className="text-luxury-gold mb-1" />
                        Email
                      </a>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="py-12 text-center border border-dashed border-luxury-gold/15 rounded-sm">
                <p className="text-sm font-sans font-light text-luxury-ivory/60">
                  No boutiques match your search query.
                </p>
              </div>
            )}
          </div>

          {/* Right Column: Interactive Map + Selected Boutique Detailed Info Card */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Interactive Map Box */}
            <div className="w-full aspect-[4/3] sm:aspect-video lg:aspect-[4/3] bg-neutral-950 border border-luxury-gold/15 rounded-sm overflow-hidden relative shadow-2xl">
              
              {/* Map Loading overlay */}
              {isLoadingMap && (
                <div className="absolute inset-0 bg-[#050505]/90 flex flex-col items-center justify-center z-20 space-y-4">
                  <div className="w-8 h-8 border border-luxury-gold border-t-transparent rounded-full animate-spin"></div>
                  <p className="text-[10px] uppercase tracking-widest text-luxury-gold/80 font-sans font-light">Initializing Boutique Map...</p>
                </div>
              )}

              {/* Map Load Error fallback */}
              {mapError && (
                <div className="absolute inset-0 bg-[#050505]/95 flex flex-col items-center justify-center z-20 p-6 text-center space-y-4 border border-luxury-gold/20">
                  <MapPin className="text-luxury-gold stroke-[1.2]" size={36} />
                  <p className="text-sm font-serif text-luxury-champagne uppercase tracking-wider">Map Load Interrupted</p>
                  <p className="text-xs text-luxury-ivory/60 font-sans max-w-xs leading-relaxed">
                    We are unable to load the interactive map view. Please use the directions link on the boutique cards below to open in Google Maps directly.
                  </p>
                </div>
              )}

              {/* Map Canvas Div */}
              <div ref={mapRef} className="w-full h-full border-0 z-10" />
            </div>

            {/* Selected Salon Highlights */}
            {selectedBoutique && (
              <div className="bg-luxury-gold/5 border border-luxury-gold/10 p-6 rounded-sm text-left space-y-4">
                <h2 className="text-xl md:text-2xl font-serif font-light uppercase tracking-wide border-b border-luxury-gold/10 pb-3">
                  {selectedBoutique.name} Boutique Details
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-[10px] uppercase tracking-ultra text-luxury-gold font-sans font-light mb-1">
                      Showroom Address
                    </h4>
                    <p className="text-sm font-sans font-light leading-relaxed text-luxury-ivory/90">
                      {selectedBoutique.address}
                      <br />
                      {selectedBoutique.city}, {selectedBoutique.country}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-[10px] uppercase tracking-ultra text-luxury-gold font-sans font-light mb-1">
                      Liaison Salon Contacts
                    </h4>
                    <p className="text-sm font-sans font-light leading-relaxed text-luxury-ivory/90">
                      Phone: {selectedBoutique.phone}
                      <br />
                      Email: {selectedBoutique.email}
                    </p>
                  </div>
                </div>
                
                <div className="pt-4 flex flex-col sm:flex-row gap-3">
                  <a
                    href={getDirectionsUrl(selectedBoutique)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-luxury-solid px-6 py-3.5 text-xs uppercase tracking-widest font-sans font-medium flex items-center justify-center space-x-2 flex-grow luxury-interactive"
                  >
                    <Navigation size={13} />
                    <span>Get Directions</span>
                  </a>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(selectedBoutique.name + ' ' + selectedBoutique.city)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-luxury-outline px-6 py-3.5 text-xs uppercase tracking-widest font-sans flex items-center justify-center space-x-2 luxury-interactive"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink size={13} />
                  </a>
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default Locations;
