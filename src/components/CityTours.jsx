import React, { useState } from 'react';
import { 
  Compass, MapPin, Star, Clock, Sparkles, 
  Ticket, CheckCircle2, ChevronRight, CreditCard
} from 'lucide-react';
import { CITY_TOURS } from '../data/mockData';

export default function CityTours({ onSelectTour }) {
  const [cityFilter, setCityFilter] = useState('all');
  const [tourDate, setTourDate] = useState('2026-12-12');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('10:00 AM');

  const filteredTours = CITY_TOURS.filter(tour => {
    if (cityFilter !== 'all' && tour.city !== cityFilter) return false;
    return true;
  });

  const timeSlots = ['09:30 AM', '11:00 AM', '02:00 PM', '04:30 PM (Sunset)'];
  const cities = Array.from(new Set(CITY_TOURS.map(t => t.city)));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 pb-16">
      {/* Intro Bar */}
      <div className="bg-white rounded-3xl shadow-xl border border-slate-200/80 p-5 sm:p-7 mb-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold mb-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" /> Skip-The-Line Fast Track Vouchers
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              Iconic City Tours, Museums & Sightseeing
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Official partner entrance passes with audio headsets and professional local guide.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <label className="text-xs font-bold text-slate-600">City:</label>
            <select
              value={cityFilter}
              onChange={(e) => setCityFilter(e.target.value)}
              className="bg-slate-100 font-bold text-slate-800 text-xs py-2 px-3 rounded-xl border border-slate-200 focus:outline-hidden"
            >
              <option value="all">All Global Cities</option>
              {cities.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Tour Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTours.map((tour) => {
          return (
            <div
              key={tour.id}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-xs hover:shadow-xl transition-all flex flex-col group"
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={tour.image}
                  alt={tour.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                
                <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md px-2.5 py-1 rounded-full text-xs font-bold text-slate-900 flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                  <span>{tour.rating}</span>
                  <span className="text-slate-400 font-normal">({tour.reviewsCount})</span>
                </div>

                <div className="absolute top-3 right-3 bg-amber-500 text-white px-2.5 py-1 rounded-full text-[11px] font-black">
                  {tour.badge}
                </div>

                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <div className="flex items-center gap-2 text-xs text-brand-300 font-medium">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{tour.city}</span>
                    <span>•</span>
                    <Clock className="w-3.5 h-3.5" />
                    <span>{tour.duration}</span>
                  </div>
                </div>
              </div>

              {/* Body */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-extrabold text-slate-900 text-base group-hover:text-brand-600 transition leading-snug">
                    {tour.title}
                  </h3>

                  {/* Highlights */}
                  <div className="space-y-1.5 my-3.5">
                    {tour.highlights.slice(0, 3).map((h, i) => (
                      <div key={i} className="flex items-center gap-1.5 text-xs text-slate-600">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                        <span className="truncate">{h}</span>
                      </div>
                    ))}
                  </div>

                  {/* Preferred Time Slot */}
                  <div className="mt-3">
                    <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
                      Select Preferred Slot
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {timeSlots.map(slot => (
                        <button
                          key={slot}
                          onClick={() => setSelectedTimeSlot(slot)}
                          className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                            selectedTimeSlot === slot
                              ? 'bg-brand-600 text-white'
                              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer / Price */}
                <div className="mt-5 pt-4 border-t border-slate-100 flex items-end justify-between">
                  <div>
                    <span className="text-xs text-slate-400 line-through">
                      ₹{tour.originalPrice.toLocaleString('en-IN')}
                    </span>
                    <div className="text-2xl font-black text-slate-900">
                      ₹{tour.price.toLocaleString('en-IN')}
                    </div>
                    <span className="text-[10px] text-emerald-600 font-bold block">Mobile E-Voucher Pass</span>
                  </div>

                  <button
                    onClick={() => onSelectTour({
                      type: 'tour',
                      title: tour.title,
                      price: tour.price,
                      details: `City: ${tour.city} • Duration: ${tour.duration} • Selected Slot: ${selectedTimeSlot} • Fast-track Entry`,
                      extra: { tour, tourDate, selectedTimeSlot }
                    })}
                    className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs shadow-md shadow-brand-500/20 transition transform hover:-translate-y-0.5"
                  >
                    Book Tour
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
