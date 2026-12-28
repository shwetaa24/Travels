import React, { useState } from 'react';
import { ArrowRightLeft, Search } from 'lucide-react';
import { PAGE_BANNERS } from '../data/pageBanners';

export default function EaseMyTripHeroWidget({
  activeTab,
  onSearch,
  fromCity = 'Kolhapur (CBS)',
  toCity = 'Pune',
  onSwap,
  onToChange,
  travelDate = '2026-11-26',
  onDateChange,
  onHotelCityChange,
  onInsuranceTypeChange
}) {
  const [tripType, setTripType] = useState('oneway');
  const [flightFrom, setFlightFrom] = useState('KLH');
  const [flightTo, setFlightTo] = useState('BOM');
  const [hotelCity, setHotelCity] = useState('all');
  const [trainTo, setTrainTo] = useState('Mumbai (CSMT)');
  const [insurancePlanType, setInsurancePlanType] = useState('Domestic');
  const [insuranceDays, setInsuranceDays] = useState('7 Days');
  const [insurancePax, setInsurancePax] = useState('1 Traveler');

  const banner = PAGE_BANNERS[activeTab] || PAGE_BANNERS.buses;

  const busDestinations = ['Pune', 'Mumbai', 'Goa', 'Bengaluru', 'Hyderabad'];
  const flightAirports = [
    { code: 'KLH', name: 'Kolhapur' },
    { code: 'BOM', name: 'Mumbai' },
    { code: 'DEL', name: 'New Delhi' },
    { code: 'BLR', name: 'Bengaluru' },
    { code: 'GOI', name: 'Goa' },
  ];

  const handleSwapFlights = () => {
    const tmp = flightFrom;
    setFlightFrom(flightTo);
    setFlightTo(tmp);
  };

  return (
    <section className="relative text-white py-5 sm:py-6 overflow-hidden bg-slate-900">
      {/* Subtle Photographic Banner with Slow Ken Burns Motion */}
      <img
        key={banner.image}
        src={banner.image}
        alt={banner.title}
        className="absolute inset-0 w-full h-full object-cover object-center opacity-45 animate-ken-burns"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/80 to-slate-900/70" />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 relative z-10 animate-tab-enter">
        {/* Clean Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4">
          <div>
            <h1 className="text-lg sm:text-2xl font-bold tracking-tight text-white">
              {banner.title}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
              {banner.subtitle}
            </p>
          </div>

          {/* Simple Context Selector */}
          {(activeTab === 'flights' || activeTab === 'buses' || activeTab === 'travels' || activeTab === 'insurance') && (
            <div className="inline-flex items-center bg-white/10 p-1 rounded-lg backdrop-blur-sm border border-white/15 w-fit shrink-0">
              {activeTab === 'insurance'
                ? ['Domestic', 'International', 'Student'].map((label) => (
                    <button
                      key={label}
                      type="button"
                      onClick={() => {
                        setInsurancePlanType(label);
                        if (onInsuranceTypeChange) onInsuranceTypeChange(label);
                      }}
                      className={`px-3 py-1 rounded-md text-xs font-semibold transition cursor-pointer ${
                        insurancePlanType === label
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-white/85 hover:text-white'
                      }`}
                    >
                      {label}
                    </button>
                  ))
                : [
                    { id: 'oneway', label: 'One Way' },
                    { id: 'roundtrip', label: 'Round Trip' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setTripType(item.id)}
                      className={`px-3 py-1 rounded-md text-xs font-semibold transition cursor-pointer ${
                        tripType === item.id
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-white/85 hover:text-white'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
            </div>
          )}
        </div>

        {/* Clean White Search Card */}
        <div className="bg-white rounded-xl shadow-lg border border-slate-200/80 overflow-hidden">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 items-stretch divide-y sm:divide-y-0 lg:divide-x divide-slate-200 relative">

            {/* ST BUS & PRIVATE TRAVELS */}
            {(activeTab === 'buses' || activeTab === 'travels') && (
              <>
                <div className="lg:col-span-3 px-4 py-3 relative sm:border-r sm:border-b lg:border-b-0 lg:border-r-0 border-slate-200">
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide block mb-1">
                    From
                  </label>
                  <div className="font-bold text-slate-900 text-base truncate">
                    {fromCity || 'Kolhapur (CBS)'}
                  </div>
                  <p className="text-xs text-slate-500 truncate mt-0.5">
                    {activeTab === 'travels' ? 'Raju Tours & Travels Counter, CBS' : 'MSRTC Central Bus Stand'}
                  </p>
                </div>

                <div className="hidden lg:flex absolute left-[25%] top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                  <button
                    type="button"
                    onClick={onSwap}
                    aria-label="Swap cities"
                    className="w-8 h-8 rounded-full bg-white border border-slate-300 shadow-sm flex items-center justify-center text-slate-600 hover:text-[#0066cc] hover:border-[#0066cc] transition cursor-pointer"
                  >
                    <ArrowRightLeft className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="lg:col-span-3 px-4 py-3 lg:pl-6 sm:border-b lg:border-b-0 border-slate-200">
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide block mb-1">
                    To
                  </label>
                  <select
                    value={toCity}
                    onChange={(e) => onToChange && onToChange(e.target.value)}
                    className="w-full bg-transparent font-bold text-slate-900 text-base focus:outline-hidden cursor-pointer"
                  >
                    {busDestinations.map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                  <p className="text-xs text-slate-500 truncate mt-0.5">
                    {activeTab === 'travels' ? 'Private AC Sleeper Coaches' : 'Government ST Buses'}
                  </p>
                </div>

                <div className="lg:col-span-2 px-4 py-3 sm:border-r lg:border-r-0 border-slate-200">
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide block mb-1">
                    Journey Date
                  </label>
                  <input
                    type="date"
                    value={travelDate}
                    onChange={(e) => onDateChange && onDateChange(e.target.value)}
                    className="w-full bg-transparent font-bold text-slate-900 text-sm focus:outline-hidden cursor-pointer"
                  />
                </div>

                <div className="lg:col-span-2 px-4 py-3 hidden sm:block">
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide block mb-1">
                    Coach Type
                  </label>
                  <div className="font-bold text-slate-900 text-sm">
                    {activeTab === 'travels' ? '2+1 AC Sleeper' : '2+2 Seater'}
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {activeTab === 'travels' ? 'Lower & Upper Berths' : 'MSRTC / KSRTC'}
                  </p>
                </div>
              </>
            )}

            {/* FLIGHTS */}
            {activeTab === 'flights' && (
              <>
                <div className="lg:col-span-3 px-4 py-3 relative sm:border-r sm:border-b lg:border-b-0 lg:border-r-0 border-slate-200">
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide block mb-1">
                    From
                  </label>
                  <select
                    value={flightFrom}
                    onChange={(e) => setFlightFrom(e.target.value)}
                    className="w-full bg-transparent font-bold text-slate-900 text-base focus:outline-hidden cursor-pointer"
                  >
                    {flightAirports.map((a) => (
                      <option key={a.code} value={a.code}>{a.name} ({a.code})</option>
                    ))}
                  </select>
                </div>

                <div className="hidden lg:flex absolute left-[25%] top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                  <button
                    type="button"
                    onClick={handleSwapFlights}
                    aria-label="Swap airports"
                    className="w-8 h-8 rounded-full bg-white border border-slate-300 shadow-sm flex items-center justify-center text-slate-600 hover:text-[#0066cc] transition cursor-pointer"
                  >
                    <ArrowRightLeft className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="lg:col-span-3 px-4 py-3 lg:pl-6 sm:border-b lg:border-b-0 border-slate-200">
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide block mb-1">
                    To
                  </label>
                  <select
                    value={flightTo}
                    onChange={(e) => setFlightTo(e.target.value)}
                    className="w-full bg-transparent font-bold text-slate-900 text-base focus:outline-hidden cursor-pointer"
                  >
                    {flightAirports.map((a) => (
                      <option key={a.code} value={a.code}>{a.name} ({a.code})</option>
                    ))}
                  </select>
                </div>

                <div className="lg:col-span-2 px-4 py-3 sm:border-r lg:border-r-0 border-slate-200">
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide block mb-1">
                    Departure
                  </label>
                  <input
                    type="date"
                    value={travelDate}
                    onChange={(e) => onDateChange && onDateChange(e.target.value)}
                    className="w-full bg-transparent font-bold text-slate-900 text-sm focus:outline-hidden cursor-pointer"
                  />
                </div>

                <div className="lg:col-span-2 px-4 py-3">
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide block mb-1">
                    Travellers
                  </label>
                  <div className="font-bold text-slate-900 text-sm">1 Adult, Economy</div>
                </div>
              </>
            )}

            {/* HOTELS */}
            {activeTab === 'hotels' && (
              <>
                <div className="sm:col-span-2 lg:col-span-4 px-4 py-3 sm:border-b lg:border-b-0 border-slate-200">
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide block mb-1">
                    Destination
                  </label>
                  <select
                    value={hotelCity}
                    onChange={(e) => {
                      setHotelCity(e.target.value);
                      if (onHotelCityChange) onHotelCityChange(e.target.value);
                    }}
                    className="w-full bg-transparent font-bold text-slate-900 text-base focus:outline-hidden cursor-pointer"
                  >
                    <option value="all">All Top Destinations</option>
                    <option value="Goa">Goa</option>
                    <option value="Dubai">Dubai</option>
                    <option value="Bali">Bali</option>
                    <option value="Paris">Paris</option>
                  </select>
                </div>

                <div className="lg:col-span-3 px-4 py-3 sm:border-r lg:border-r-0 border-slate-200">
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide block mb-1">
                    Check-in Date
                  </label>
                  <input
                    type="date"
                    value={travelDate}
                    onChange={(e) => onDateChange && onDateChange(e.target.value)}
                    className="w-full bg-transparent font-bold text-slate-900 text-sm focus:outline-hidden cursor-pointer"
                  />
                </div>

                <div className="lg:col-span-3 px-4 py-3">
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide block mb-1">
                    Guests
                  </label>
                  <div className="font-bold text-slate-900 text-sm">1 Room, 2 Adults</div>
                </div>
              </>
            )}

            {/* TRAINS */}
            {activeTab === 'trains' && (
              <>
                <div className="lg:col-span-3 px-4 py-3 sm:border-r sm:border-b lg:border-b-0 lg:border-r-0 border-slate-200">
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide block mb-1">
                    From Station
                  </label>
                  <div className="font-bold text-slate-900 text-base">Kolhapur (KOP)</div>
                </div>

                <div className="lg:col-span-3 px-4 py-3 sm:border-b lg:border-b-0 border-slate-200">
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide block mb-1">
                    To Station
                  </label>
                  <select
                    value={trainTo}
                    onChange={(e) => setTrainTo(e.target.value)}
                    className="w-full bg-transparent font-bold text-slate-900 text-base focus:outline-hidden cursor-pointer"
                  >
                    <option value="Mumbai (CSMT)">Mumbai (CSMT)</option>
                    <option value="Pune Junction (PUNE)">Pune Junction (PUNE)</option>
                    <option value="Tirupati (TPTY)">Tirupati (TPTY)</option>
                    <option value="Bengaluru (SBC)">Bengaluru (SBC)</option>
                  </select>
                </div>

                <div className="lg:col-span-2 px-4 py-3 sm:border-r lg:border-r-0 border-slate-200">
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide block mb-1">
                    Travel Date
                  </label>
                  <input
                    type="date"
                    value={travelDate}
                    onChange={(e) => onDateChange && onDateChange(e.target.value)}
                    className="w-full bg-transparent font-bold text-slate-900 text-sm focus:outline-hidden cursor-pointer"
                  />
                </div>

                <div className="lg:col-span-2 px-4 py-3">
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide block mb-1">
                    Class
                  </label>
                  <div className="font-bold text-slate-900 text-sm">All Classes</div>
                </div>
              </>
            )}

            {/* INSURANCE */}
            {activeTab === 'insurance' && (
              <>
                <div className="sm:col-span-2 lg:col-span-4 px-4 py-3 sm:border-b lg:border-b-0 border-slate-200">
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide block mb-1">
                    Plan Category
                  </label>
                  <select
                    value={insurancePlanType}
                    onChange={(e) => {
                      setInsurancePlanType(e.target.value);
                      if (onInsuranceTypeChange) onInsuranceTypeChange(e.target.value);
                    }}
                    className="w-full bg-transparent font-bold text-slate-900 text-base focus:outline-hidden cursor-pointer"
                  >
                    <option value="Domestic">Domestic (Bus, Train & Flight)</option>
                    <option value="International">International Medical</option>
                    <option value="Student">Student Overseas</option>
                  </select>
                </div>

                <div className="lg:col-span-3 px-4 py-3 sm:border-r lg:border-r-0 border-slate-200">
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide block mb-1">
                    Duration
                  </label>
                  <select
                    value={insuranceDays}
                    onChange={(e) => setInsuranceDays(e.target.value)}
                    className="w-full bg-transparent font-bold text-slate-900 text-sm focus:outline-hidden cursor-pointer"
                  >
                    <option value="1–3 Days">1–3 Days</option>
                    <option value="7 Days">7 Days</option>
                    <option value="15 Days">15 Days</option>
                    <option value="30 Days">30 Days</option>
                  </select>
                </div>

                <div className="lg:col-span-3 px-4 py-3">
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide block mb-1">
                    Travelers
                  </label>
                  <select
                    value={insurancePax}
                    onChange={(e) => setInsurancePax(e.target.value)}
                    className="w-full bg-transparent font-bold text-slate-900 text-sm focus:outline-hidden cursor-pointer"
                  >
                    <option value="1 Traveler">1 Traveler</option>
                    <option value="2 Travelers">2 Travelers</option>
                    <option value="4 Travelers">4 Travelers</option>
                  </select>
                </div>
              </>
            )}

            {/* OTHER TABS (Holidays, Activities, Visa, EMI, Contact, About) */}
            {!['buses', 'travels', 'flights', 'hotels', 'trains', 'insurance'].includes(activeTab) && (
              <>
                <div className="sm:col-span-2 lg:col-span-4 px-4 py-3 sm:border-b lg:border-b-0 border-slate-200">
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide block mb-1">
                    {activeTab === 'visa' ? 'Destination' : activeTab === 'emi' ? 'Trip Amount' : activeTab === 'home' || activeTab === 'contact' ? 'Office Location' : 'Destination'}
                  </label>
                  <div className="font-bold text-slate-900 text-base truncate">
                    {activeTab === 'visa'
                      ? 'Dubai, Schengen & UK'
                      : activeTab === 'emi'
                      ? '₹15,000 – ₹2,50,000'
                      : activeTab === 'home' || activeTab === 'contact'
                      ? '2019, Yashwant Park, Rajarampuri, Kolhapur'
                      : 'Goa, Kashmir, Bali & More'}
                  </div>
                </div>

                <div className="lg:col-span-3 px-4 py-3 sm:border-r lg:border-r-0 border-slate-200">
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide block mb-1">
                    {activeTab === 'emi' ? 'Tenure' : activeTab === 'home' || activeTab === 'contact' ? 'Helpline' : 'Duration'}
                  </label>
                  <div className="font-bold text-slate-900 text-sm">
                    {activeTab === 'emi'
                      ? '3 to 12 Months (0% Interest)'
                      : activeTab === 'home' || activeTab === 'contact'
                      ? '09422425629 / 0231-2533099'
                      : '3–7 Days Flexible'}
                  </div>
                </div>

                <div className="lg:col-span-3 px-4 py-3">
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide block mb-1">
                    Support
                  </label>
                  <div className="font-bold text-slate-900 text-sm">Instant Confirmation</div>
                </div>
              </>
            )}

            {/* SEARCH CTA */}
            <div className="sm:col-span-2 lg:col-span-2 p-2.5 flex items-center justify-center bg-slate-50/50">
              <button
                type="button"
                onClick={onSearch}
                className="w-full h-11 rounded-lg bg-[#ef6614] hover:bg-[#d9550b] text-white font-bold text-sm tracking-wide shadow-sm transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <Search className="w-4 h-4" />
                <span>Search</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
