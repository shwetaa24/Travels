import React from 'react';
import { Bus, BedDouble, PhoneCall, MapPin, Mail, UserCheck, ShieldCheck, Sparkles, ArrowUpRight } from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';

const REEL_DESTINATIONS = [
  {
    name: 'Bali, Indonesia',
    tag: 'International Tour',
    tab: 'holidays',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&auto=format&fit=crop&q=80'
  },
  {
    name: 'Kashmir Valley',
    tag: 'Domestic Tour',
    tab: 'holidays',
    image: 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?w=600&auto=format&fit=crop&q=80'
  },
  {
    name: 'Dubai, UAE',
    tag: 'Visa + Flights',
    tab: 'visa',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&auto=format&fit=crop&q=80'
  },
  {
    name: 'Goa Beaches',
    tag: 'Direct Express',
    tab: 'travels',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=600&auto=format&fit=crop&q=80'
  },
  {
    name: 'Maldives',
    tag: 'Luxury Resorts',
    tab: 'hotels',
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=600&auto=format&fit=crop&q=80'
  },
  {
    name: 'Switzerland',
    tag: 'Europe Special',
    tab: 'holidays',
    image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?w=600&auto=format&fit=crop&q=80'
  },
];

export default function HomePage({ onNavigate }) {
  return (
    <div>
      {/* Cinematic 30 Sundays-Style Hero with Slow Ken Burns Motion & Staggered Reveal */}
      <section className="relative bg-slate-950 text-white overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1600&auto=format&fit=crop&q=80"
          alt="Shree Travels Kolhapur"
          className="absolute inset-0 w-full h-full object-cover opacity-40 animate-ken-burns"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/92 via-slate-900/75 to-slate-900/45" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl pointer-events-none animate-float-slow" />

        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-14 sm:py-20 relative z-10">
          <div className="max-w-2xl space-y-4">
            <div className="animate-fade-up stagger-1 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-medium text-blue-200">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Rajarampuri, Kolhapur • Trusted Travel Partner</span>
            </div>

            <h1 className="animate-fade-up stagger-2 text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.12]">
              Your Complete Travel Partner in Kolhapur
            </h1>

            <p className="animate-fade-up stagger-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              Book ST Buses, Private AC Sleeper Travels, Domestic &amp; International Flights, Special Tours, Visa, Passport, Foreign Exchange, and Travel Insurance—all in one place with instant e-tickets.
            </p>

            <div className="animate-fade-up stagger-4 flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('buses')}
                className="px-5 py-2.5 rounded-xl bg-[#0066cc] hover:bg-[#0052a3] text-white font-semibold text-sm shadow-lg shadow-blue-600/25 transition-all duration-300 hover:-translate-y-0.5 flex items-center gap-2 cursor-pointer"
              >
                <Bus className="w-4 h-4" />
                <span>Book ST Bus</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('travels')}
                className="px-5 py-2.5 rounded-xl bg-[#ef6614] hover:bg-[#d9550b] text-white font-semibold text-sm shadow-lg shadow-orange-600/25 transition-all duration-300 hover:-translate-y-0.5 flex items-center gap-2 cursor-pointer"
              >
                <BedDouble className="w-4 h-4" />
                <span>Private Travels</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('holidays')}
                className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white font-semibold text-sm transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
              >
                Explore Special Tours
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="px-4 py-2.5 rounded-xl text-slate-200 hover:text-white font-semibold text-sm flex items-center gap-1.5 transition cursor-pointer"
              >
                <PhoneCall className="w-4 h-4" />
                <span>09422425629</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Smooth Infinite Visual Travel Reel (30 Sundays-style horizontal glide — pauses on hover) */}
      <section className="py-6 bg-white border-b border-slate-200/70 overflow-hidden">
        <div className="animate-marquee gap-4 px-4">
          {[...REEL_DESTINATIONS, ...REEL_DESTINATIONS].map((item, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => onNavigate(item.tab)}
              className="group relative w-64 sm:w-72 h-36 sm:h-40 rounded-2xl overflow-hidden shrink-0 border border-slate-200/80 shadow-xs text-left cursor-pointer"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
              <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-white/90 backdrop-blur-xs text-[10px] font-bold text-slate-900">
                {item.tag}
              </span>
              <span className="absolute top-3 right-3 w-7 h-7 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <ArrowUpRight className="w-4 h-4" />
              </span>
              <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
                <div className="text-sm font-bold tracking-tight">{item.name}</div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Scroll-Revealed About Our Company Section */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <RevealOnScroll>
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs card-lift p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0066cc]">
                <ShieldCheck className="w-4 h-4" />
                About Shree Travels
              </span>
              <h2 className="text-xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Trusted Travel &amp; Tour Agency in Kolhapur
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                <strong className="text-slate-900">Shree Travels</strong> is a full-service authorized travel agency based in Rajarampuri, Kolhapur. Led by <strong className="text-slate-900">Rajkumar Teli (M. A), Manager &amp; Director</strong>, we assist families, corporate travelers, and students with seamless end-to-end travel planning.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                We offer authorized bookings for <strong>Flights, Domestic &amp; International Special Tours, Foreign Exchange (Forex), Visa &amp; Passport, Travel &amp; Health Insurance, Train Tickets, Hotels, Car Rentals, ST &amp; Private Bus Travels, Study Abroad, and Certificate Attestation</strong>.
              </p>
            </div>

            <div className="lg:col-span-5 bg-slate-50 rounded-xl border border-slate-200/80 p-5 sm:p-6 space-y-3.5 text-xs sm:text-sm text-slate-600">
              <div className="flex items-center gap-2.5 pb-3 border-b border-slate-200">
                <div className="w-9 h-9 rounded-lg bg-blue-50 text-[#0066cc] flex items-center justify-center shrink-0">
                  <UserCheck className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-slate-900">Rajkumar Teli (M. A)</div>
                  <div className="text-xs text-[#0066cc] font-semibold">Manager, Director — Shree Travels</div>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#0066cc] shrink-0 mt-0.5" />
                <span>
                  2019, Yashwant Park, Nr. Dattaji Park, 8th Lane,<br />
                  Rajarampuri, Kolhapur – Pin 416008
                </span>
              </div>

              <div className="flex items-start gap-2.5">
                <PhoneCall className="w-4 h-4 text-[#0066cc] shrink-0 mt-0.5" />
                <span>
                  Mobile: <strong className="text-slate-800">09422425629, 9765720890</strong><br />
                  Tel: <strong className="text-slate-800">0231-2533099, 0231-2523499</strong>
                </span>
              </div>

              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#0066cc] shrink-0 mt-0.5" />
                <span>rajutravels09@gmail.com | rajutravelsklh39@gmail.com</span>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </section>
    </div>
  );
}
