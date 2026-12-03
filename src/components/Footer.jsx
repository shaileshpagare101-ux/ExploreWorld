import React from 'react';
import { Compass, Phone, Mail, MapPin, MessageCircle, Heart } from 'lucide-react';
import { BUSINESS_INFO } from '../data/travelData';

export default function Footer({ onOpenBooking, onOpenAuth }) {
  return (
    <footer className="bg-slate-950 text-white pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Row matching reference columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800/80">
          
          {/* Brand Col (approx 4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#home" className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center">
                <Compass className="w-6 h-6 text-emerald-400" />
              </div>
              <span className="text-2xl font-black tracking-tight text-white">
                Travel<span className="text-emerald-400 text-xs font-bold align-top">™</span>
              </span>
            </a>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              ExploreWorld Travels is Nashik's premier tour operator. Providing domestic & international holiday packages, flight reservations, luxury hotel stays, and guaranteed 24/7 airport taxi transfers.
            </p>

            <div className="text-xs text-slate-400 space-y-1 pt-1">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>{BUSINESS_INFO.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <a href={`tel:${BUSINESS_INFO.phoneRaw}`} className="hover:text-emerald-400">
                  {BUSINESS_INFO.phone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <a href={`mailto:${BUSINESS_INFO.email}`} className="hover:text-emerald-400">
                  {BUSINESS_INFO.email}
                </a>
              </div>
            </div>

            {/* Social Icons matching reference */}
            <div className="flex items-center gap-3 pt-2">
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-slate-800 hover:bg-emerald-500 hover:text-white flex items-center justify-center text-slate-400 transition"
                aria-label="Facebook"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.5 5H18V0h-3.808C10.595 0 9 1.583 9 4.615V8z"/></svg>
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-slate-800 hover:bg-emerald-500 hover:text-white flex items-center justify-center text-slate-400 transition"
                aria-label="Instagram"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-slate-800 hover:bg-emerald-500 hover:text-white flex items-center justify-center text-slate-400 transition"
                aria-label="X Twitter"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <a 
                href={`https://wa.me/${BUSINESS_INFO.whatsappRaw}`} 
                target="_blank" 
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center shadow transition"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Resources matching reference */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Resources
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><a href="#home" className="hover:text-emerald-400 transition">Home Overview</a></li>
              <li><a href="#services" className="hover:text-emerald-400 transition">Our 10 Core Services</a></li>
              <li><a href="#destinations" className="hover:text-emerald-400 transition">Popular Destinations</a></li>
              <li><a href="#stays" className="hover:text-emerald-400 transition">Hotel & Resort Stays</a></li>
              <li><a href="#deals" className="hover:text-emerald-400 transition">Exclusive Deals & Offers</a></li>
              <li><a href="#custom-builder" className="hover:text-emerald-400 transition">Vue.js Package Architect</a></li>
            </ul>
          </div>

          {/* Column 3: Quick Link matching reference */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><a href="#nashik-hub" className="hover:text-emerald-400 transition">Nashik Wine & Treks</a></li>
              <li><a href="#nashik-hub" className="hover:text-emerald-400 transition">Mumbai Airport Taxi Service</a></li>
              <li><button onClick={() => onOpenBooking({ serviceName: 'Family Vacation Package' })} className="hover:text-emerald-400 transition">Family Holiday Packages</button></li>
              <li><button onClick={() => onOpenBooking({ serviceName: 'Honeymoon Tour Package' })} className="hover:text-emerald-400 transition">Honeymoon Specials</button></li>
              <li><button onClick={() => onOpenAuth('signup')} className="hover:text-emerald-400 transition">Create Traveler Account</button></li>
              <li><a href={`https://wa.me/${BUSINESS_INFO.whatsappRaw}`} className="hover:text-emerald-400 transition">Direct WhatsApp Desk</a></li>
            </ul>
          </div>

          {/* Column 4: Help & Support matching reference */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Help & Support
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><a href="#contact" className="hover:text-emerald-400 transition">Help Center</a></li>
              <li><a href="#contact" className="hover:text-emerald-400 transition">Nashik Lounge FAQs</a></li>
              <li><a href="#contact" className="hover:text-emerald-400 transition">Cancellation Policy</a></li>
              <li><a href="#contact" className="hover:text-emerald-400 transition">Visa Assistance Desk</a></li>
              <li><a href="#contact" className="hover:text-emerald-400 transition">Terms & Privacy</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar matching reference: Copyright 2025. All Rights Reserved */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-3">
          <p>
            Copyright &copy; 2025 - 2026 ExploreWorld Travels. All Rights Reserved.
          </p>
          <p className="flex items-center gap-1">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-current inline" />
            <span>in Nashik, Maharashtra, India</span>
          </p>
        </div>

      </div>
    </footer>
  );
}
