import React from 'react';
import { ArrowRight, Star, ShieldCheck, Award, MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '../data/travelData';

export default function Hero({ onOpenBooking }) {
  return (
    <section 
      id="home" 
      className="relative min-h-[92vh] sm:min-h-screen flex items-center justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Background Image with Dark Scenic Overlay matching reference */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=2000&q=85"
          alt="Lush green mountains and river valley landscape"
          className="w-full h-full object-cover object-center scale-105 transform motion-safe:animate-pulse-slow"
          loading="eager"
        />
        {/* Gradients to match the reference look */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/60"></div>
        <div className="absolute inset-0 bg-emerald-950/20 mix-blend-multiply"></div>
      </div>

      {/* Hero Central Content */}
      <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center">
        
        {/* Nashik Location Pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white text-xs font-semibold uppercase tracking-wider mb-6 shadow-lg">
          <MapPin className="w-3.5 h-3.5 text-emerald-400" />
          <span>Nashik, Maharashtra &bull; India & Worldwide</span>
        </div>

        {/* Main Title matching reference */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.1] max-w-4xl drop-shadow-md">
          Discover the World,
          <span className="block mt-1 sm:mt-2 text-white">
            One Trip at a Time
          </span>
        </h1>

        {/* Subtitle matching reference */}
        <p className="mt-4 sm:mt-6 text-base sm:text-xl text-slate-200/90 font-medium max-w-2xl drop-shadow">
          A Place Where Natural and Adventure Unite
        </p>

        {/* Book Now Button matching reference */}
        <div className="mt-8 flex flex-col sm:flex-row items-center gap-4">
          <button
            onClick={() => onOpenBooking({ serviceName: 'All-Inclusive Holiday Trip', category: 'General' })}
            className="group px-8 py-4 rounded-full bg-white hover:bg-emerald-400 text-slate-900 hover:text-slate-950 font-bold text-sm sm:text-base tracking-wide flex items-center gap-3 shadow-2xl transition-all duration-300 transform hover:scale-105 active:scale-95"
          >
            <span>Book Now</span>
            <span className="w-6 h-6 rounded-full bg-slate-900 group-hover:bg-slate-950 text-white flex items-center justify-center transition-transform group-hover:translate-x-1">
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>

          <a
            href="#destinations"
            className="px-6 py-3.5 rounded-full bg-black/30 hover:bg-black/50 text-white/90 border border-white/20 text-xs sm:text-sm font-semibold tracking-wider transition backdrop-blur-sm"
          >
            Explore 150+ Destinations
          </a>
        </div>

        {/* Frosted Glass Floating Stats Bar matching reference */}
        <div className="mt-14 sm:mt-18 w-full max-w-4xl">
          <div className="glass-card rounded-3xl p-4 sm:p-6 shadow-2xl">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 divide-y sm:divide-y-0 md:divide-x divide-white/20">
              
              {/* Metric 1: Total Customers */}
              <div className="pt-2 sm:pt-0 text-center">
                <div className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                  {BUSINESS_INFO.stats.customers}
                </div>
                <div className="text-[11px] sm:text-xs text-slate-300 font-semibold uppercase tracking-wider mt-1">
                  {BUSINESS_INFO.stats.customersLabel}
                </div>
              </div>

              {/* Metric 2: Years Of Experience */}
              <div className="pt-2 sm:pt-0 text-center">
                <div className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                  {BUSINESS_INFO.stats.experience}
                </div>
                <div className="text-[11px] sm:text-xs text-slate-300 font-semibold uppercase tracking-wider mt-1">
                  {BUSINESS_INFO.stats.experienceLabel}
                </div>
              </div>

              {/* Metric 3: Total Destinations */}
              <div className="pt-2 sm:pt-0 text-center">
                <div className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                  {BUSINESS_INFO.stats.destinations}
                </div>
                <div className="text-[11px] sm:text-xs text-slate-300 font-semibold uppercase tracking-wider mt-1">
                  {BUSINESS_INFO.stats.destinationsLabel}
                </div>
              </div>

              {/* Metric 4: Average Rating */}
              <div className="pt-2 sm:pt-0 text-center flex flex-col items-center justify-center">
                <div className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight flex items-center gap-1.5 justify-center">
                  <span>{BUSINESS_INFO.stats.rating}</span>
                  <div className="flex text-amber-400">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  </div>
                </div>
                <div className="text-[11px] sm:text-xs text-slate-300 font-semibold uppercase tracking-wider mt-1">
                  {BUSINESS_INFO.stats.ratingLabel}
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
