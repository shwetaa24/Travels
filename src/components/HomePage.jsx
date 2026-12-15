import React from 'react';
import { Bus, BedDouble, PhoneCall, MapPin, Mail, UserCheck, ShieldCheck } from 'lucide-react';

export default function HomePage({ onNavigate }) {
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

        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-14 sm:py-20 relative z-10">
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

      {/* Clean About Our Company Section Only */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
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
      </section>
    </div>
  );
}
