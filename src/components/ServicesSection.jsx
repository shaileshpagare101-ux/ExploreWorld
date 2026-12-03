import React, { useState } from 'react';
import { 
  Compass, 
  Globe2, 
  Hotel, 
  Plane, 
  Bus, 
  Car, 
  Users, 
  Heart, 
  Mountain, 
  Sliders, 
  CheckCircle, 
  ArrowRight 
} from 'lucide-react';
import { SERVICES } from '../data/travelData';

export default function ServicesSection({ onOpenBooking, onOpenCustomBuilder }) {
  const [selectedFilter, setSelectedFilter] = useState('All');

  const filterTabs = ['All', 'Tours', 'Travel', 'Transport', 'Vacations', 'Romantic', 'Adventure', 'Custom'];

  const filteredServices = selectedFilter === 'All'
    ? SERVICES
    : SERVICES.filter(s => s.category.toLowerCase() === selectedFilter.toLowerCase());

  const getServiceIcon = (id) => {
    switch (id) {
      case 'domestic-tours': return Compass;
      case 'international-tours': return Globe2;
      case 'hotel-booking': return Hotel;
      case 'flight-booking': return Plane;
      case 'bus-train-booking': return Bus;
      case 'car-taxi-rental': return Car;
      case 'family-vacations': return Users;
      case 'honeymoon-packages': return Heart;
      case 'adventure-tours': return Mountain;
      case 'customized-tours': return Sliders;
      default: return Compass;
    }
  };

  return (
    <section id="services" className="py-20 bg-slate-900 text-white relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold uppercase tracking-wider mb-3 border border-emerald-500/30">
            <span>ExploreWorld Travels Portfolio</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Comprehensive Services We Offer
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-3">
            From local Nashik car rentals to global luxury tours, our verified team orchestrates every travel requirement seamlessly.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {filterTabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setSelectedFilter(tab)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                selectedFilter === tab
                  ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/25 scale-105'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* 10 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredServices.map((service) => {
            const Icon = getServiceIcon(service.id);
            return (
              <div
                key={service.id}
                className="group bg-slate-800/80 hover:bg-slate-800 rounded-3xl overflow-hidden border border-slate-700 hover:border-emerald-500/50 transition-all duration-300 flex flex-col justify-between shadow-xl hover:shadow-2xl hover:shadow-emerald-950/50"
              >
                <div>
                  {/* Service Photo with Number Overlay */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>

                    {/* Number Badge (01 - 10) */}
                    <div className="absolute top-4 left-4 bg-slate-900/90 backdrop-blur-md px-3 py-1 rounded-xl text-xs font-black text-emerald-400 border border-slate-700">
                      SERVICE {service.number}
                    </div>

                    {/* Category / Badge */}
                    <div className="absolute top-4 right-4 bg-emerald-500/90 text-white text-[10px] font-black uppercase px-2.5 py-1 rounded-full shadow">
                      {service.badge}
                    </div>

                    {/* Service Icon floating on edge */}
                    <div className="absolute -bottom-4 right-6 w-12 h-12 rounded-2xl bg-emerald-500 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-black text-white group-hover:text-emerald-400 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 mt-2 line-clamp-2">
                      {service.shortDesc}
                    </p>

                    {/* Key features checklist */}
                    <div className="mt-4 pt-4 border-t border-slate-700/60 space-y-2">
                      {service.features.map((feat, fidx) => (
                        <div key={fidx} className="flex items-center gap-2 text-xs text-slate-300">
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer with Price and Action */}
                <div className="p-6 pt-0">
                  <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-700 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-400 block">
                        Fares From
                      </span>
                      <span className="text-base font-black text-emerald-400">
                        {service.priceStarts}
                      </span>
                    </div>

                    {service.id === 'customized-tours' ? (
                      <button
                        onClick={onOpenCustomBuilder}
                        className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white text-xs font-bold transition flex items-center gap-1.5 shadow"
                      >
                        <span>Build Itinerary</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    ) : (
                      <button
                        onClick={() => onOpenBooking({
                          serviceName: service.title,
                          category: service.category,
                          price: service.priceStarts
                        })}
                        className="px-4 py-2 rounded-xl bg-white hover:bg-emerald-400 text-slate-900 hover:text-slate-950 text-xs font-bold transition flex items-center gap-1.5 shadow"
                      >
                        <span>Book Service</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
