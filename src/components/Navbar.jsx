import React from 'react';
import { 
  Home, Bus, Plane, Train, Building2, Palmtree, 
  ShieldCheck, Compass, CreditCard, FileCheck, 
  PhoneCall, BookmarkCheck, Sparkles, ChevronRight
} from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab, openMyBookings, bookingCount = 1 }) {
  const mainNav = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'buses', label: 'Raju Tours & Travels (CBS)', icon: Bus, highlight: true },
    { id: 'trains', label: 'Trains (KOP)', icon: Train },
    { id: 'flights', label: 'Flights (KLH)', icon: Plane },
    { id: 'hotels', label: 'Hotels', icon: Building2 },
    { id: 'holidays', label: 'Holidays', icon: Palmtree },
    { id: 'citytours', label: 'City Tours', icon: Compass },
    { id: 'visa', label: 'Visa & Passport', icon: FileCheck },
    { id: 'insurance', label: 'Insurance', icon: ShieldCheck },
    { id: 'emi', label: 'EMI Hub', icon: CreditCard },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs transition-all">
      {/* Top Announcement Bar */}
      <div className="bg-slate-900 text-white text-xs py-1.5 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="bg-amber-400 text-slate-950 font-black px-1.5 py-0.5 rounded text-[10px] tracking-wider uppercase">
              CBS Kolhapur
            </span>
            <span className="text-slate-300 text-xs hidden sm:inline">
              Daily luxury bus departures to <strong>Pune, Mumbai, Goa & Bengaluru</strong> with 0% No-Cost EMI
            </span>
            <span className="text-slate-300 text-xs sm:hidden">
              Konduskar & VRL from CBS Kolhapur
            </span>
          </div>

          <div className="flex items-center gap-3 sm:gap-5 text-slate-300 text-xs">
            <button
              onClick={() => setActiveTab('emi')}
              className="hover:text-amber-300 transition flex items-center gap-1 font-semibold"
            >
              <CreditCard className="w-3.5 h-3.5 text-amber-400" />
              <span>0% EMI Plans</span>
            </button>
            <span className="text-slate-700">|</span>
            <div className="flex items-center gap-1.5 text-emerald-400 font-bold">
              <PhoneCall className="w-3.5 h-3.5" />
              <span className="text-white hidden md:inline">24x7 Help:</span>
              <span>0231-2651234</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Brand Logo */}
          <div 
            className="flex items-center gap-3 cursor-pointer select-none group" 
            onClick={() => setActiveTab('home')}
          >
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-br from-amber-500 via-orange-600 to-red-600 flex items-center justify-center text-white shadow-md shadow-orange-500/20 group-hover:scale-105 transition-transform duration-200">
              <Bus className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl sm:text-2xl font-black tracking-tight text-slate-900">
                  Raju <span className="text-orange-600">Tours &amp; Travels</span>
                </span>
                <span className="bg-amber-100 text-amber-900 text-[10px] font-black px-1.5 py-0.5 rounded-full border border-amber-200">
                  Own Fleet • CBS
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-medium tracking-wide hidden sm:block">
                Kolhapur's Trusted Luxury Bus Fleet & Booking Portal
              </p>
            </div>
          </div>

          {/* Clean Desktop Navigation Menu */}
          <nav className="hidden lg:flex items-center gap-1 bg-slate-100/90 p-1.5 rounded-2xl border border-slate-200/80">
            {mainNav.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs transition-all duration-200 ${
                    isActive
                      ? 'bg-white text-brand-600 shadow-xs font-black'
                      : item.highlight
                      ? 'text-brand-700 bg-brand-50/80 hover:bg-white font-bold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white/60 font-semibold'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-brand-600' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setActiveTab('emi')}
              className="hidden sm:flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-brand-700 bg-brand-50 hover:bg-brand-100 border border-brand-200/80 rounded-xl transition shadow-xs"
            >
              <CreditCard className="w-4 h-4 text-brand-600" />
              <span>EMI Plans</span>
            </button>

            <button
              onClick={openMyBookings}
              className="flex items-center gap-2 px-3.5 py-2 text-xs font-bold text-slate-800 bg-slate-100 hover:bg-slate-200 border border-slate-200/80 rounded-xl transition shadow-xs"
            >
              <BookmarkCheck className="w-4 h-4 text-brand-600" />
              <span>My Trips</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            </button>
          </div>
        </div>

        {/* Mobile Horizontal Scrollable Nav */}
        <div className="lg:hidden flex items-center gap-2 overflow-x-auto py-2.5 no-scrollbar border-t border-slate-100">
          {mainNav.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-brand-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
