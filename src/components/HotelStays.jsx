import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, MapPin, Star, Wifi, Coffee, Utensils, ShieldCheck } from 'lucide-react';
import { HOTEL_STAYS } from '../data/travelData';

export default function HotelStays({ onOpenBooking, currency }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? HOTEL_STAYS.length - 3 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev >= HOTEL_STAYS.length - 3 ? 0 : prev + 1));
  };

  const formatStayPrice = (stay) => {
    if (currency === 'USD') {
      return {
        current: `$${stay.priceUSD}`,
        original: `$${stay.originalUSD}`
      };
    }
    return {
      current: `₹${stay.priceINR.toLocaleString('en-IN')}`,
      original: `₹${stay.originalINR.toLocaleString('en-IN')}`
    };
  };

  return (
    <section id="stays" className="py-20 bg-slate-50 border-y border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header matching reference: Find and Book Your Perfect Stay Easily */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600 block mb-1">
              Curated Accommodations
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Find and Book Your Perfect Stay Easily
            </h2>
            <p className="text-sm text-slate-500 mt-1 max-w-xl">
              Handpicked 4-star, 5-star, and boutique vineyard villas offering unmatched comfort and verified guest ratings.
            </p>
          </div>

          {/* Carousel Arrows matching reference `< >` */}
          <div className="flex items-center gap-2">
            <button
              onClick={prevSlide}
              className="w-10 h-10 rounded-full border border-slate-300 bg-white hover:bg-slate-900 hover:text-white hover:border-slate-900 flex items-center justify-center transition-all shadow-sm active:scale-95"
              aria-label="Previous stays"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextSlide}
              className="w-10 h-10 rounded-full border border-slate-300 bg-white hover:bg-slate-900 hover:text-white hover:border-slate-900 flex items-center justify-center transition-all shadow-sm active:scale-95"
              aria-label="Next stays"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* 3-Card Carousel Grid matching reference */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {HOTEL_STAYS.slice(currentIndex, currentIndex + 3).concat(
            HOTEL_STAYS.slice(0, Math.max(0, (currentIndex + 3) - HOTEL_STAYS.length))
          ).slice(0, 3).map((hotel, idx) => {
            const pricing = formatStayPrice(hotel);
            return (
              <div
                key={`${hotel.id}-${idx}`}
                className="group bg-white rounded-3xl overflow-hidden shadow-lg border border-slate-100 hover:shadow-2xl transition-all duration-300 flex flex-col"
              >
                {/* Hotel Image */}
                <div className="relative h-60 overflow-hidden">
                  <img
                    src={hotel.image}
                    alt={hotel.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-full text-xs font-bold text-slate-900 flex items-center gap-1 shadow">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>{hotel.rating}</span>
                  </div>
                </div>

                {/* Hotel Details matching reference */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-emerald-600 transition-colors">
                      {hotel.name}
                    </h3>
                    
                    <p className="text-xs text-slate-500 mt-1 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{hotel.location}</span>
                    </p>

                    {/* Features tags */}
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {hotel.features.slice(0, 3).map((feat, fidx) => (
                        <span
                          key={fidx}
                          className="px-2 py-0.5 rounded-md bg-slate-100 text-[11px] font-medium text-slate-600"
                        >
                          {feat}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Price Row & Action */}
                  <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-xl font-black text-slate-900">
                          {pricing.current}
                        </span>
                        <span className="text-xs text-slate-400 line-through">
                          {pricing.original}
                        </span>
                      </div>
                      <span className="text-[10px] text-slate-400 block -mt-0.5">
                        / per night (taxes incl.)
                      </span>
                    </div>

                    <button
                      onClick={() => onOpenBooking({
                        serviceName: `Stay: ${hotel.name}`,
                        destination: hotel.location,
                        price: pricing.current,
                        category: 'Hotel Booking'
                      })}
                      className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-emerald-600 text-white font-bold text-xs transition duration-200 shadow-sm active:scale-95"
                    >
                      Reserve Stay
                    </button>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

        {/* Indicator Dots */}
        <div className="flex justify-center items-center gap-1.5 mt-8">
          {Array.from({ length: Math.max(1, HOTEL_STAYS.length - 2) }).map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                currentIndex === i ? 'w-6 bg-slate-900' : 'w-2 bg-slate-300'
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
