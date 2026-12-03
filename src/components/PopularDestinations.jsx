import React, { useState } from 'react';
import { Star, MapPin, Clock, ArrowRight } from 'lucide-react';
import { POPULAR_DESTINATIONS } from '../data/travelData';

export default function PopularDestinations({ onOpenBooking, currency }) {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Destinations' },
    { id: 'domestic', label: 'India Specials' },
    { id: 'international', label: 'International' },
    { id: 'maharashtra', label: 'Nashik & Maharashtra' },
  ];

  const filteredDestinations = activeCategory === 'all' 
    ? POPULAR_DESTINATIONS 
    : POPULAR_DESTINATIONS.filter(item => item.category === activeCategory);

  const formatPrice = (inrString) => {
    if (currency === 'USD') {
      const num = parseInt(inrString.replace(/[^0-9]/g, ''));
      const usd = Math.round(num / 86);
      return `$${usd}`;
    }
    return inrString;
  };

  // Top featured cards matching reference image
  const seaBeach = POPULAR_DESTINATIONS.find(d => d.id === 'sea-beach') || POPULAR_DESTINATIONS[0];
  const burjKhalifa = POPULAR_DESTINATIONS.find(d => d.id === 'burj-khalifa') || POPULAR_DESTINATIONS[1];
  
  // Bottom 3 cards matching reference image
  const bottomCards = POPULAR_DESTINATIONS.filter(d => ['taj-mahal', 'china-wall', 'coliseum-italia', 'nashik-vineyard'].includes(d.id));

  return (
    <section id="destinations" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Section Header matching reference */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600 block mb-1">
            Top Rated Getaways
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Most Popular Destination
          </h2>
          <p className="text-sm text-slate-500 mt-1 max-w-xl">
            Handcrafted holiday packages tailored with luxury stays, verified guides, and smooth transportation.
          </p>
        </div>

        {/* Filter categories */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                activeCategory === cat.id
                  ? 'bg-slate-900 text-white shadow'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* When filtering by specific category, show flexible grid; else show the exact reference 5-card layout */}
      {activeCategory === 'all' ? (
        <div className="space-y-6">
          
          {/* Top Row: Wide card (Sea Beach View) + Tall card (burj khalifa View) matching reference */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Wide Card 1: Sea Beach View (approx 7 or 8 cols) */}
            <div className="lg:col-span-7 group relative h-[380px] sm:h-[420px] rounded-3xl overflow-hidden shadow-xl border border-slate-100 transition-all duration-300 hover:shadow-2xl">
              <img
                src={seaBeach.image}
                alt={seaBeach.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
              
              {/* Badge top-left */}
              <div className="absolute top-5 left-5">
                <span className="px-3 py-1 rounded-full text-[11px] font-extrabold bg-white/20 backdrop-blur-md text-white border border-white/30">
                  {seaBeach.badge}
                </span>
              </div>

              {/* Price & Rating top-right */}
              <div className="absolute top-5 right-5 flex items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-900/80 backdrop-blur-md text-emerald-400 border border-slate-700">
                  {formatPrice(seaBeach.price)}
                </span>
                <div className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-400 text-slate-950">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <span>{seaBeach.rating}</span>
                </div>
              </div>

              {/* Bottom Content matching reference label "Sea Beach View" & "Book Now" */}
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                <div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                    {seaBeach.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-200 mt-1 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-emerald-400" />
                    <span>{seaBeach.location}</span>
                    <span className="text-slate-400">&bull;</span>
                    <Clock className="w-4 h-4 text-emerald-400" />
                    <span>{seaBeach.duration}</span>
                  </p>
                </div>

                <button
                  onClick={() => onOpenBooking(seaBeach)}
                  className="px-5 py-2.5 rounded-full bg-white/90 hover:bg-white text-slate-900 font-bold text-xs uppercase tracking-wider shadow-lg hover:scale-105 transition active:scale-95 whitespace-nowrap"
                >
                  Book Now
                </button>
              </div>
            </div>

            {/* Tall Card 2: burj khalifa View (approx 5 cols) */}
            <div className="lg:col-span-5 group relative h-[380px] sm:h-[420px] rounded-3xl overflow-hidden shadow-xl border border-slate-100 transition-all duration-300 hover:shadow-2xl">
              <img
                src={burjKhalifa.image}
                alt={burjKhalifa.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
              
              {/* Badge top-left */}
              <div className="absolute top-5 left-5">
                <span className="px-3 py-1 rounded-full text-[11px] font-extrabold bg-white/20 backdrop-blur-md text-white border border-white/30">
                  {burjKhalifa.badge}
                </span>
              </div>

              {/* Price & Rating top-right */}
              <div className="absolute top-5 right-5 flex items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-900/80 backdrop-blur-md text-emerald-400 border border-slate-700">
                  {formatPrice(burjKhalifa.price)}
                </span>
                <div className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-400 text-slate-950">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <span>{burjKhalifa.rating}</span>
                </div>
              </div>

              {/* Bottom Content matching reference "burj khalifa View" & "Book Now" */}
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                <div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                    {burjKhalifa.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-200 mt-1 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-emerald-400" />
                    <span>{burjKhalifa.location}</span>
                  </p>
                </div>

                <button
                  onClick={() => onOpenBooking(burjKhalifa)}
                  className="px-5 py-2.5 rounded-full bg-white/90 hover:bg-white text-slate-900 font-bold text-xs uppercase tracking-wider shadow-lg hover:scale-105 transition active:scale-95 whitespace-nowrap"
                >
                  Book Now
                </button>
              </div>
            </div>

          </div>

          {/* Bottom Row: 3 equal cards (Tajmahal View, China Wall View, coliseum Italia View) matching reference */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {bottomCards.slice(0, 3).map((item) => (
              <div
                key={item.id}
                className="group relative h-[300px] sm:h-[320px] rounded-3xl overflow-hidden shadow-lg border border-slate-100 transition-all duration-300 hover:shadow-2xl"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"></div>

                {/* Top badges */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-white/20 backdrop-blur-md text-white border border-white/20">
                    {item.badge}
                  </span>
                  <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-slate-900/80 text-emerald-400 border border-slate-700">
                    {formatPrice(item.price)}
                  </span>
                </div>

                {/* Bottom title & Book Now button */}
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-white tracking-tight leading-tight">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-300 mt-0.5 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{item.location}</span>
                    </p>
                  </div>

                  <button
                    onClick={() => onOpenBooking(item)}
                    className="px-4 py-2 rounded-full bg-white/90 hover:bg-white text-slate-900 font-bold text-[11px] uppercase tracking-wider shadow hover:scale-105 transition active:scale-95"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      ) : (
        /* Filtered Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDestinations.map((item) => (
            <div
              key={item.id}
              className="group relative h-[340px] rounded-3xl overflow-hidden shadow-lg border border-slate-100 transition-all duration-300 hover:shadow-2xl"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent"></div>

              <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-white/20 backdrop-blur-md text-white">
                  {item.badge}
                </span>
                <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-slate-900/80 text-emerald-400">
                  {formatPrice(item.price)}
                </span>
              </div>

              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-300 mt-0.5">
                    {item.location} &bull; {item.duration}
                  </p>
                </div>

                <button
                  onClick={() => onOpenBooking(item)}
                  className="px-4 py-2 rounded-full bg-white text-slate-900 font-bold text-xs uppercase tracking-wider shadow hover:scale-105 transition"
                >
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

    </section>
  );
}
