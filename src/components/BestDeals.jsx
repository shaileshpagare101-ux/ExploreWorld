import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Sparkles, Tag, Clock, ArrowRight } from 'lucide-react';
import { BEST_DEALS } from '../data/travelData';

export default function BestDeals({ onOpenBooking, currency }) {
  const [dealIndex, setDealIndex] = useState(0);

  const prevDeal = () => {
    setDealIndex((prev) => (prev === 0 ? BEST_DEALS.length - 2 : prev - 1));
  };

  const nextDeal = () => {
    setDealIndex((prev) => (prev >= BEST_DEALS.length - 2 ? 0 : prev + 1));
  };

  const formatDealPrice = (inrString) => {
    if (currency === 'USD') {
      const num = parseInt(inrString.replace(/[^0-9]/g, ''));
      const usd = Math.round(num / 86);
      return `$${usd}`;
    }
    return inrString;
  };

  return (
    <section id="deals" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Header matching reference: Grab the Best Deals for Your Next Trip */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 text-rose-600 text-xs font-bold uppercase tracking-wider mb-2 border border-rose-200">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Limited Holiday Offers</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Grab the Best Deals for Your Next Trip
          </h2>
          <p className="text-sm text-slate-500 mt-1 max-w-xl">
            Special seasonal markdowns and bundle discounts across premier beach vacations, desert retreats, and hill stations.
          </p>
        </div>

        {/* Carousel controls matching reference `< >` */}
        <div className="flex items-center gap-2">
          <button
            onClick={prevDeal}
            className="w-10 h-10 rounded-full border border-slate-300 bg-white hover:bg-slate-900 hover:text-white hover:border-slate-900 flex items-center justify-center transition-all shadow-sm active:scale-95"
            aria-label="Previous deals"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={nextDeal}
            className="w-10 h-10 rounded-full border border-slate-300 bg-white hover:bg-slate-900 hover:text-white hover:border-slate-900 flex items-center justify-center transition-all shadow-sm active:scale-95"
            aria-label="Next deals"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Grid of Deals matching the reference layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {BEST_DEALS.slice(dealIndex, dealIndex + 2).map((deal) => (
          <div
            key={deal.id}
            className="group relative h-[360px] sm:h-[400px] rounded-3xl overflow-hidden shadow-xl border border-slate-100 transition-all duration-300 hover:shadow-2xl flex flex-col justify-between p-6 sm:p-8"
          >
            {/* Background Image */}
            <img
              src={deal.image}
              alt={deal.title}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/25"></div>

            {/* Top row with Discount Badge matching reference (e.g. 20% OFF, 34% OFF) */}
            <div className="relative z-10 flex items-center justify-between">
              <span className="px-4 py-1.5 rounded-full text-sm font-black bg-emerald-500 text-white shadow-lg tracking-wide uppercase">
                {deal.discount}
              </span>

              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-black/60 backdrop-blur-md text-amber-300 border border-amber-400/30 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                <span>{deal.expiresIn}</span>
              </span>
            </div>

            {/* Bottom details & booking button */}
            <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                  {deal.location} &bull; {deal.duration}
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight mt-1">
                  {deal.title}
                </h3>
                <p className="text-xs text-slate-300 mt-1 line-clamp-1 max-w-md">
                  {deal.subtitle}
                </p>

                <div className="flex items-baseline gap-2 mt-3">
                  <span className="text-2xl font-black text-white">
                    {formatDealPrice(deal.dealPrice)}
                  </span>
                  <span className="text-sm text-slate-400 line-through">
                    {formatDealPrice(deal.originalPrice)}
                  </span>
                  <span className="text-[11px] text-emerald-400 font-semibold">
                    (Save {deal.discount})
                  </span>
                </div>
              </div>

              <button
                onClick={() => onOpenBooking({
                  serviceName: `Deal: ${deal.title}`,
                  destination: deal.location,
                  price: deal.dealPrice,
                  category: 'Discount Deal'
                })}
                className="px-6 py-3 rounded-full bg-white hover:bg-emerald-400 text-slate-900 hover:text-slate-950 font-extrabold text-xs uppercase tracking-wider transition-all duration-300 shadow-xl hover:scale-105 active:scale-95 whitespace-nowrap self-start sm:self-auto"
              >
                Claim Deal &rarr;
              </button>
            </div>

          </div>
        ))}
      </div>

    </section>
  );
}
