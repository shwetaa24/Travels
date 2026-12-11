import React from 'react';
import {
  Bus, BedDouble, Plane, Palmtree, FileText, Banknote,
  Building2, Train, ShieldCheck, Car, ArrowRight, PhoneCall, MapPin
} from 'lucide-react';
import EaseMyTripOffers from './EaseMyTripOffers';
import EaseMyTripShowcase from './EaseMyTripShowcase';

export default function HomePage({ onNavigate, onQuickRoute }) {
  const services = [
    { id: 'buses', title: 'ST / MSRTC Bus', desc: 'Shivneri, Shivshahi & Hirkani 2+2 seaters from CBS', icon: Bus, accent: 'bg-rose-50 text-rose-600' },
    { id: 'travels', title: 'Private Travels', desc: 'Konduskar, VRL, Sanjay & Paulo 2+1 AC Sleepers', icon: BedDouble, accent: 'bg-blue-50 text-[#0066cc]' },
    { id: 'flights', title: 'Flight Tickets', desc: 'Domestic & international airfares with zero hidden fees', icon: Plane, accent: 'bg-sky-50 text-sky-600' },
    { id: 'holidays', title: 'Special Tours', desc: 'Domestic & international curated holiday packages', icon: Palmtree, accent: 'bg-emerald-50 text-emerald-600' },
    { id: 'visa', title: 'Visa & Passport', desc: 'Tourist, business & student visa + passport assistance', icon: FileText, accent: 'bg-indigo-50 text-indigo-600' },
    { id: 'forex', title: 'Foreign Exchange', desc: 'Best USD, EUR, GBP, AED rates & Forex cards', icon: Banknote, accent: 'bg-amber-50 text-amber-600' },
    { id: 'hotels', title: 'Hotel Booking', desc: 'Verified resorts & city stays with free cancellation', icon: Building2, accent: 'bg-purple-50 text-purple-600' },
    { id: 'trains', title: 'Train Tickets', desc: 'Mahalaxmi, Koyna & Haripriya Express from KOP', icon: Train, accent: 'bg-teal-50 text-teal-600' },
    { id: 'citytours', title: 'Car Rent & Tours', desc: 'Kolhapur darshan, airport transfers & outstation cabs', icon: Car, accent: 'bg-orange-50 text-orange-600' },
    { id: 'insurance', title: 'Travel Insurance', desc: 'Cashless medical & trip protection starting ₹49', icon: ShieldCheck, accent: 'bg-emerald-50 text-emerald-700' },
  ];

  return (
    <div>
      {/* Clean Dedicated Home Hero */}
      <section className="relative bg-slate-900 text-white overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1600&auto=format&fit=crop&q=80"
          alt="Shree Travels Kolhapur"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/80 to-slate-900/60" />

        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-12 sm:py-16 relative z-10">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-medium text-blue-200">
              <MapPin className="w-3.5 h-3.5" />
              <span>Rajarampuri, Kolhapur • Trusted Travel Partner</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              Your Complete Travel Partner in Kolhapur
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Book ST Buses, Private AC Sleeper Travels, Domestic &amp; International Flights, Special Tours, Visa, Passport, Foreign Exchange, and Travel Insurance—all in one place with instant e-tickets.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('buses')}
                className="px-5 py-2.5 rounded-lg bg-[#0066cc] hover:bg-[#0052a3] text-white font-semibold text-sm shadow-sm transition flex items-center gap-2 cursor-pointer"
              >
                <Bus className="w-4 h-4" />
                <span>Book ST Bus</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('travels')}
                className="px-5 py-2.5 rounded-lg bg-[#ef6614] hover:bg-[#d9550b] text-white font-semibold text-sm shadow-sm transition flex items-center gap-2 cursor-pointer"
              >
                <BedDouble className="w-4 h-4" />
                <span>Private Travels</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('holidays')}
                className="px-5 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-sm transition cursor-pointer"
              >
                Explore Special Tours
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="px-4 py-2.5 rounded-lg text-slate-200 hover:text-white font-semibold text-sm flex items-center gap-1.5 transition cursor-pointer"
              >
                <PhoneCall className="w-4 h-4" />
                <span>09422425629</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Home Content */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10">
        {/* Clean Services Grid */}
        <section>
          <div className="mb-5">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
              What Would You Like to Book Today?
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Choose a service below to view live schedules, fares, and instant online booking.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
            {services.map((svc) => {
              const Icon = svc.icon;
              return (
                <button
                  key={svc.id}
                  type="button"
                  onClick={() => onNavigate(svc.id)}
                  className="bg-white p-4 rounded-xl border border-slate-200 hover:border-[#0066cc] hover:shadow-md shadow-2xs transition text-left flex flex-col justify-between gap-3 group cursor-pointer"
                >
                  <div>
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 ${svc.accent}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 group-hover:text-[#0066cc] transition">
                      {svc.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                      {svc.desc}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-[#0066cc] flex items-center gap-1">
                    Open <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Exclusive Offers */}
        <EaseMyTripOffers activeTab="buses" />

        {/* Popular Routes, Destinations & Why Shree Travels */}
        <EaseMyTripShowcase
          onQuickRoute={onQuickRoute}
          onOpenTab={onNavigate}
        />
      </div>
    </div>
  );
}
