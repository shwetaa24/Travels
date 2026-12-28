import React, { useState, useRef, useEffect } from 'react';
import {
  Home, Plane, Building2, Train, Bus, Palmtree,
  Car, FileText, Banknote, ShieldCheck, BedDouble, CreditCard,
  User, BookmarkCheck, PhoneCall, Menu, X, Info,
  LogOut, ChevronDown, Globe, MapPin
} from 'lucide-react';

export default function EaseMyTripHeader({
  activeTab,
  setActiveTab,
  onSelectTourScope,
  openMyBookings,
  currentUser,
  onOpenAuth,
  onLogout
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toursDropdownOpen, setToursDropdownOpen] = useState(false);
  const toursRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (toursRef.current && !toursRef.current.contains(e.target)) {
        setToursDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const specialTourItems = [
    { label: 'Domestic Tour', scope: 'domestic', icon: MapPin },
    { label: 'International Tour', scope: 'international', icon: Globe },
  ];

  // All services moved directly into the navbar with dedicated icons (no Services dropdown)
  const navItems = [
    { id: 'landing', label: 'Home', icon: Home },
    { id: 'buses', label: 'ST Bus', icon: Bus },
    { id: 'travels', label: 'Travels', icon: BedDouble },
    { id: 'holidays', label: 'Special Tours', icon: Palmtree, hasDropdown: true },
    { id: 'flights', label: 'Flight', icon: Plane },
    { id: 'trains', label: 'Train', icon: Train },
    { id: 'hotels', label: 'Hotel', icon: Building2 },
    { id: 'visa', label: 'Visa & Passport', icon: FileText },
    { id: 'citytours', label: 'Car Rent', icon: Car },
    { id: 'forex', label: 'Forex', icon: Banknote },
    { id: 'insurance', label: 'Insurance', icon: ShieldCheck },
    { id: 'emi', label: '0% EMI', icon: CreditCard },
  ];

  const handleTabClick = (tabId) => {
    setActiveTab(tabId);
    setToursDropdownOpen(false);
    setMobileMenuOpen(false);
  };

  const handleSpecialTourClick = (scope) => {
    if (onSelectTourScope) onSelectTourScope(scope);
    setActiveTab('holidays');
    setToursDropdownOpen(false);
    setMobileMenuOpen(false);
  };

  return (
    <header className="bg-white/95 backdrop-blur-md border-b border-slate-200/90 sticky top-0 z-50 shadow-2xs">
      {/* Top Brand & Utility Bar */}
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-12 sm:h-14 gap-3">

          {/* Raju Tours & Travels Logo */}
          <button
            type="button"
            onClick={() => handleTabClick('landing')}
            className="flex items-center gap-2 cursor-pointer select-none shrink-0 text-left group"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#0066cc] to-[#004499] text-white flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="9" className="opacity-45" />
                <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" fill="currentColor" stroke="none" />
              </svg>
            </div>
            <div className="leading-tight">
              <div className="text-base sm:text-lg font-extrabold tracking-tight text-slate-900">
                Raju <span className="text-[#0066cc]">Tours &amp; Travels</span>
              </div>
              <div className="text-[10px] text-slate-500 font-medium hidden sm:block">
                Tours • Flights • Forex • Visa — Kolhapur
              </div>
            </div>
          </button>

          {/* Right Controls (Public Customer Only) */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => handleTabClick('home')}
              className={`hidden md:flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition cursor-pointer ${
                activeTab === 'home'
                  ? 'text-[#0066cc] bg-blue-50'
                  : 'text-slate-600 hover:text-[#0066cc] hover:bg-slate-50'
              }`}
            >
              <Info className="w-3.5 h-3.5" />
              <span>About Us</span>
            </button>

            <button
              type="button"
              onClick={() => handleTabClick('contact')}
              className={`hidden md:flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition cursor-pointer ${
                activeTab === 'contact'
                  ? 'text-[#0066cc] bg-blue-50'
                  : 'text-slate-600 hover:text-[#0066cc] hover:bg-slate-50'
              }`}
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>Contact</span>
            </button>

            <button
              type="button"
              onClick={openMyBookings}
              className="px-3 py-2 rounded-lg border border-slate-200 hover:border-slate-300 bg-white text-slate-700 font-semibold text-xs transition flex items-center gap-1.5 cursor-pointer"
            >
              <BookmarkCheck className="w-3.5 h-3.5 text-[#0066cc]" />
              <span className="hidden sm:inline">My Bookings</span>
              <span className="sm:hidden">Trips</span>
            </button>

            {currentUser ? (
              <div className="flex items-center gap-1.5 pl-2 pr-1.5 py-1 rounded-lg bg-slate-100 border border-slate-200">
                <div className="w-6 h-6 rounded-full bg-[#0066cc] text-white text-[11px] font-bold flex items-center justify-center uppercase shrink-0">
                  {currentUser.name?.charAt(0) || 'U'}
                </div>
                <span className="text-xs font-semibold text-slate-800 max-w-[90px] truncate hidden sm:inline">
                  {currentUser.name}
                </span>
                <button
                  type="button"
                  onClick={onLogout}
                  title="Sign out"
                  className="p-1 rounded text-slate-500 hover:text-rose-600 hover:bg-white transition cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={onOpenAuth}
                className="px-3.5 sm:px-4 py-2 rounded-lg bg-[#0066cc] hover:bg-[#0052a3] text-white font-semibold text-xs shadow-xs transition flex items-center gap-1.5 cursor-pointer"
              >
                <User className="w-3.5 h-3.5" />
                <span>Login</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
              className="md:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Main Icon Navigation Bar (Compact & Tight Spacing) */}
      <div className="border-t border-slate-100 bg-slate-50/70">
        <div className="max-w-[1320px] mx-auto px-3 sm:px-6">
          <nav className="flex items-center justify-start lg:justify-center gap-1 sm:gap-1.5 overflow-x-auto lg:overflow-visible no-scrollbar py-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;

              if (item.hasDropdown) {
                return (
                  <div
                    key={item.id}
                    ref={toursRef}
                    className="relative shrink-0"
                    onMouseEnter={() => setToursDropdownOpen(true)}
                    onMouseLeave={() => setToursDropdownOpen(false)}
                  >
                    <button
                      type="button"
                      onClick={() => setToursDropdownOpen(!toursDropdownOpen)}
                      className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg transition cursor-pointer relative ${
                        isActive
                          ? 'text-[#0066cc] bg-blue-50 font-bold'
                          : 'text-slate-600 hover:text-[#0066cc] hover:bg-white font-medium'
                      }`}
                    >
                      <Icon className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-[#0066cc]' : 'text-slate-500'}`} />
                      <span className="text-xs whitespace-nowrap flex items-center gap-0.5">
                        {item.label}
                        <ChevronDown className={`w-3 h-3 transition-transform ${toursDropdownOpen ? 'rotate-180' : ''}`} />
                      </span>
                      {isActive && (
                        <span className="absolute bottom-0 left-2.5 right-2.5 h-0.5 bg-[#0066cc] rounded-full" />
                      )}
                    </button>

                    {toursDropdownOpen && (
                      <div className="absolute left-0 top-full pt-1 w-48 z-50">
                        <div className="bg-[#0066cc] text-white rounded-xl shadow-xl border border-blue-500/40 py-1.5 overflow-hidden">
                          {specialTourItems.map((tour) => {
                            const TourIcon = tour.icon;
                            return (
                              <button
                                key={tour.scope}
                                type="button"
                                onClick={() => handleSpecialTourClick(tour.scope)}
                                className="w-full px-4 py-2 text-left text-xs font-semibold hover:bg-white/15 transition flex items-center gap-2.5 cursor-pointer"
                              >
                                <TourIcon className="w-3.5 h-3.5 text-blue-200 shrink-0" />
                                <span>{tour.label}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleTabClick(item.id)}
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg transition cursor-pointer relative shrink-0 ${
                    isActive
                      ? 'text-[#0066cc] bg-blue-50 font-bold'
                      : 'text-slate-600 hover:text-[#0066cc] hover:bg-white font-medium'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-[#0066cc]' : 'text-slate-500'}`} />
                  <span className="text-xs whitespace-nowrap">{item.label}</span>
                  {isActive && (
                    <span className="absolute bottom-0 left-2.5 right-2.5 h-0.5 bg-[#0066cc] rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Mobile Drawer for About Us & Contact */}
      {mobileMenuOpen && (
        <div className="md:hidden px-4 py-3 border-t border-slate-100 space-y-3 bg-white">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleTabClick('home')}
              className="flex-1 py-2 rounded-lg bg-slate-100 text-slate-800 font-semibold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Info className="w-3.5 h-3.5" /> About Us
            </button>
            <button
              type="button"
              onClick={() => handleTabClick('contact')}
              className="flex-1 py-2 rounded-lg bg-slate-100 text-slate-800 font-semibold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <PhoneCall className="w-3.5 h-3.5" /> Contact
            </button>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-2 text-xs">
            <div>
              <p className="font-semibold text-slate-900">Raju Tours & Travels • Rajarampuri, Kolhapur</p>
              <p className="text-[11px] text-slate-500">09422425629 / 0231-2533099</p>
            </div>
            <button
              type="button"
              onClick={() => { setMobileMenuOpen(false); openMyBookings(); }}
              className="px-3 py-1.5 rounded-lg bg-[#0066cc] text-white font-semibold text-xs cursor-pointer"
            >
              My Tickets
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
