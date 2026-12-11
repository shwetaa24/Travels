import React, { useState, useRef, useEffect } from 'react';
import {
  Plane, Building2, Train, Bus, Palmtree,
  Car, FileText, Banknote, ShieldCheck, BedDouble,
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
  const [openDropdown, setOpenDropdown] = useState(null); // 'tours' | 'services' | null
  const navRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const specialTourItems = [
    { label: 'Domestic Tour', scope: 'domestic', icon: MapPin },
    { label: 'International Tour', scope: 'international', icon: Globe },
  ];

  const serviceItems = [
    { id: 'visa', label: 'Passport', icon: FileText },
    { id: 'trains', label: 'Train Ticket', icon: Train },
    { id: 'hotels', label: 'Hotel', icon: Building2 },
    { id: 'citytours', label: 'Car Rent', icon: Car },
    { id: 'forex', label: 'Foreign Exchange', icon: Banknote },
    { id: 'insurance', label: 'Travel & Health Insurance', icon: ShieldCheck },
    { id: 'emi', label: '0% No-Cost EMI', icon: BookmarkCheck },
  ];

  const isServiceActive = serviceItems.some((s) => s.id === activeTab);

  const handleTabClick = (tabId) => {
    setActiveTab(tabId);
    setOpenDropdown(null);
    setMobileMenuOpen(false);
  };

  const handleSpecialTourClick = (scope) => {
    if (onSelectTourScope) onSelectTourScope(scope);
    setActiveTab('holidays');
    setOpenDropdown(null);
    setMobileMenuOpen(false);
  };

  return (
    <header className="bg-white/95 backdrop-blur-md border-b border-slate-200/90 sticky top-0 z-50">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-[70px] gap-4">

          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => handleTabClick('landing')}
            className="flex items-center gap-2.5 cursor-pointer select-none shrink-0 text-left group"
          >
            <div className="w-9 h-9 rounded-xl bg-[#0066cc] text-white flex items-center justify-center shadow-xs group-hover:bg-[#0052a3] transition">
              <Plane className="w-4 h-4 -rotate-45" />
            </div>
            <div className="leading-tight">
              <div className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-900">
                Shree<span className="text-[#0066cc]">Travels</span>
              </div>
              <div className="text-[11px] text-slate-500 font-medium hidden sm:block">
                Rajarampuri, Kolhapur
              </div>
            </div>
          </button>

          {/* Desktop Navigation with Special Tours & Services Dropdowns */}
          <nav ref={navRef} className="hidden lg:flex items-center gap-1">
            <button
              type="button"
              onClick={() => handleTabClick('landing')}
              className={`px-3 py-2 rounded-lg text-xs font-semibold transition cursor-pointer ${
                activeTab === 'landing' ? 'text-[#0066cc] bg-blue-50' : 'text-slate-700 hover:text-[#0066cc] hover:bg-slate-50'
              }`}
            >
              Home
            </button>

            <button
              type="button"
              onClick={() => handleTabClick('buses')}
              className={`px-3 py-2 rounded-lg text-xs font-semibold transition cursor-pointer ${
                activeTab === 'buses' ? 'text-[#0066cc] bg-blue-50' : 'text-slate-700 hover:text-[#0066cc] hover:bg-slate-50'
              }`}
            >
              ST Bus
            </button>

            <button
              type="button"
              onClick={() => handleTabClick('travels')}
              className={`px-3 py-2 rounded-lg text-xs font-semibold transition cursor-pointer ${
                activeTab === 'travels' ? 'text-[#0066cc] bg-blue-50' : 'text-slate-700 hover:text-[#0066cc] hover:bg-slate-50'
              }`}
            >
              Travels
            </button>

            {/* Special Tours Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('tours')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                onClick={() => setOpenDropdown(openDropdown === 'tours' ? null : 'tours')}
                className={`px-3 py-2 rounded-lg text-xs font-semibold transition flex items-center gap-1 cursor-pointer ${
                  activeTab === 'holidays' ? 'text-[#0066cc] bg-blue-50' : 'text-slate-700 hover:text-[#0066cc] hover:bg-slate-50'
                }`}
              >
                <span>Special Tours</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openDropdown === 'tours' ? 'rotate-180' : ''}`} />
              </button>

              {openDropdown === 'tours' && (
                <div className="absolute left-0 top-full pt-1.5 w-52 z-50">
                  <div className="bg-[#0066cc] text-white rounded-xl shadow-xl border border-blue-500/40 py-2 overflow-hidden">
                    {specialTourItems.map((item) => {
                      const Icon = item.icon;
                      return (
                        <button
                          key={item.scope}
                          type="button"
                          onClick={() => handleSpecialTourClick(item.scope)}
                          className="w-full px-4 py-2.5 text-left text-xs font-semibold hover:bg-white/15 transition flex items-center gap-2.5 cursor-pointer"
                        >
                          <Icon className="w-3.5 h-3.5 text-blue-200 shrink-0" />
                          <span>{item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => handleTabClick('flights')}
              className={`px-3 py-2 rounded-lg text-xs font-semibold transition cursor-pointer ${
                activeTab === 'flights' ? 'text-[#0066cc] bg-blue-50' : 'text-slate-700 hover:text-[#0066cc] hover:bg-slate-50'
              }`}
            >
              Flight
            </button>

            <button
              type="button"
              onClick={() => handleTabClick('visa')}
              className={`px-3 py-2 rounded-lg text-xs font-semibold transition cursor-pointer ${
                activeTab === 'visa' ? 'text-[#0066cc] bg-blue-50' : 'text-slate-700 hover:text-[#0066cc] hover:bg-slate-50'
              }`}
            >
              Visa
            </button>

            {/* Services Dropdown (Exact match to uploaded screenshot) */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('services')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                onClick={() => setOpenDropdown(openDropdown === 'services' ? null : 'services')}
                className={`px-3 py-2 rounded-lg text-xs font-semibold transition flex items-center gap-1 cursor-pointer ${
                  isServiceActive ? 'text-[#0066cc] bg-blue-50' : 'text-slate-700 hover:text-[#0066cc] hover:bg-slate-50'
                }`}
              >
                <span>Services</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openDropdown === 'services' ? 'rotate-180' : ''}`} />
              </button>

              {openDropdown === 'services' && (
                <div className="absolute left-0 top-full pt-1.5 w-60 z-50">
                  <div className="bg-[#0066cc] text-white rounded-xl shadow-xl border border-blue-500/40 py-2 overflow-hidden">
                    {serviceItems.map((svc) => {
                      const Icon = svc.icon;
                      return (
                        <button
                          key={svc.label}
                          type="button"
                          onClick={() => handleTabClick(svc.id)}
                          className="w-full px-4 py-2.5 text-left text-xs font-semibold hover:bg-white/15 transition flex items-center gap-2.5 cursor-pointer"
                        >
                          <Icon className="w-3.5 h-3.5 text-blue-200 shrink-0" />
                          <span>{svc.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => handleTabClick('home')}
              className={`px-3 py-2 rounded-lg text-xs font-semibold transition cursor-pointer ${
                activeTab === 'home' ? 'text-[#0066cc] bg-blue-50' : 'text-slate-700 hover:text-[#0066cc] hover:bg-slate-50'
              }`}
            >
              About Us
            </button>

            <button
              type="button"
              onClick={() => handleTabClick('contact')}
              className={`px-3 py-2 rounded-lg text-xs font-semibold transition cursor-pointer ${
                activeTab === 'contact' ? 'text-[#0066cc] bg-blue-50' : 'text-slate-700 hover:text-[#0066cc] hover:bg-slate-50'
              }`}
            >
              Contact
            </button>
          </nav>

          {/* Right Controls (Public Customer Only) */}
          <div className="flex items-center gap-2 shrink-0">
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
              className="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Quick Bar */}
        <div className="lg:hidden -mx-4 sm:-mx-6 px-4 sm:px-6 py-2 border-t border-slate-100 bg-slate-50/70">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {[
              { id: 'buses', label: 'ST Bus', icon: Bus },
              { id: 'travels', label: 'Travels', icon: BedDouble },
              { id: 'holidays', label: 'Special Tours', icon: Palmtree },
              { id: 'flights', label: 'Flight', icon: Plane },
              { id: 'visa', label: 'Visa & Passport', icon: FileText },
              { id: 'trains', label: 'Train', icon: Train },
              { id: 'hotels', label: 'Hotel', icon: Building2 },
              { id: 'citytours', label: 'Car Rent', icon: Car },
              { id: 'forex', label: 'Forex', icon: Banknote },
              { id: 'insurance', label: 'Insurance', icon: ShieldCheck },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleTabClick(tab.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs whitespace-nowrap shrink-0 transition cursor-pointer ${
                    isActive
                      ? 'bg-[#0066cc] text-white font-semibold'
                      : 'bg-white border border-slate-200 text-slate-700 font-medium'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-slate-500'}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-slate-100 space-y-4 bg-white">
            <div>
              <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider block mb-2">
                Special Tours
              </span>
              <div className="grid grid-cols-2 gap-2">
                {specialTourItems.map((item) => (
                  <button
                    key={item.scope}
                    type="button"
                    onClick={() => handleSpecialTourClick(item.scope)}
                    className="px-3 py-2 rounded-lg bg-blue-50 text-[#0066cc] font-semibold text-xs text-left cursor-pointer"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider block mb-2">
                Services
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {serviceItems.map((svc) => (
                  <button
                    key={svc.label}
                    type="button"
                    onClick={() => handleTabClick(svc.id)}
                    className="px-3 py-2 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-800 font-medium text-xs text-left cursor-pointer"
                  >
                    {svc.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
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

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div>
                <p className="font-semibold text-slate-900">Shree Travels • Rajarampuri, Kolhapur</p>
                <p className="text-[11px] text-slate-500">09422425629 / 0231-2533099</p>
              </div>
              <button
                type="button"
                onClick={() => { setMobileMenuOpen(false); openMyBookings(); }}
                className="px-3.5 py-1.5 rounded-lg bg-[#0066cc] text-white font-semibold text-xs cursor-pointer"
              >
                View My Tickets
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
