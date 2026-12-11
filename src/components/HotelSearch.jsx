import React, { useState, useEffect } from 'react';
import { 
  Building2, MapPin, Star, Calendar, Users, 
  Wifi, Waves, Coffee, Car, Shield, Sparkles, 
  CreditCard, Check, ChevronRight
} from 'lucide-react';
import { HOTELS } from '../data/mockData';

export default function HotelSearch({ onSelectHotel, hideTopSearch = false, externalCityFilter = 'all' }) {
  const [cityFilter, setCityFilter] = useState(externalCityFilter);

  useEffect(() => {
    if (externalCityFilter) setCityFilter(externalCityFilter);
  }, [externalCityFilter]);
  const [starFilter, setStarFilter] = useState('all');
  const [checkIn, setCheckIn] = useState('2026-12-10');
  const [checkOut, setCheckOut] = useState('2026-12-14');
  const [guests, setGuests] = useState('2 Adults, 1 Room');

  const filteredHotels = HOTELS.filter(hotel => {
    if (cityFilter !== 'all' && hotel.city !== cityFilter) return false;
    if (starFilter !== 'all' && hotel.stars !== Number(starFilter)) return false;
    return true;
  });

  const citiesList = Array.from(new Set(HOTELS.map(h => h.city)));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 pb-16">
      {/* Search Input Box */}
      {!hideTopSearch && (
        <div className="bg-white rounded-3xl shadow-xl border border-slate-200/80 p-5 sm:p-7 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
          {/* Destination */}
          <div className="md:col-span-4 bg-slate-50 hover:bg-slate-100/80 p-3.5 rounded-2xl border border-slate-200 transition">
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
              Destination City or Hotel
            </label>
            <select
              value={cityFilter}
              onChange={(e) => setCityFilter(e.target.value)}
              className="w-full bg-transparent font-bold text-slate-800 text-base focus:outline-hidden cursor-pointer"
            >
              <option value="all">All Top Destinations (Dubai, Bali, Paris, Goa, etc.)</option>
              {citiesList.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <p className="text-xs text-slate-400 mt-0.5">Luxury stays, resorts & private villas</p>
          </div>

          {/* Check-in */}
          <div className="md:col-span-3 bg-slate-50 hover:bg-slate-100/80 p-3.5 rounded-2xl border border-slate-200 transition">
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
              Check-In Date
            </label>
            <input
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="w-full bg-transparent font-bold text-slate-800 text-sm focus:outline-hidden"
            />
            <p className="text-xs text-slate-400 mt-0.5">Standard Check-in 2:00 PM</p>
          </div>

          {/* Check-out */}
          <div className="md:col-span-3 bg-slate-50 hover:bg-slate-100/80 p-3.5 rounded-2xl border border-slate-200 transition">
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
              Check-Out Date
            </label>
            <input
              type="date"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="w-full bg-transparent font-bold text-slate-800 text-sm focus:outline-hidden"
            />
            <p className="text-xs text-slate-400 mt-0.5">Standard Check-out 11:00 AM</p>
          </div>

          {/* Guests */}
          <div className="md:col-span-2 bg-slate-50 hover:bg-slate-100/80 p-3.5 rounded-2xl border border-slate-200 transition">
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
              Rooms & Guests
            </label>
            <select
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className="w-full bg-transparent font-bold text-slate-800 text-sm focus:outline-hidden"
            >
              <option value="1 Adult, 1 Room">1 Adult, 1 Room</option>
              <option value="2 Adults, 1 Room">2 Adults, 1 Room</option>
              <option value="2 Adults 1 Child, 1 Room">2 Adults + 1 Child</option>
              <option value="4 Adults, 2 Rooms">4 Adults, 2 Rooms</option>
            </select>
            <p className="text-xs text-emerald-600 font-medium mt-0.5">Free Breakfast Included</p>
          </div>
        </div>
      </div>
      )}

      {/* Hotel Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredHotels.map((hotel) => {
          const emiRate = Math.round(hotel.pricePerNight / 3);
          return (
            <div
              key={hotel.id}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col group"
            >
              {/* Hotel Image with Badge */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={hotel.image}
                  alt={hotel.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-full text-xs font-bold text-slate-900 flex items-center gap-1 shadow-sm">
                  <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                  <span>{hotel.rating}</span>
                  <span className="text-slate-400 font-normal">({hotel.reviewsCount})</span>
                </div>

                <div className="absolute top-3 right-3 bg-brand-600 text-white px-2.5 py-1 rounded-full text-[11px] font-bold shadow-sm">
                  {hotel.tag}
                </div>

                <div className="absolute bottom-3 left-3 text-white">
                  <div className="flex items-center gap-1 text-xs text-slate-200 font-medium">
                    <MapPin className="w-3.5 h-3.5 text-brand-400" />
                    <span>{hotel.location}</span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-extrabold text-slate-900 text-lg group-hover:text-brand-600 transition">
                    {hotel.name}
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-2 mt-1.5 leading-relaxed">
                    {hotel.description}
                  </p>

                  {/* Amenities */}
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {hotel.amenities.slice(0, 4).map((amenity, idx) => (
                      <span
                        key={idx}
                        className="bg-slate-100 text-slate-600 text-[11px] font-medium px-2 py-0.5 rounded-md"
                      >
                        {amenity}
                      </span>
                    ))}
                    {hotel.amenities.length > 4 && (
                      <span className="text-[11px] text-slate-400 px-1 py-0.5">
                        +{hotel.amenities.length - 4} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Price and Action */}
                <div className="mt-5 pt-4 border-t border-slate-100 flex items-end justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-slate-400 line-through">
                        ₹{hotel.originalPrice.toLocaleString('en-IN')}
                      </span>
                      <span className="text-[10px] bg-red-100 text-red-700 font-bold px-1.5 py-0.2 rounded">
                        Save 20%
                      </span>
                    </div>
                    <div className="text-2xl font-black text-slate-900">
                      ₹{hotel.pricePerNight.toLocaleString('en-IN')}
                      <span className="text-xs font-normal text-slate-500"> / night</span>
                    </div>
                    <div className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1 mt-0.5">
                      <CreditCard className="w-3 h-3" />
                      <span>EMI ₹{emiRate.toLocaleString('en-IN')}/mo (3 mos)</span>
                    </div>
                  </div>

                  <button
                    onClick={() => onSelectHotel({
                      type: 'hotel',
                      title: `${hotel.name} - ${hotel.city}`,
                      price: hotel.pricePerNight * 4, // 4 nights default
                      details: `${hotel.location} • 4 Nights • ${guests} • Rating: ${hotel.rating}/5`,
                      extra: { hotel, checkIn, checkOut, guests }
                    })}
                    className="px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs shadow-md shadow-brand-500/20 transition transform hover:-translate-y-0.5"
                  >
                    Book Stay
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
