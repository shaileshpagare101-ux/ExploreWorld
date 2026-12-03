import React, { useState, useEffect } from 'react';
import { X, Calendar, Users, MapPin, CheckCircle2, MessageCircle, Sparkles, Send } from 'lucide-react';
import confetti from 'canvas-confetti';
import { BUSINESS_INFO } from '../data/travelData';
import { submitBooking } from '../lib/supabaseClient';

export default function BookingModal({ isOpen, onClose, initialData }) {
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [bookingRef, setBookingRef] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    date: '2026-12-20',
    travelers: '2 Adults',
    notes: ''
  });

  useEffect(() => {
    if (isOpen) {
      setBookingConfirmed(false);
      setSubmitError(null);
      setFormData((prev) => ({
        ...prev,
        date: initialData?.date || prev.date || '2026-12-20',
        travelers: initialData?.travelers || prev.travelers || '2 Adults'
      }));
    }
  }, [isOpen, initialData]);

  if (!isOpen) return null;

  const handleConfirm = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);

    const refCode = `EWT-${Math.floor(100000 + Math.random() * 900000)}`;

    try {
      await submitBooking({
        bookingRef: refCode,
        serviceName: initialData?.serviceName || initialData?.title || 'Travel Package',
        category: initialData?.category || null,
        destination: initialData?.destination || initialData?.location || null,
        duration: initialData?.duration || null,
        estimatedPrice: initialData?.estimatedPrice || initialData?.price || null,
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        date: formData.date,
        travelers: formData.travelers,
        notes: formData.notes,
        packageDetails: initialData?.packageDetails || (initialData?.hotelType ? {
          hotelType: initialData.hotelType,
          transportMode: initialData.transportMode,
          addons: initialData.addons
        } : {})
      });

      setBookingRef(refCode);
      setBookingConfirmed(true);

      // Fire celebratory confetti!
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (err) {
      setSubmitError(err?.message || 'Could not save booking right now. Please try WhatsApp booking below.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWhatsAppBooking = () => {
    const service = initialData?.serviceName || initialData?.title || 'Tour Package';
    const text = `Hello ExploreWorld Travels Nashik,%0A%0AI would like to book:%0A- Package/Service: ${encodeURIComponent(service)}%0A- Destination: ${encodeURIComponent(initialData?.destination || initialData?.location || 'India')}%0A- Name: ${encodeURIComponent(formData.name || 'Traveler')}%0A- Phone: ${encodeURIComponent(formData.phone)}%0A- Travel Date: ${encodeURIComponent(formData.date)}%0A- Travelers: ${encodeURIComponent(formData.travelers)}%0A%0APlease confirm availability!`;
    window.open(`https://wa.me/${BUSINESS_INFO.whatsappRaw}?text=${text}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-100 relative">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 transition z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {bookingConfirmed ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-16 h-16 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto shadow-xl shadow-emerald-500/30">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
              Booking Request Received
            </span>

            <h3 className="text-2xl font-black text-slate-900">
              Pack Your Bags!
            </h3>

            <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
              Your inquiry for <strong>{initialData?.serviceName || initialData?.title || 'Travel Package'}</strong> has been registered under Reference ID:
            </p>

            <div className="p-3 bg-slate-100 rounded-2xl font-mono text-base font-bold text-slate-800 tracking-wider inline-block">
              {bookingRef}
            </div>

            <p className="text-xs text-slate-500">
              Our Nashik tour manager will call you at <strong>{formData.phone}</strong> within 15 minutes to share the customized day-by-day itinerary and vouchers.
            </p>

            <div className="pt-4 flex flex-col gap-2.5">
              <button
                onClick={handleWhatsAppBooking}
                className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Confirm on WhatsApp ({BUSINESS_INFO.phone})</span>
              </button>

              <button
                onClick={() => { setBookingConfirmed(false); onClose(); }}
                className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs"
              >
                Close Window
              </button>
            </div>
          </div>
        ) : (
          <div>
            {/* Header banner */}
            <div className="bg-slate-900 text-white p-6 relative overflow-hidden">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold uppercase tracking-wider mb-2">
                <Sparkles className="w-3 h-3" />
                <span>Instant Travel Reservation</span>
              </div>
              <h3 className="text-xl font-black text-white">
                {initialData?.serviceName || initialData?.title || 'Book Your Holiday'}
              </h3>
              <p className="text-xs text-slate-300 mt-1 flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                <span>{initialData?.location || initialData?.destination || 'Nashik & Beyond'}</span>
                {initialData?.price && (
                  <>
                    <span>&bull;</span>
                    <span className="text-emerald-400 font-bold">{initialData.price}</span>
                  </>
                )}
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleConfirm} className="p-6 space-y-4">
              {submitError && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium">
                  {submitError}
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm focus:border-emerald-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm focus:border-emerald-500 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm focus:border-emerald-500 outline-none cursor-pointer"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Travelers
                  </label>
                  <select
                    value={formData.travelers}
                    onChange={(e) => setFormData({ ...formData, travelers: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm focus:border-emerald-500 outline-none cursor-pointer"
                  >
                    <option value="1 Solo">1 Solo Traveler</option>
                    <option value="2 Adults (Couple)">2 Adults (Couple)</option>
                    <option value="3-4 Persons (Family)">3-4 Persons (Family)</option>
                    <option value="5-8 Persons (Group)">5-8 Persons (Group)</option>
                    <option value="Corporate / 10+ Persons">Corporate / 10+ Persons</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                  Email Address (Optional)
                </label>
                <input
                  type="email"
                  placeholder="For e-ticket & voucher copy"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm focus:border-emerald-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                  Special Notes or Flight/Pickup Requests
                </label>
                <textarea
                  rows={2}
                  placeholder="Need Nashik airport cab pickup, specific hotel star tier, vegetarian meals, etc."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm focus:border-emerald-500 outline-none"
                ></textarea>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col gap-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white font-bold text-xs uppercase tracking-wider transition shadow-lg flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4 text-emerald-400" />
                  <span>{isSubmitting ? 'Saving Reservation...' : 'Confirm Reservation Request'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleWhatsAppBooking}
                  className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider transition flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Direct Book via WhatsApp</span>
                </button>
              </div>
            </form>
          </div>
        )}

      </div>
    </div>
  );
}
