import React from 'react';
import { 
  Building2, ShieldCheck, Award, Users, 
  CreditCard, CheckCircle2, PhoneCall, Mail, 
  MapPin, Globe, Sparkles, HeartHandshake, Bus, 
  Plane, Train, Compass, ArrowRight, Star, Shield
} from 'lucide-react';

export default function AboutCompany({ onNavigate }) {
  const quickActions = [
    { id: 'buses', label: 'Bus Booking (Top Operators)', desc: 'Konduskar, VRL, Sanjay, Paulo, MSRTC Shivneri from CBS Stand', icon: Bus, badge: 'Authorized Agency', highlight: true },
    { id: 'trains', label: 'Trains from KOP Station', desc: 'Mahalaxmi Exp, Koyna Exp, Haripriya to Tirupati', icon: Train },
    { id: 'flights', label: 'Flights from KLH Airport', desc: 'Star Air & Alliance Air non-stop to Mumbai, Hyderabad', icon: Plane },
    { id: 'citytours', label: 'Kolhapur City & Pilgrimage', desc: 'Shri Ambabai Mahalaxmi VIP Darshan, Panhala Fort', icon: Compass },
  ];

  return (
    <div className="bg-slate-50 py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Quick Launchpad Tiles for Instant Booking */}
        <div className="mb-14">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div>
              <span className="text-xs font-black text-orange-600 uppercase tracking-wider block">
                Direct CBS Kolhapur Departures
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 mt-0.5">
                Book Raju Tours & Travels & Regional Services
              </h3>
            </div>
            <span className="text-xs text-slate-500 font-semibold hidden sm:block">
              Daily buses, trains, flights & Ambabai darshan passes
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <div
                  key={action.id}
                  onClick={() => onNavigate && onNavigate(action.id)}
                  className={`p-5 rounded-2xl border transition-all duration-200 cursor-pointer group flex flex-col justify-between ${
                    action.highlight
                      ? 'bg-gradient-to-br from-amber-50 to-orange-50 border-orange-300 shadow-sm hover:shadow-xl hover:border-orange-500 ring-2 ring-orange-200/50'
                      : 'bg-white border-slate-200/90 shadow-xs hover:shadow-lg hover:border-brand-500'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors duration-200 ${
                        action.highlight
                          ? 'bg-orange-600 text-white shadow-md shadow-orange-500/20'
                          : 'bg-brand-50 text-brand-600 group-hover:bg-brand-600 group-hover:text-white'
                      }`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      {action.badge && (
                        <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${
                          action.highlight ? 'bg-orange-600 text-white' : 'bg-amber-100 text-amber-900'
                        }`}>
                          {action.badge}
                        </span>
                      )}
                    </div>
                    <h4 className="font-extrabold text-slate-900 text-sm group-hover:text-orange-600 transition">
                      {action.label}
                    </h4>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                      {action.desc}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-orange-600">
                    <span>Book Our Bus</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Company Overview Section */}
        <div className="bg-white rounded-3xl border border-slate-200/80 p-8 sm:p-12 shadow-xs mb-12">
          
          <div className="max-w-3xl mb-10">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-orange-800 text-xs font-black mb-3 border border-orange-200">
              <Sparkles className="w-3.5 h-3.5 text-orange-600" />
              <span>About Raju Tours & Travels</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Welcome to Raju Tours & Travels Kolhapur
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              <strong className="text-slate-900 font-bold">Raju Tours & Travels (Raju Tours & Travels)</strong> is Kolhapur's premier authorized travel booking agency, headquartered right opposite the Central Bus Stand (CBS) on Station Road. As authorized booking agents for leading operators like <strong>Konduskar Travels, VRL Travels, Sanjay Travels, Paulo Travels, and MSRTC Shivneri</strong>, we provide verified confirmed seat ticketing, CBS platform boarding coordination, domestic/international flight booking, IRCTC train reservation, and 0% No-Cost EMI financing under one roof.
            </p>
          </div>

          {/* Agency Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-blue-50/60 p-6 rounded-2xl border border-blue-200/80">
              <div className="w-10 h-10 rounded-xl bg-[#0066cc] text-white flex items-center justify-center font-bold mb-3 shadow-md shadow-blue-500/20">
                <Bus className="w-5 h-5" />
              </div>
              <h3 className="text-base font-black text-slate-900 mb-1.5">Authorized Bus Agency</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Direct booking access for Konduskar, VRL, Sanjay, Paulo, MSRTC, and SRS Travels with live seat layout selection and confirmed PNR issuance.
              </p>
            </div>

            <div className="bg-blue-50/60 p-6 rounded-2xl border border-blue-200/80">
              <div className="w-10 h-10 rounded-xl bg-[#0066cc] text-white flex items-center justify-center font-bold mb-3 shadow-md shadow-blue-500/20">
                <MapPin className="w-5 h-5" />
              </div>
              <h3 className="text-base font-black text-slate-900 mb-1.5">Direct CBS Boarding Hub</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Agency waiting lounge located in Mahalaxmi Chambers directly opposite Central Bus Stand (CBS), with coordinated pickups at Kawala Naka & Tawade Hotel.
              </p>
            </div>

            <div className="bg-blue-50/60 p-6 rounded-2xl border border-blue-200/80">
              <div className="w-10 h-10 rounded-xl bg-[#0066cc] text-white flex items-center justify-center font-bold mb-3 shadow-md shadow-blue-500/20">
                <CreditCard className="w-5 h-5" />
              </div>
              <h3 className="text-base font-black text-slate-900 mb-1.5">Zero Markup & 0% EMI</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Standard official fares with zero hidden surcharges. Instant 0% No-Cost EMI financing across major banks and Bajaj Finserv.
              </p>
            </div>
          </div>

          {/* 4 Pillars Grid */}
          <div>
            <h3 className="text-lg font-black text-slate-900 mb-5">
              Why Passengers Choose Raju Tours & Travels
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="p-5 rounded-2xl border border-slate-200 bg-white shadow-xs">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-2.5">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h4 className="font-extrabold text-slate-900 text-xs mb-1">99.8% On-Time Departures</h4>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Strict departure adherence from CBS Kolhapur platform, Kawala Naka, and Tawade Hotel Bypass.
                </p>
              </div>

              <div className="p-5 rounded-2xl border border-slate-200 bg-white shadow-xs">
                <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-2.5">
                  <Users className="w-5 h-5" />
                </div>
                <h4 className="font-extrabold text-slate-900 text-xs mb-1">Ladies Reserved Berths</h4>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Dedicated single and double berths reserved exclusively for solo female travelers with 24x7 onboard CCTV.
                </p>
              </div>

              <div className="p-5 rounded-2xl border border-slate-200 bg-white shadow-xs">
                <div className="w-9 h-9 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center mb-2.5">
                  <Award className="w-5 h-5" />
                </div>
                <h4 className="font-extrabold text-slate-900 text-xs mb-1">Clean & Sanitized</h4>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Fresh laundered pillows and blankets provided complimentary with sealed packaged mineral water on every trip.
                </p>
              </div>

              <div className="p-5 rounded-2xl border border-slate-200 bg-white shadow-xs">
                <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-2.5">
                  <PhoneCall className="w-5 h-5" />
                </div>
                <h4 className="font-extrabold text-slate-900 text-xs mb-1">Kolhapur Head Office</h4>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  2019, Yashwant Park, Rajarampuri, Kolhapur • Call 0231-2533099 / 09422425629.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Corporate Trust & Details Bar */}
        <div className="bg-gradient-to-r from-slate-900 via-orange-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-md">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            <div>
              <span className="text-xs text-amber-400 font-bold uppercase tracking-wider block">Head Office — Raju Tours & Travels</span>
              <p className="text-xs sm:text-sm font-semibold text-slate-200 mt-1 leading-relaxed">
                Rajkumar Teli (M. A) — Manager, Director<br />
                2019, Yashwant Park, Nr. Dattaji Park, 8th Lane,<br />
                Rajarampuri, Kolhapur – Pin 416008
              </p>
            </div>

            <div>
              <span className="text-xs text-amber-400 font-bold uppercase tracking-wider block">Our Services</span>
              <p className="text-xs sm:text-sm font-semibold text-slate-200 mt-1 leading-relaxed">
                Flights • Holidays • Forex • Visa & Passport • Travel & Health Insurance • Train • Hotel • Car Rent • Study Abroad • Certificate Attestation
              </p>
            </div>

            <div className="md:text-right">
              <span className="text-xs text-amber-400 font-bold uppercase tracking-wider block">Direct Contact</span>
              <p className="text-sm font-bold text-white mt-1">
                Mb: 09422425629, 9765720890<br />
                Tel: 0231-2533099, 0231-2523499<br />
                <span className="text-slate-300 font-normal text-xs">rajutravels09@gmail.com | rajutravelsklh39@gmail.com</span>
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
