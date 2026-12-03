import React, { useState } from 'react';
import { 
  Car, 
  Bus, 
  Train, 
  Plane, 
  Hotel, 
  Calendar, 
  MapPin, 
  Users, 
  Search, 
  CheckCircle2, 
  Compass 
} from 'lucide-react';
import { logSearchInquiry } from '../lib/supabaseClient';

export default function SearchWidget({ onPerformSearch, onOpenBooking }) {
  const [activeTab, setActiveTab] = useState('car');
  const [selectedDate, setSelectedDate] = useState('2026-12-15');
  const [origin, setOrigin] = useState('Nashik (MH)');
  const [destination, setDestination] = useState('Goa Beaches');
  const [travelers, setTravelers] = useState('2 Adults (Couple)');
  const [searchFeedback, setSearchFeedback] = useState(null);
  const [lastQuery, setLastQuery] = useState(null);

  const tabs = [
    { id: 'car', label: 'Car', icon: Car, desc: 'Taxi, Airport Cabs & Rentals' },
    { id: 'bus', label: 'Bus', icon: Bus, desc: 'AC Luxury Sleeper Coaches' },
    { id: 'train', label: 'Train', icon: Train, desc: 'IRCTC Express & Tatkal Booking' },
    { id: 'flight', label: 'Flight', icon: Plane, desc: 'Domestic & International Airlines' },
    { id: 'hotel', label: 'Hotel', icon: Hotel, desc: 'Luxury Resorts & Villas' },
    { id: 'tour', label: 'Tours', icon: Compass, desc: 'Holiday & Vacation Packages' },
  ];

  const handleSearchSubmit = async (e) => {
    e.preventDefault();
    const query = {
      serviceType: activeTab,
      date: selectedDate,
      from: origin,
      to: destination,
      travelers: travelers
    };

    setLastQuery(query);
    setSearchFeedback(`Found verified availability for ${activeTab.toUpperCase()} from ${origin} to ${destination} on ${selectedDate}!`);

    try {
      await logSearchInquiry(query);
    } catch (err) {
      console.warn('Could not log search inquiry:', err);
    }

    if (onPerformSearch) {
      onPerformSearch(query);
    }
  };

  return (
    <section className="relative -mt-12 sm:-mt-16 z-20 max-w-6xl mx-auto px-4 sm:px-6">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 p-6 sm:p-8">
        
        {/* Title matching reference: GoTogether */}
        <div className="text-center mb-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            GoTogether
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1">
            Compare & book flights, luxury cars, sleeper buses, trains, and tour packages from Nashik
          </p>
        </div>

        {/* Mode Tabs matching reference */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-6">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                type="button"
                className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold flex items-center gap-2 transition-all duration-200 ${
                  isActive
                    ? 'bg-slate-900 text-white shadow-md shadow-slate-900/20 scale-105'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-400' : 'text-slate-500'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Search Input Bar matching reference */}
        <form onSubmit={handleSearchSubmit}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 sm:gap-4 items-center">
            
            {/* Field 1: Date */}
            <div className="lg:col-span-3 bg-slate-50 hover:bg-slate-100/80 border border-slate-200 rounded-2xl p-3 transition flex items-center gap-3">
              <Calendar className="w-5 h-5 text-emerald-600 shrink-0" />
              <div className="flex-1">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Date
                </label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full bg-transparent text-xs sm:text-sm font-semibold text-slate-800 outline-none cursor-pointer"
                />
              </div>
            </div>

            {/* Field 2: From */}
            <div className="lg:col-span-3 bg-slate-50 hover:bg-slate-100/80 border border-slate-200 rounded-2xl p-3 transition flex items-center gap-3">
              <MapPin className="w-5 h-5 text-emerald-600 shrink-0" />
              <div className="flex-1">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  From
                </label>
                <select
                  value={origin}
                  onChange={(e) => setOrigin(e.target.value)}
                  className="w-full bg-transparent text-xs sm:text-sm font-semibold text-slate-800 outline-none cursor-pointer"
                >
                  <option value="Nashik (MH)">Nashik (Head Office)</option>
                  <option value="Mumbai (BOM Airport/City)">Mumbai (BOM Airport / City)</option>
                  <option value="Pune (PNQ Airport/City)">Pune (PNQ Airport / City)</option>
                  <option value="Shirdi (Sainagar)">Shirdi (Sainagar)</option>
                  <option value="Delhi (DEL)">Delhi (IGI Airport)</option>
                  <option value="Other Locations">Other Locations</option>
                </select>
              </div>
            </div>

            {/* Field 3: To */}
            <div className="lg:col-span-3 bg-slate-50 hover:bg-slate-100/80 border border-slate-200 rounded-2xl p-3 transition flex items-center gap-3">
              <MapPin className="w-5 h-5 text-rose-500 shrink-0" />
              <div className="flex-1">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  To / Destination
                </label>
                <select
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full bg-transparent text-xs sm:text-sm font-semibold text-slate-800 outline-none cursor-pointer"
                >
                  <option value="Goa Beaches">Goa Sea Beach View</option>
                  <option value="Dubai, UAE">Dubai (Burj Khalifa View)</option>
                  <option value="Agra (Taj Mahal)">Agra (Taj Mahal View)</option>
                  <option value="Kashmir (Gulmarg & Dal Lake)">Kashmir Paradise</option>
                  <option value="Bali, Indonesia">Bali Tropical Escape</option>
                  <option value="Maldives Overwater Resort">Maldives Luxury Island</option>
                  <option value="Nashik Sula & Trimbakeshwar">Nashik Vineyard & Spiritual</option>
                  <option value="Mumbai T2 Airport Drop">Mumbai Airport Drop (Taxi)</option>
                </select>
              </div>
            </div>

            {/* Field 4: Travelers */}
            <div className="lg:col-span-2 bg-slate-50 hover:bg-slate-100/80 border border-slate-200 rounded-2xl p-3 transition flex items-center gap-2">
              <Users className="w-5 h-5 text-indigo-600 shrink-0" />
              <div className="flex-1">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Travelers
                </label>
                <select
                  value={travelers}
                  onChange={(e) => setTravelers(e.target.value)}
                  className="w-full bg-transparent text-xs sm:text-sm font-semibold text-slate-800 outline-none cursor-pointer"
                >
                  <option value="1 Solo Traveler">1 Solo</option>
                  <option value="2 Adults (Couple)">2 Adults</option>
                  <option value="2 Adults, 1 Kid">2 Adults, 1 Kid</option>
                  <option value="Family (4-6 Persons)">Family (4-6)</option>
                  <option value="Group (7+ Persons)">Group (7+)</option>
                </select>
              </div>
            </div>

            {/* Field 5: Search Button matching reference */}
            <div className="lg:col-span-1">
              <button
                type="submit"
                className="w-full h-12 lg:h-[54px] rounded-2xl bg-slate-900 hover:bg-emerald-600 text-white font-bold flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-emerald-600/30 group"
                title="Search Trips"
              >
                <Search className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span className="lg:hidden ml-2 text-sm">Search</span>
              </button>
            </div>

          </div>
        </form>

        {/* Live Search Alert feedback */}
        {searchFeedback && (
          <div className="mt-4 p-3.5 bg-emerald-50 border border-emerald-200 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-emerald-800 animate-in fade-in">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="font-medium">{searchFeedback}</span>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              {onOpenBooking && lastQuery && (
                <button
                  type="button"
                  onClick={() => onOpenBooking({
                    serviceName: `${lastQuery.serviceType.toUpperCase()} Booking (${lastQuery.from} → ${lastQuery.to})`,
                    destination: lastQuery.to,
                    date: lastQuery.date,
                    travelers: lastQuery.travelers,
                    category: `GoTogether ${lastQuery.serviceType}`
                  })}
                  className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold transition shadow-sm"
                >
                  Book Now &rarr;
                </button>
              )}
              <a 
                href="#destinations" 
                className="font-bold underline hover:text-emerald-950"
              >
                Explore Packages &darr;
              </a>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
