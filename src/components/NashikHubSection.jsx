import React from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  MessageCircle, 
  Clock, 
  ShieldCheck, 
  Car, 
  Wine, 
  Mountain, 
  Compass, 
  Sparkles 
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/travelData';

export default function NashikHubSection({ onOpenBooking }) {
  const localHighlights = [
    {
      title: "Wine Capital Tour & Tastings",
      desc: "Guided day tours to Sula Vineyards, York Winery, and Soma Vine Village with barrel tastings and luxury villa stays.",
      icon: Wine,
      tag: "Signature Experience",
      image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Spiritual Trimbakeshwar & Panchavati",
      desc: "VIP Darshan assistance at Trimbakeshwar Jyotirlinga, Panchavati, Kalaram Temple, and holy Ramkund.",
      icon: Compass,
      tag: "Sacred Pilgrimage",
      image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Sahyadri Treks & Bhandardara",
      desc: "Thrilling weekend treks to iconic Harihar Fort vertical rock stairs, Kalsubai Peak, and Bhandardara camping.",
      icon: Mountain,
      tag: "Monsoon & Winter Trek",
      image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Nashik to Mumbai & Pune Airport Cabs",
      desc: "Guaranteed 24/7 door-to-door private cab service for Mumbai CSIA (T2) and Pune airport drops with zero cancellation risk.",
      icon: Car,
      tag: "24/7 Guaranteed Transit",
      image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=600&q=80"
    }
  ];

  return (
    <section id="nashik-hub" className="py-20 bg-emerald-950 text-white relative overflow-hidden">
      {/* Decorative background glows */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold uppercase tracking-wider mb-2 border border-emerald-400/30">
              <MapPin className="w-3.5 h-3.5 text-emerald-400" />
              <span>Headquartered in Nashik, Maharashtra</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Proudly Nashik's #1 Travel Partner
            </h2>
            <p className="text-sm text-slate-300 mt-2 max-w-xl">
              From our College Road office, we deliver world-class holidays across India and the globe, while offering premier local wine tours and airport taxi rentals.
            </p>
          </div>

          {/* Quick contact buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="px-5 py-2.5 rounded-full bg-white text-slate-900 font-bold text-xs uppercase tracking-wider hover:bg-emerald-400 transition flex items-center gap-2 shadow-lg"
            >
              <Phone className="w-4 h-4 text-emerald-600" />
              <span>Call: {BUSINESS_INFO.phone}</span>
            </a>
            <a
              href={`https://wa.me/${BUSINESS_INFO.whatsappRaw}?text=Hi%20ExploreWorld%20Travels%20Nashik,%20I%20would%20like%20to%20plan%20a%20trip.`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider transition flex items-center gap-2 shadow-lg"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Booking</span>
            </a>
          </div>
        </div>

        {/* 4 Local Highlights Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {localHighlights.map((hl, idx) => {
            const Icon = hl.icon;
            return (
              <div
                key={idx}
                className="bg-slate-900/80 rounded-2xl overflow-hidden border border-emerald-500/20 hover:border-emerald-400/50 transition-all duration-300 group flex flex-col justify-between"
              >
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={hl.image}
                    alt={hl.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>
                  
                  <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-emerald-500/90 text-[10px] font-black uppercase text-white shadow">
                    {hl.tag}
                  </span>

                  <div className="absolute bottom-3 left-3 w-9 h-9 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/30">
                    <Icon className="w-5 h-5 text-emerald-300" />
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-extrabold text-base text-white group-hover:text-emerald-400 transition-colors">
                      {hl.title}
                    </h3>
                    <p className="text-xs text-slate-300 mt-2 line-clamp-3">
                      {hl.desc}
                    </p>
                  </div>

                  <button
                    onClick={() => onOpenBooking({
                      serviceName: hl.title,
                      destination: 'Nashik & Maharashtra Circuit',
                      category: 'Nashik Special'
                    })}
                    className="mt-4 w-full py-2 rounded-xl bg-slate-800 hover:bg-emerald-600 text-xs font-bold text-white transition border border-slate-700 hover:border-emerald-500"
                  >
                    Inquire Nashik Trip &rarr;
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Office Location & Details Banner */}
        <div className="bg-slate-900/90 rounded-3xl p-6 sm:p-8 border border-emerald-500/30 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
            
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center shrink-0">
                <MapPin className="w-6 h-6 text-emerald-400" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-white">Visit Our Nashik Travel Lounge</h4>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                  {BUSINESS_INFO.fullAddress}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center shrink-0">
                <Clock className="w-6 h-6 text-emerald-400" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-white">Office Consultation Hours</h4>
                <p className="text-xs text-slate-300 mt-1">
                  {BUSINESS_INFO.hours}
                </p>
                <span className="text-[11px] text-emerald-400 font-semibold block mt-0.5">
                  24/7 On-Call Support for En-Route Travelers
                </span>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3">
              <div className="bg-emerald-950/60 p-3 rounded-2xl border border-emerald-500/30 w-full text-center">
                <span className="text-[11px] text-slate-300 block">Direct Email Inquiries</span>
                <a 
                  href={`mailto:${BUSINESS_INFO.email}`} 
                  className="text-xs font-bold text-emerald-400 hover:underline break-all"
                >
                  {BUSINESS_INFO.email}
                </a>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
