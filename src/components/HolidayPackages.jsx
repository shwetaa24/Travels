import React, { useState, useEffect } from 'react';
import { 
  Palmtree, Clock, MapPin, Star, Calendar, 
  CheckCircle2, XCircle, ChevronDown, ChevronUp, 
  Sparkles, CreditCard, ShieldCheck, HeartHandshake
} from 'lucide-react';
import { HOLIDAY_PACKAGES } from '../data/mockData';

export default function HolidayPackages({ onSelectPackage, tourScope = 'all' }) {
  const [expandedPackage, setExpandedPackage] = useState(null);
  const [selectedScope, setSelectedScope] = useState(tourScope);

  useEffect(() => {
    setSelectedScope(tourScope || 'all');
  }, [tourScope]);

  const isDomesticPkg = (pkg) => {
    const text = `${pkg.title} ${pkg.destination || ''}`.toLowerCase();
    return ['goa', 'kashmir', 'kerala', 'ladakh', 'himachal', 'kolhapur', 'maharashtra', 'rajasthan', 'tirupati', 'india'].some((k) => text.includes(k));
  };

  const filteredPackages = HOLIDAY_PACKAGES.filter((pkg) => {
    if (selectedScope === 'domestic') return isDomesticPkg(pkg);
    if (selectedScope === 'international') return !isDomesticPkg(pkg);
    return true;
  });

  const toggleItinerary = (id) => {
    setExpandedPackage(expandedPackage === id ? null : id);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 pb-16">
      {/* Intro Header */}
      <div className="bg-white rounded-3xl shadow-xl border border-slate-200/80 p-5 sm:p-7 mb-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold mb-2">
              <Sparkles className="w-3.5 h-3.5" /> All-Inclusive Vacation Packages
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              Curated Holidays with Easy Monthly Installments
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Flights + 4/5-Star Stays + Daily Breakfast & Dinners + Private Sightseeing + Visa Assistance included.
            </p>
          </div>

          <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl text-xs font-semibold">
            {[
              { id: 'all', label: 'All Tours' },
              { id: 'domestic', label: 'Domestic Tour' },
              { id: 'international', label: 'International Tour' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedScope(item.id)}
                className={`px-3 py-1.5 rounded-lg transition cursor-pointer ${
                  selectedScope === item.id
                    ? 'bg-[#0066cc] text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Packages Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {(filteredPackages.length > 0 ? filteredPackages : HOLIDAY_PACKAGES).map((pkg) => {
          const isExpanded = expandedPackage === pkg.id;
          return (
            <div
              key={pkg.id}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              {/* Package Hero Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={pkg.image}
                  alt={pkg.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                
                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-xs font-black text-slate-900 shadow-md">
                  {pkg.duration}
                </div>

                <div className="absolute top-4 right-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-black shadow-md">
                  {pkg.badge}
                </div>

                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="flex items-center gap-2 text-xs text-amber-300 font-bold mb-1">
                    <Star className="w-3.5 h-3.5 fill-amber-300" />
                    <span>{pkg.rating}</span>
                    <span className="text-white/70">({pkg.reviewsCount} reviews)</span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-white leading-tight">
                    {pkg.title}
                  </h3>
                </div>
              </div>

              {/* Package Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  {/* Destinations Covered */}
                  <div className="flex items-center gap-1.5 flex-wrap mb-4 text-xs">
                    <span className="text-slate-400 font-semibold flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-brand-600" /> Covers:
                    </span>
                    {pkg.destinations.map((d, i) => (
                      <span key={i} className="bg-slate-100 text-slate-700 font-medium px-2 py-0.5 rounded-md">
                        {d}
                      </span>
                    ))}
                  </div>

                  {/* Highlights / Inclusions */}
                  <div className="space-y-2 mb-5">
                    <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                      Key Package Inclusions
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600">
                      {pkg.inclusions.map((inc, i) => (
                        <div key={i} className="flex items-start gap-1.5">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{inc}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Expandable Itinerary */}
                  <div className="border border-slate-200/80 rounded-2xl overflow-hidden mb-5">
                    <button
                      onClick={() => toggleItinerary(pkg.id)}
                      className="w-full flex items-center justify-between p-3.5 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-800 transition"
                    >
                      <span className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-brand-600" />
                        View Day-by-Day Itinerary ({pkg.itinerary.length} Days)
                      </span>
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>

                    {isExpanded && (
                      <div className="p-4 bg-white divide-y divide-slate-100 text-xs space-y-3">
                        {pkg.itinerary.map((item) => (
                          <div key={item.day} className="pt-2.5 first:pt-0">
                            <span className="font-extrabold text-brand-600 mr-2">Day {item.day}:</span>
                            <span className="text-slate-700 font-medium">{item.title}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Pricing & Booking with EMI */}
                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-slate-400 line-through">
                        ₹{pkg.originalPrice.toLocaleString('en-IN')}
                      </span>
                      <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.5 rounded">
                        Special Online Deal
                      </span>
                    </div>
                    <div className="text-2xl font-black text-slate-900">
                      ₹{pkg.price.toLocaleString('en-IN')}
                      <span className="text-xs font-normal text-slate-500"> / person</span>
                    </div>
                    <div className="text-xs text-brand-700 font-bold flex items-center gap-1.5 mt-1 bg-brand-50 px-2 py-0.5 rounded-lg border border-brand-100">
                      <CreditCard className="w-3.5 h-3.5 text-brand-600" />
                      <span>0% EMI from ₹{pkg.emiStart.toLocaleString('en-IN')}/mo (12 mos)</span>
                    </div>
                  </div>

                  <button
                    onClick={() => onSelectPackage({
                      type: 'holiday',
                      title: pkg.title,
                      price: pkg.price,
                      details: `${pkg.duration} • Covers: ${pkg.destinations.join(', ')} • Rating: ${pkg.rating}/5`,
                      extra: { pkg }
                    })}
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-700 hover:to-indigo-700 text-white font-extrabold text-xs shadow-md shadow-brand-500/20 transition transform hover:-translate-y-0.5"
                  >
                    Book Holiday Package
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
