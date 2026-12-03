import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SearchWidget from './components/SearchWidget';
import PopularDestinations from './components/PopularDestinations';
import HotelStays from './components/HotelStays';
import BestDeals from './components/BestDeals';
import ServicesSection from './components/ServicesSection';
import VueCustomPackageBuilder from './components/VueCustomPackageBuilder';
import NashikHubSection from './components/NashikHubSection';
import Testimonials from './components/Testimonials';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import AuthModal from './components/AuthModal';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import { supabase } from './lib/supabaseClient';

export default function App() {
  const [currency, setCurrency] = useState('INR');
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedBookingItem, setSelectedBookingItem] = useState(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalTab, setAuthModalTab] = useState('login');
  const [user, setUser] = useState(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUser(data?.session?.user ?? null);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => {
      listener?.subscription?.unsubscribe();
    };
  }, []);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  const handleOpenBooking = (item) => {
    setSelectedBookingItem(item);
    setBookingModalOpen(true);
  };

  const handleOpenAuth = (tab = 'login') => {
    setAuthModalTab(tab);
    setAuthModalOpen(true);
  };

  const handleScrollToCustomBuilder = () => {
    const el = document.getElementById('custom-builder');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handlePerformSearch = (query) => {
    // If it's a car or taxi rental, or tour, or stay
    const destEl = document.getElementById('destinations');
    if (destEl) {
      destEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-slate-800">
      {/* Header Navigation matching reference */}
      <Navbar 
        onOpenAuth={handleOpenAuth} 
        onOpenBooking={handleOpenBooking} 
        currency={currency} 
        setCurrency={setCurrency}
        user={user}
        onSignOut={handleSignOut}
      />

      {/* Main Content Area */}
      <main className="flex-grow">
        {/* Hero Section matching reference */}
        <Hero onOpenBooking={handleOpenBooking} />

        {/* Search Booking Widget matching reference "GoTogether" */}
        <SearchWidget onPerformSearch={handlePerformSearch} onOpenBooking={handleOpenBooking} />

        {/* Most Popular Destination Section (5-card layout matching reference) */}
        <PopularDestinations onOpenBooking={handleOpenBooking} currency={currency} />

        {/* Find and Book Your Perfect Stay Easily Section matching reference */}
        <HotelStays onOpenBooking={handleOpenBooking} currency={currency} />

        {/* Grab the Best Deals for Your Next Trip Section matching reference */}
        <BestDeals onOpenBooking={handleOpenBooking} currency={currency} />

        {/* 10 Core Services Portfolio */}
        <ServicesSection 
          onOpenBooking={handleOpenBooking} 
          onOpenCustomBuilder={handleScrollToCustomBuilder} 
        />

        {/* Interactive Custom Tour Package Builder powered by Vue 3 */}
        <section id="custom-builder" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <VueCustomPackageBuilder onBookCustom={handleOpenBooking} />
        </section>

        {/* Nashik Local Pride & Taxi/Winery Hub */}
        <NashikHubSection onOpenBooking={handleOpenBooking} />

        {/* Client Testimonials matching reference */}
        <Testimonials />

        {/* Official Contact Section with Form, Nashik Office & FAQs */}
        <ContactSection />
      </main>

      {/* Footer matching reference */}
      <Footer onOpenBooking={handleOpenBooking} onOpenAuth={handleOpenAuth} />

      {/* Modals and Overlays */}
      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        initialData={selectedBookingItem}
      />

      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        defaultTab={authModalTab}
      />

      {/* Floating 24/7 WhatsApp Assistance Desk */}
      <FloatingWhatsApp />
    </div>
  );
}
