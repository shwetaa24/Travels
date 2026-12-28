import React from 'react';
import {
  MapPin, Star, ShieldCheck, BadgePercent, Headphones, Zap, ArrowRight
} from 'lucide-react';

export default function EaseMyTripShowcase({ onQuickRoute, onOpenTab }) {
  const popularRoutes = [
    { from: 'Kolhapur (CBS)', to: 'Pune', tag: 'ST Bus & Sleeper', fare: '₹360', tab: 'buses', dest: 'Pune' },
    { from: 'Kolhapur (CBS)', to: 'Mumbai', tag: 'AC Sleeper Coach', fare: '₹950', tab: 'travels', dest: 'Mumbai' },
    { from: 'Kolhapur (CBS)', to: 'Goa', tag: 'Direct Express', fare: '₹480', tab: 'travels', dest: 'Goa' },
    { from: 'Kolhapur (CBS)', to: 'Bengaluru', tag: 'Overnight Sleeper', fare: '₹1,080', tab: 'travels', dest: 'Bengaluru' },
    { from: 'Kolhapur (KLH)', to: 'Mumbai (BOM)', tag: 'Non-Stop Flight', fare: '₹3,250', tab: 'flights', dest: 'Mumbai' },
    { from: 'Kolhapur (KOP)', to: 'Mumbai CSMT', tag: 'Mahalaxmi Express', fare: '₹325', tab: 'trains', dest: 'Mumbai' },
  ];

  const topDestinations = [
    {
      name: 'Goa',
      tagline: 'Beaches & Coastal Resorts',
      fare: 'From ₹750',
      tab: 'holidays',
      image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=500&auto=format&fit=crop&q=80'
    },
    {
      name: 'Kashmir',
      tagline: 'Dal Lake & Gulmarg',
      fare: 'From ₹18,999',
      tab: 'holidays',
      image: 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?w=500&auto=format&fit=crop&q=80'
    },
    {
      name: 'Dubai',
      tagline: 'City Tours & Visa Packages',
      fare: 'From ₹38,500',
      tab: 'holidays',
      image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=500&auto=format&fit=crop&q=80'
    },
    {
      name: 'Kolhapur Heritage',
      tagline: 'Ambabai Temple & Panhala Fort',
      fare: 'From ₹499',
      tab: 'citytours',
      image: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=500&auto=format&fit=crop&q=80'
    },
  ];

  const whyChooseUs = [
    {
      icon: BadgePercent,
      title: 'Zero Convenience Fee',
      desc: 'Direct operator and airline tariffs with transparent pricing and no hidden charges.'
    },
    {
      icon: Zap,
      title: 'Instant E-Tickets',
      desc: 'Confirmed boarding pass delivered immediately to your email and WhatsApp.'
    },
    {
      icon: ShieldCheck,
      title: 'Travel Protection',
      desc: 'Add cashless medical and trip cancellation coverage starting at ₹49.'
    },
    {
      icon: Headphones,
      title: '24x7 Kolhapur Support',
      desc: 'Dedicated counter opposite CBS Kolhapur plus round-the-clock phone assistance.'
    },
  ];

  return (
    <div className="space-y-10 pt-10 border-t border-slate-200/80 mt-10">

      {/* 1. Popular Routes */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
            Popular Routes from Kolhapur
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Select a route to view live schedules and available seats.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {popularRoutes.map((r, i) => (
            <button
              key={i}
              type="button"
              onClick={() => onQuickRoute && onQuickRoute(r.tab, r.dest)}
              className="bg-white hover:border-[#0066cc] p-4 rounded-xl border border-slate-200 shadow-2xs hover:shadow-sm transition text-left flex items-center justify-between gap-3 group cursor-pointer"
            >
              <div className="min-w-0">
                <div className="text-sm font-bold text-slate-900 flex items-center gap-1.5 truncate">
                  <span>{r.from}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#0066cc] shrink-0" />
                  <span>{r.to}</span>
                </div>
                <span className="text-xs text-slate-500 block mt-0.5">{r.tag}</span>
              </div>
              <div className="text-right shrink-0">
                <span className="text-sm font-bold text-[#0066cc] block">{r.fare}</span>
                <span className="text-[11px] font-medium text-slate-400 group-hover:text-slate-700">View →</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 2. Top Destinations */}
      <section>
        <div className="flex items-end justify-between gap-2 mb-4">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
              Top Holiday Destinations
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Curated domestic and international tour packages.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenTab && onOpenTab('holidays')}
            className="text-xs font-semibold text-[#0066cc] hover:underline cursor-pointer shrink-0"
          >
            View All →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {topDestinations.map((dest) => (
            <div
              key={dest.name}
              onClick={() => onOpenTab && onOpenTab(dest.tab)}
              className="group relative h-44 rounded-xl overflow-hidden border border-slate-200 shadow-2xs hover:shadow-md transition cursor-pointer"
            >
              <img
                src={dest.image}
                alt={dest.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
              <span className="absolute top-3 right-3 bg-white/95 text-slate-900 text-[11px] font-bold px-2.5 py-0.5 rounded-md">
                {dest.fare}
              </span>
              <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
                <h3 className="text-sm font-bold flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-blue-300 shrink-0" />
                  {dest.name}
                </h3>
                <p className="text-xs text-white/80 truncate mt-0.5">{dest.tagline}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Why Choose Raju Tours & Travels */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
              Why Choose Raju Tours & Travels
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Authorized CBS Kolhapur booking agency trusted by 50,000+ passengers.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-lg w-fit">
            <div className="flex items-center text-amber-400">
              {[1, 2, 3, 4, 5].map((n) => (
                <Star key={n} className="w-3.5 h-3.5 fill-amber-400" />
              ))}
            </div>
            <span className="text-xs font-bold text-slate-900">4.9 / 5</span>
            <span className="text-xs text-slate-500">(18,400+ reviews)</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {whyChooseUs.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="space-y-2">
                <div className="w-10 h-10 rounded-lg bg-blue-50 text-[#0066cc] flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
}
