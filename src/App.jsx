import React, { useState, useRef, useEffect } from 'react';
import { Bus, BedDouble, Plane, ShieldCheck, PhoneCall } from 'lucide-react';
import EaseMyTripHeader from './components/EaseMyTripHeader';
import EaseMyTripHeroWidget from './components/EaseMyTripHeroWidget';
import EvaChatWidget from './components/EvaChatWidget';
import KolhapurBusSearch from './components/KolhapurBusSearch';
import FlightSearch from './components/FlightSearch';
import TrainSearch from './components/TrainSearch';
import HotelSearch from './components/HotelSearch';
import HolidayPackages from './components/HolidayPackages';
import VisaPassport from './components/VisaPassport';
import InsurancePlans from './components/InsurancePlans';
import CityTours from './components/CityTours';
import ForexServices from './components/ForexServices';
import HomePage from './components/HomePage';
import LegalPolicies from './components/LegalPolicies';
import EmiHub from './components/EmiHub';
import AboutCompany from './components/AboutCompany';
import ContactPage from './components/ContactPage';
import AdminPanel from './components/AdminPanel';
import SuperAdminPanel from './components/SuperAdminPanel';
import BookingModal from './components/BookingModal';
import MyBookingsModal from './components/MyBookingsModal';
import CustomerAuthModal from './components/CustomerAuthModal';

const VALID_DEPTS = ['bus', 'travels', 'flights', 'hotels', 'trains', 'insurance', 'holidays', 'activities', 'visa', 'emi'];

// Detects portal & specific department admin from:
// - Subdomains: superadmin.rajutoursandtravels.com | admin.rajutoursandtravels.com | bus.admin.rajutoursandtravels.com | hotel.admin.rajutoursandtravels.com | train.admin.rajutoursandtravels.com | etc.
// - URL Paths:  /superadmin | /admin | /admin/bus | /admin/travels | /admin/flights | /admin/hotels | /admin/trains | /admin/insurance | /admin/holidays | /admin/activities | /admin/visa | /admin/emi
// - Standalone HTML files: index.html | admin.html | superadmin.html | portals/admin-bus.html | portals/admin-hotels.html | etc.
function detectPortalState() {
  if (typeof window === 'undefined') return { mode: 'public', dept: 'bus' };

  const injectedMode = window.__SHREE_PORTAL__;
  const injectedDept = window.__SHREE_DEPT__;
  if (injectedMode === 'superadmin') return { mode: 'superadmin', dept: 'bus' };
  if (injectedMode === 'admin') {
    return { mode: 'admin', dept: VALID_DEPTS.includes(injectedDept) ? injectedDept : 'bus' };
  }

  const host = (window.location.hostname || '').toLowerCase();
  const path = (window.location.pathname || '').toLowerCase();
  const hash = (window.location.hash || '').toLowerCase();
  const params = new URLSearchParams(window.location.search);
  const queryPortal = (params.get('portal') || '').toLowerCase();
  const queryDept = (params.get('dept') || '').toLowerCase();

  if (
    host.startsWith('superadmin.') ||
    path.includes('superadmin') ||
    hash.includes('superadmin') ||
    queryPortal === 'superadmin'
  ) {
    return { mode: 'superadmin', dept: 'bus' };
  }

  // Check for department-specific subdomain (e.g. hotel.admin.rajutoursandtravels.com, bus.admin.rajutoursandtravels.com)
  const deptAliasMap = {
    bus: 'bus',
    buses: 'bus',
    travels: 'travels',
    travel: 'travels',
    flight: 'flights',
    flights: 'flights',
    hotel: 'hotels',
    hotels: 'hotels',
    train: 'trains',
    trains: 'trains',
    insurance: 'insurance',
    holiday: 'holidays',
    holidays: 'holidays',
    activity: 'activities',
    activities: 'activities',
    citytours: 'activities',
    visa: 'visa',
    emi: 'emi',
  };

  for (const [alias, canonical] of Object.entries(deptAliasMap)) {
    if (
      host.startsWith(`${alias}.admin.`) ||
      path.includes(`/admin/${alias}`) ||
      path.includes(`admin-${alias}.html`) ||
      hash.includes(`admin/${alias}`)
    ) {
      return { mode: 'admin', dept: canonical };
    }
  }

  if (
    host.startsWith('admin.') ||
    path.includes('/admin') ||
    path.endsWith('admin.html') ||
    hash.includes('admin') ||
    queryPortal === 'admin'
  ) {
    const resolvedDept = deptAliasMap[queryDept] || 'bus';
    return { mode: 'admin', dept: resolvedDept };
  }

  return { mode: 'public', dept: 'bus' };
}

function detectInitialTab() {
  if (typeof window === 'undefined') return { tab: 'landing', legal: 'terms' };
  const p = (window.location.pathname || '').toLowerCase();
  if (p.includes('/privacy')) return { tab: 'legal', legal: 'privacy' };
  if (p.includes('/refund') || p.includes('/cancellation')) return { tab: 'legal', legal: 'refund' };
  if (p.includes('/delete-account') || p.includes('/data-deletion')) return { tab: 'legal', legal: 'deletion' };
  if (p.includes('/shipping') || p.includes('/delivery')) return { tab: 'legal', legal: 'delivery' };
  if (p.includes('/terms')) return { tab: 'legal', legal: 'terms' };
  return { tab: 'landing', legal: 'terms' };
}

export default function App() {
  const initialRoute = detectInitialTab();
  const [portalState, setPortalState] = useState(detectPortalState);
  const [activeTab, setActiveTab] = useState(initialRoute.tab);
  const [legalSection, setLegalSection] = useState(initialRoute.legal);
  const [currentBookingItem, setCurrentBookingItem] = useState(null);
  const [isMyBookingsOpen, setIsMyBookingsOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('shree_customer_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [fromCity, setFromCity] = useState('Kolhapur (CBS)');
  const [toCity, setToCity] = useState('Pune');
  const [travelDate, setTravelDate] = useState('2026-11-26');
  const [hotelCityFilter, setHotelCityFilter] = useState('all');
  const [insuranceCategory, setInsuranceCategory] = useState('Domestic');
  const [tourScope, setTourScope] = useState('all');
  const [bookingRefreshKey, setBookingRefreshKey] = useState(0);

  const resultsRef = useRef(null);

  useEffect(() => {
    const syncRoute = () => setPortalState(detectPortalState());
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  const navigatePortal = (mode, dept = 'bus') => {
    if (window.location.protocol === 'file:') {
      setPortalState({ mode, dept });
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const nextPath =
      mode === 'superadmin'
        ? '/superadmin'
        : mode === 'admin'
        ? `/admin/${dept}`
        : '/';
    window.history.pushState({}, '', nextPath);
    setPortalState({ mode, dept });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // === SEPARATE SUPERADMIN PORTAL (superadmin.rajutoursandtravels.com | /superadmin | superadmin.html) ===
  if (portalState.mode === 'superadmin') {
    return (
      <SuperAdminPanel
        onBackToAdmin={() => navigatePortal('admin', portalState.dept || 'bus')}
        onExitToSite={() => navigatePortal('public')}
      />
    );
  }

  // === SEPARATE DEPARTMENT ADMIN PORTALS (/admin/bus, /admin/travels, /admin/hotels, /admin/trains, etc.) ===
  if (portalState.mode === 'admin') {
    return (
      <AdminPanel
        department={portalState.dept}
        onSelectDepartment={(deptId) => navigatePortal('admin', deptId)}
        onSwitchToSuperAdmin={() => navigatePortal('superadmin')}
        onExitToSite={() => navigatePortal('public')}
      />
    );
  }

  // === PUBLIC CUSTOMER WEBSITE (rajutoursandtravels.com — ZERO Admin / SuperAdmin buttons) ===
  const handleOpenBooking = (item) => setCurrentBookingItem(item);
  const handleCloseBooking = () => setCurrentBookingItem(null);

  const handleSwapCities = () => {
    const temp = fromCity;
    setFromCity(toCity);
    setToCity(temp);
  };

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchSubmit = () => {
    if (resultsRef.current) {
      resultsRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleQuickRoute = (tabId, dest) => {
    if (dest && (tabId === 'buses' || tabId === 'travels')) {
      setToCity(dest);
    }
    setActiveTab(tabId);
    setTimeout(() => {
      if (resultsRef.current) {
        resultsRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  };

  const showOffers = activeTab !== 'contact';

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-[#0066cc] selection:text-white pb-16 md:pb-0">
      <EaseMyTripHeader
        activeTab={activeTab}
        setActiveTab={handleTabChange}
        onSelectTourScope={(scope) => setTourScope(scope)}
        openMyBookings={() => setIsMyBookingsOpen(true)}
        openEmiCalculator={() => handleTabChange('emi')}
        currentUser={currentUser}
        onOpenAuth={() => setIsAuthOpen(true)}
        onLogout={() => {
          localStorage.removeItem('shree_customer_user');
          setCurrentUser(null);
        }}
      />

      {activeTab === 'landing' ? (
        <main key="landing" className="flex-1 animate-tab-enter">
          <HomePage
            onNavigate={handleTabChange}
            onQuickRoute={handleQuickRoute}
          />
        </main>
      ) : (
        <>
          {activeTab !== 'legal' && (
            <EaseMyTripHeroWidget
              activeTab={activeTab}
              fromCity={fromCity}
              toCity={toCity}
              travelDate={travelDate}
              onSwap={handleSwapCities}
              onFromChange={(val) => setFromCity(val)}
              onToChange={(val) => setToCity(val)}
              onDateChange={(val) => setTravelDate(val)}
              onHotelCityChange={(city) => setHotelCityFilter(city)}
              onInsuranceTypeChange={(type) => setInsuranceCategory(type)}
              onSearch={handleSearchSubmit}
            />
          )}

          <main key={activeTab} ref={resultsRef} className="flex-1 max-w-[1280px] mx-auto w-full px-4 sm:px-6 pt-6 pb-12 sm:pb-16 scroll-mt-24 animate-tab-enter">
        {activeTab === 'buses' && (
          <KolhapurBusSearch 
            mode="bus"
            onSwitchMode={handleTabChange}
            initialDestination={toCity}
            onDestinationChange={(city) => setToCity(city)}
            travelDate={travelDate}
            refreshKey={bookingRefreshKey}
            onSelectBus={handleOpenBooking} 
          />
        )}

        {activeTab === 'travels' && (
          <KolhapurBusSearch 
            mode="travels"
            onSwitchMode={handleTabChange}
            initialDestination={toCity}
            onDestinationChange={(city) => setToCity(city)}
            travelDate={travelDate}
            refreshKey={bookingRefreshKey}
            onSelectBus={handleOpenBooking} 
          />
        )}

        {activeTab === 'flights' && (
          <FlightSearch hideTopSearch={true} onSelectFlight={handleOpenBooking} />
        )}

        {activeTab === 'trains' && (
          <TrainSearch hideTopSearch={true} onSelectTrain={handleOpenBooking} />
        )}

        {activeTab === 'hotels' && (
          <HotelSearch hideTopSearch={true} externalCityFilter={hotelCityFilter} onSelectHotel={handleOpenBooking} />
        )}

        {activeTab === 'holidays' && (
          <HolidayPackages tourScope={tourScope} onSelectPackage={handleOpenBooking} />
        )}

        {(activeTab === 'cabs' || activeTab === 'citytours') && (
          <CityTours onSelectTour={handleOpenBooking} />
        )}

        {activeTab === 'forex' && (
          <ForexServices onSelectService={handleOpenBooking} />
        )}

        {activeTab === 'visa' && (
          <VisaPassport onSelectVisa={handleOpenBooking} onSelectPassport={handleOpenBooking} />
        )}

        {activeTab === 'insurance' && (
          <InsurancePlans externalTripType={insuranceCategory} onSelectInsurance={handleOpenBooking} />
        )}

        {activeTab === 'emi' && (
          <EmiHub onProceedWithEmi={() => handleTabChange('travels')} />
        )}

        {activeTab === 'contact' && <ContactPage />}

        {activeTab === 'legal' && (
          <LegalPolicies
            initialSection={legalSection}
            onSectionChange={(sec) => setLegalSection(sec)}
            onAccountDeleted={() => setCurrentUser(null)}
          />
        )}

        {activeTab === 'home' && (
          <AboutCompany onNavigate={(tab) => handleTabChange(tab)} />
        )}
          </main>
        </>
      )}

      {/* Slim Single-Line Legal Policy Bar (Required for Razorpay & Google OAuth) */}
      <div className="bg-white border-t border-slate-200/80 py-3 px-4 sm:px-6 text-[11px] text-slate-500">
        <div className="max-w-[1280px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>© {new Date().getFullYear()} Raju Tours & Travels • Rajarampuri, Kolhapur</span>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-medium">
            {[
              { id: 'terms', label: 'Terms & Conditions' },
              { id: 'privacy', label: 'Privacy Policy' },
              { id: 'refund', label: 'Cancellation & Refund Policy' },
              { id: 'deletion', label: 'Account & Data Deletion' },
              { id: 'delivery', label: 'Service Delivery' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setLegalSection(item.id);
                  handleTabChange('legal');
                }}
                className="hover:text-[#0066cc] transition cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleTabChange('contact')}
              className="hover:text-[#0066cc] transition cursor-pointer"
            >
              Contact Us
            </button>
          </div>
        </div>
      </div>

      <EvaChatWidget />

      <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-[0_-4px_16px_rgba(15,23,42,0.06)] pb-safe">
        <div className="grid grid-cols-5 h-14">
          {[
            { id: 'buses', label: 'ST Bus', icon: Bus },
            { id: 'travels', label: 'Travels', icon: BedDouble },
            { id: 'flights', label: 'Flights', icon: Plane },
            { id: 'insurance', label: 'Insurance', icon: ShieldCheck },
            { id: 'contact', label: 'Contact', icon: PhoneCall },
          ].map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleTabChange(item.id)}
                className={`flex flex-col items-center justify-center gap-0.5 text-[10px] font-bold transition cursor-pointer ${
                  active ? 'text-[#0066cc]' : 'text-slate-500'
                }`}
              >
                <Icon className={`w-4 h-4 ${active ? 'scale-110 text-[#0066cc]' : ''}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {currentBookingItem && (
        <BookingModal
          bookingItem={currentBookingItem}
          currentUser={currentUser}
          onClose={handleCloseBooking}
          onBookingSuccess={() => setBookingRefreshKey(k => k + 1)}
        />
      )}

      <CustomerAuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onAuthSuccess={(user) => setCurrentUser(user)}
      />

      <MyBookingsModal
        isOpen={isMyBookingsOpen}
        currentUser={currentUser}
        onOpenAuth={() => {
          setIsMyBookingsOpen(false);
          setIsAuthOpen(true);
        }}
        onBookAgain={(item) => {
          setIsMyBookingsOpen(false);
          setCurrentBookingItem(item);
        }}
        onClose={() => setIsMyBookingsOpen(false)}
        onBookingChanged={() => setBookingRefreshKey(k => k + 1)}
      />
    </div>
  );
}
