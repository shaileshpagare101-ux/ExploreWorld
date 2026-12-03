import React, { useState } from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  MessageCircle, 
  Send, 
  ChevronDown, 
  ChevronUp, 
  CheckCircle2, 
  Clock, 
  Sparkles 
} from 'lucide-react';
import { BUSINESS_INFO, FAQ_ITEMS } from '../data/travelData';
import { submitInquiry } from '../lib/supabaseClient';

export default function ContactSection() {
  const [openFaq, setOpenFaq] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [submittedInfo, setSubmittedInfo] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'Domestic Tour Packages',
    travelDate: '',
    message: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      await submitInquiry({
        ...formData,
        source: 'contact_form'
      });

      setSubmittedInfo({
        name: formData.name,
        phone: formData.phone
      });
      setFormData({
        name: '',
        phone: '',
        email: '',
        service: 'Domestic Tour Packages',
        travelDate: '',
        message: ''
      });
    } catch (err) {
      setSubmitError(err?.message || 'Unable to save inquiry right now. Please try WhatsApp or call us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWhatsAppInquiry = () => {
    const text = `Hi ExploreWorld Travels Nashik,%0A%0AMy name is ${formData.name || 'Traveler'}.%0APhone: ${formData.phone}%0AService Interested: ${formData.service}%0ADate: ${formData.travelDate}%0ANote: ${formData.message}%0A%0APlease get in touch with me!`;
    window.open(`https://wa.me/${BUSINESS_INFO.whatsappRaw}?text=${text}`, '_blank');
  };

  return (
    <section id="contact" className="py-20 bg-slate-50 border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600 block mb-1">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Connect with Our Travel Specialists
          </h2>
          <p className="text-sm text-slate-500 mt-2">
            Visit our Nashik office, call us directly, or drop an inquiry for tailored holiday quotes.
          </p>
        </div>

        {/* Contact Grid: Details + Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          
          {/* Left Column: Official Business Info (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="bg-slate-900 text-white p-6 sm:p-8 rounded-3xl shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl"></div>

              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <span>ExploreWorld Travels</span>
                <span className="text-emerald-400 text-xs font-normal">Headquarters</span>
              </h3>

              <div className="space-y-5 text-xs sm:text-sm">
                
                {/* Location */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-slate-400 block font-bold">Office Address</span>
                    <p className="text-slate-200 font-medium mt-0.5 leading-relaxed">
                      {BUSINESS_INFO.fullAddress}
                    </p>
                    <span className="text-emerald-400 text-[11px] block mt-1 font-semibold">
                      Location: {BUSINESS_INFO.location}
                    </span>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-slate-400 block font-bold">Phone Number</span>
                    <a 
                      href={`tel:${BUSINESS_INFO.phoneRaw}`} 
                      className="text-slate-100 font-bold hover:text-emerald-400 transition"
                    >
                      {BUSINESS_INFO.phone}
                    </a>
                    <span className="text-slate-400 text-[11px] block mt-0.5">
                      Call for instant flight, cab & tour assistance
                    </span>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-slate-400 block font-bold">Business Email</span>
                    <a 
                      href={`mailto:${BUSINESS_INFO.email}`} 
                      className="text-slate-100 font-bold hover:text-emerald-400 transition break-all"
                    >
                      {BUSINESS_INFO.email}
                    </a>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-emerald-950 border border-emerald-800 flex items-center justify-center shrink-0">
                    <MessageCircle className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-emerald-400 block font-bold">24/7 WhatsApp Hotline</span>
                    <a 
                      href={`https://wa.me/${BUSINESS_INFO.whatsappRaw}`} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-emerald-300 font-bold hover:underline"
                    >
                      {BUSINESS_INFO.whatsapp}
                    </a>
                    <span className="text-slate-400 text-[11px] block mt-0.5">
                      Instant itinerary PDF on WhatsApp
                    </span>
                  </div>
                </div>

                {/* Working Hours */}
                <div className="flex items-start gap-3.5 pt-4 border-t border-slate-800">
                  <div className="w-9 h-9 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-slate-400 block font-bold">Lounge Hours</span>
                    <p className="text-slate-200 font-medium mt-0.5">
                      {BUSINESS_INFO.hours}
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Quick trust guarantee card */}
            <div className="bg-emerald-50 border border-emerald-200 rounded-3xl p-6 text-xs text-emerald-900 flex items-center gap-4">
              <Sparkles className="w-8 h-8 text-emerald-600 shrink-0" />
              <div>
                <h4 className="font-bold text-sm text-emerald-950">100% Guaranteed Booking Assurance</h4>
                <p className="text-emerald-800 mt-1">
                  Official invoices, verified hotel vouchers, and transparent GST billing from our Nashik headquarters.
                </p>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Inquiry Form (7 cols) */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl shadow-xl border border-slate-100">
            <h3 className="text-xl font-bold text-slate-900 mb-1">
              Send an Online Inquiry
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 mb-6">
              Fill out this quick form and our travel consultants will respond within 15 minutes.
            </p>

            {submittedInfo ? (
              <div className="p-8 text-center bg-emerald-50 rounded-2xl border border-emerald-200 space-y-3">
                <div className="w-12 h-12 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto shadow-lg">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-emerald-950">Inquiry Saved Successfully!</h4>
                <p className="text-xs text-emerald-800 max-w-md mx-auto">
                  Thank you, <strong>{submittedInfo.name}</strong>. Your inquiry has been securely saved and our senior tour coordinator in Nashik will call you at <strong>{submittedInfo.phone}</strong> shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedInfo(null)}
                  className="mt-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {submitError && (
                  <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium">
                    {submitError}
                  </div>
                )}
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rahul Sharma"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs sm:text-sm focus:border-emerald-500 focus:bg-white outline-none transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs sm:text-sm focus:border-emerald-500 focus:bg-white outline-none transition"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="rahul@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs sm:text-sm focus:border-emerald-500 focus:bg-white outline-none transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                      Service Required *
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs sm:text-sm focus:border-emerald-500 focus:bg-white outline-none transition cursor-pointer"
                    >
                      <option value="Domestic Tour Packages">1. Domestic Tour Packages</option>
                      <option value="International Tour Packages">2. International Tour Packages</option>
                      <option value="Hotel Booking">3. Hotel Booking</option>
                      <option value="Flight Booking">4. Flight Booking</option>
                      <option value="Bus & Train Booking">5. Bus & Train Booking</option>
                      <option value="Car & Taxi Rental (Nashik/Airport)">6. Car & Taxi Rental</option>
                      <option value="Family Vacation Packages">7. Family Vacation Packages</option>
                      <option value="Honeymoon Packages">8. Honeymoon Packages</option>
                      <option value="Adventure Tours">9. Adventure Tours</option>
                      <option value="Customized Tour Packages">10. Customized Tour Packages</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Tentative Travel Date
                  </label>
                  <input
                    type="date"
                    value={formData.travelDate}
                    onChange={(e) => setFormData({ ...formData, travelDate: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs sm:text-sm focus:border-emerald-500 focus:bg-white outline-none transition cursor-pointer"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Trip Notes / Requirements
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Tell us about the number of travelers, preferred destinations (e.g., Goa, Dubai, Bali, Kashmir), hotel budget, or cab route..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs sm:text-sm focus:border-emerald-500 focus:bg-white outline-none transition"
                  ></textarea>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 py-3 px-6 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white font-bold text-xs uppercase tracking-wider transition shadow-lg flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4 text-emerald-400" />
                    <span>{isSubmitting ? 'Saving Inquiry...' : 'Submit Inquiry'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleWhatsAppInquiry}
                    className="py-3 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider transition shadow-lg flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Chat Directly on WhatsApp</span>
                  </button>
                </div>

              </form>
            )}

          </div>

        </div>

        {/* FAQ Section */}
        <div className="max-w-4xl mx-auto pt-6 border-t border-slate-200">
          <h3 className="text-xl font-bold text-slate-900 text-center mb-8">
            Frequently Asked Questions
          </h3>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden transition shadow-sm"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-6 py-4 text-left font-bold text-sm text-slate-800 flex items-center justify-between hover:bg-slate-50 transition"
                  >
                    <span>{item.q}</span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-emerald-600 shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3 bg-slate-50/50">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
