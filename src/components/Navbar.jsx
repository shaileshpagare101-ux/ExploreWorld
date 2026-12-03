import React, { useState, useEffect } from 'react';
import { 
  Compass, 
  Phone, 
  MessageCircle, 
  Menu, 
  X, 
  MapPin, 
  Globe2, 
  User, 
  ShieldCheck 
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/travelData';

export default function Navbar({ onOpenAuth, onOpenBooking, currency, setCurrency, user, onSignOut }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'HOME', href: '#home' },
    { name: 'SERVICES', href: '#services' },
    { name: 'PACKAGE', href: '#destinations' },
    { name: 'STAYS', href: '#stays' },
    { name: 'DEALS', href: '#deals' },
    { name: 'CUSTOM PLANNER', href: '#custom-builder' },
    { name: 'NASHIK HUB', href: '#nashik-hub' },
    { name: 'CONTACT', href: '#contact' },
  ];

  return (
    <>
      {/* Top emergency / quick contact ticker */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'glass-nav shadow-lg py-3' 
            : 'bg-gradient-to-b from-black/80 via-black/40 to-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            
            {/* Brand Logo matching reference */}
            <a href="#home" className="flex items-center gap-2.5 group">
              <div className="w-10 h-10 rounded-xl bg-white/10 group-hover:bg-brand-500/20 border border-white/20 flex items-center justify-center transition-all duration-300">
                <Compass className="w-6 h-6 text-emerald-400 group-hover:rotate-45 transition-transform duration-500" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl sm:text-2xl font-black tracking-tight text-white flex items-center gap-1">
                  Travel<span className="text-emerald-400 text-xs font-bold align-top">™</span>
                </span>
                <span className="text-[10px] uppercase font-bold tracking-widest text-slate-300 -mt-1 hidden sm:block">
                  ExploreWorld • Nashik
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-7">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-xs font-bold uppercase tracking-wider text-white/90 hover:text-emerald-400 transition-colors relative py-1 group"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-emerald-400 transition-all duration-300 group-hover:w-full"></span>
                </a>
              ))}
            </nav>

            {/* Right side actions */}
            <div className="hidden md:flex items-center gap-3">
              
              {/* Currency toggle */}
              <div className="flex items-center bg-black/40 border border-white/20 rounded-full p-0.5 text-xs">
                <button
                  onClick={() => setCurrency('INR')}
                  className={`px-2 py-0.5 rounded-full font-bold transition-all ${
                    currency === 'INR' 
                      ? 'bg-emerald-500 text-white shadow' 
                      : 'text-white/70 hover:text-white'
                  }`}
                >
                  ₹ INR
                </button>
                <button
                  onClick={() => setCurrency('USD')}
                  className={`px-2 py-0.5 rounded-full font-bold transition-all ${
                    currency === 'USD' 
                      ? 'bg-emerald-500 text-white shadow' 
                      : 'text-white/70 hover:text-white'
                  }`}
                >
                  $ USD
                </button>
              </div>

              {/* Phone quick call */}
              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="hidden xl:flex items-center gap-1.5 text-xs font-semibold text-white/90 hover:text-emerald-400 transition px-2.5 py-1.5 rounded-lg bg-white/5 border border-white/10"
                title="Call Nashik Office"
              >
                <Phone className="w-3.5 h-3.5 text-emerald-400" />
                <span>{BUSINESS_INFO.phone}</span>
              </a>

              {user ? (
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-emerald-300 bg-white/10 px-3 py-1.5 rounded-full border border-white/15 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5" />
                    <span className="max-w-[110px] truncate">
                      {user.user_metadata?.full_name || user.email}
                    </span>
                  </span>
                  <button
                    onClick={onSignOut}
                    className="text-xs font-bold uppercase tracking-wider text-white/80 hover:text-rose-400 px-2.5 py-2 transition"
                  >
                    LOG OUT
                  </button>
                </div>
              ) : (
                <>
                  {/* LOG IN Button matching reference */}
                  <button
                    onClick={() => onOpenAuth('login')}
                    className="text-xs font-bold uppercase tracking-wider text-white hover:text-emerald-400 px-3 py-2 transition"
                  >
                    LOG IN
                  </button>

                  {/* SIGN UP Pill Button matching reference */}
                  <button
                    onClick={() => onOpenAuth('signup')}
                    className="px-5 py-2 text-xs font-bold uppercase tracking-wider rounded-full bg-white hover:bg-emerald-400 text-slate-900 hover:text-slate-950 transition-all duration-300 shadow-lg hover:shadow-emerald-500/25 active:scale-95"
                  >
                    SIGN UP
                  </button>
                </>
              )}

              {/* Instant WhatsApp Quick Button */}
              <a
                href={`https://wa.me/${BUSINESS_INFO.whatsappRaw}?text=Hi%20ExploreWorld%20Travels%20Nashik,%20I%20would%20like%20to%20inquire%20about%20a%20tour%20package.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white flex items-center justify-center shadow-lg transition active:scale-90"
                title="Chat on WhatsApp"
              >
                <MessageCircle className="w-5 h-5" />
              </a>

            </div>

            {/* Mobile menu toggle */}
            <div className="flex items-center gap-2 lg:hidden">
              <button
                onClick={() => setCurrency(currency === 'INR' ? 'USD' : 'INR')}
                className="px-2 py-1 text-xs font-bold rounded-lg bg-white/10 text-white border border-white/20"
              >
                {currency === 'INR' ? '₹' : '$'}
              </button>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-xl bg-white/10 text-white border border-white/20 hover:bg-white/20 transition"
                aria-label="Toggle Navigation"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-slate-900/95 border-b border-white/10 px-6 py-6 space-y-4 animate-in slide-in-from-top-4 duration-300 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                ExploreWorld Menu
              </span>
              <span className="text-xs text-slate-400">Nashik, India</span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 text-xs font-bold uppercase tracking-wider text-slate-200 hover:bg-white/10 hover:text-emerald-400 rounded-lg transition"
                >
                  {link.name}
                </a>
              ))}
            </div>

            <div className="pt-4 border-t border-white/10 space-y-3">
              {user ? (
                <div className="flex items-center justify-between gap-2 bg-white/5 px-3 py-2 rounded-xl border border-white/10">
                  <span className="text-xs font-semibold text-emerald-300 truncate">
                    {user.user_metadata?.full_name || user.email}
                  </span>
                  <button
                    onClick={() => { setMobileMenuOpen(false); onSignOut(); }}
                    className="px-3 py-1.5 text-xs font-bold rounded-lg bg-rose-500/20 text-rose-300 hover:bg-rose-500/30 transition"
                  >
                    LOG OUT
                  </button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <button
                    onClick={() => { setMobileMenuOpen(false); onOpenAuth('login'); }}
                    className="flex-1 py-2.5 text-xs font-bold rounded-xl border border-white/20 text-white hover:bg-white/10 transition"
                  >
                    LOG IN
                  </button>
                  <button
                    onClick={() => { setMobileMenuOpen(false); onOpenAuth('signup'); }}
                    className="flex-1 py-2.5 text-xs font-bold rounded-xl bg-emerald-500 text-white font-bold hover:bg-emerald-400 transition"
                  >
                    SIGN UP
                  </button>
                </div>
              )}

              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="w-full py-2.5 flex items-center justify-center gap-2 text-xs font-semibold rounded-xl bg-white/5 border border-white/10 text-white"
              >
                <Phone className="w-4 h-4 text-emerald-400" />
                <span>Call Us: {BUSINESS_INFO.phone}</span>
              </a>

              <a
                href={`https://wa.me/${BUSINESS_INFO.whatsappRaw}?text=Hi%20ExploreWorld%20Travels,%20I%20am%20contacting%20you%20from%20Nashik%20website.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 flex items-center justify-center gap-2 text-xs font-bold rounded-xl bg-emerald-600 text-white shadow-lg"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Booking Desk</span>
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
