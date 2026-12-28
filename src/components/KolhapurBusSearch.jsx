import React, { useState, useEffect } from 'react';
import { 
  Bus, MapPin, Star, ShieldCheck, Sparkles,
  CreditCard, Filter, X, RotateCcw, SlidersHorizontal,
  Building, BedDouble, Armchair
} from 'lucide-react';
import { 
  ST_BUSES_FROM_CBS, 
  ST_BOARDING_POINTS, 
  PRIVATE_TRAVELS_FROM_CBS, 
  TRAVELS_BOARDING_POINTS 
} from '../data/kolhapurBuses';
import { apiFetch } from '../utils/api';

export default function KolhapurBusSearch({ 
  mode = 'bus', // 'bus' (MSRTC/ST State Seaters) | 'travels' (Private AC Sleepers)
  onSwitchMode,
  onSelectBus, 
  initialDestination = 'Pune', 
  onDestinationChange, 
  travelDate = '2026-11-26',
  refreshKey = 0
}) {
  const isPrivateTravels = mode === 'travels';
  const [items, setItems] = useState([]);
  const [bookedSeatsMap, setBookedSeatsMap] = useState({});
  const [dbSynced, setDbSynced] = useState(false);
  const [boardingPoints, setBoardingPoints] = useState(
    isPrivateTravels ? TRAVELS_BOARDING_POINTS : ST_BOARDING_POINTS
  );
  const [loading, setLoading] = useState(true);

  // Search parameters
  const [destination, setDestination] = useState(initialDestination);
  
  // Filters
  const [operatorFilter, setOperatorFilter] = useState('all');
  const [modelFilter, setModelFilter] = useState('all');
  const [timeFilter, setTimeFilter] = useState('all');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Selected item for seat layout modal
  const [activeVehicle, setActiveVehicle] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [selectedBoardingPoint, setSelectedBoardingPoint] = useState('');
  const [selectedDropPoint, setSelectedDropPoint] = useState('');

  const popularRoutes = isPrivateTravels
    ? [
        { city: 'Pune', fare: '₹650', duration: '5h 00m' },
        { city: 'Mumbai', fare: '₹950', duration: '8h 15m' },
        { city: 'Goa', fare: '₹750', duration: '5h 00m' },
        { city: 'Bengaluru', fare: '₹1,350', duration: '10h 00m' },
        { city: 'Hyderabad', fare: '₹1,490', duration: '11h 15m' },
      ]
    : [
        { city: 'Pune', fare: '₹360', duration: '4h 45m' },
        { city: 'Mumbai', fare: '₹690', duration: '8h 30m' },
        { city: 'Goa', fare: '₹480', duration: '5h 15m' },
        { city: 'Bengaluru', fare: '₹1,080', duration: '10h 00m' },
        { city: 'Hyderabad', fare: '₹1,190', duration: '11h 30m' },
      ];

  useEffect(() => {
    if (initialDestination && initialDestination !== destination) {
      setDestination(initialDestination);
      setOperatorFilter('all');
    }
  }, [initialDestination]);

  useEffect(() => {
    setOperatorFilter('all');
    setModelFilter('all');
    setTimeFilter('all');
    setActiveVehicle(null);
    loadInventory();
  }, [destination, mode, travelDate, refreshKey]);

  const handleRouteSelect = (city) => {
    setDestination(city);
    setOperatorFilter('all');
    if (onDestinationChange) onDestinationChange(city);
  };

  const loadInventory = async () => {
    setLoading(true);
    const sourceList = isPrivateTravels ? PRIVATE_TRAVELS_FROM_CBS : ST_BUSES_FROM_CBS;
    const bpList = isPrivateTravels ? TRAVELS_BOARDING_POINTS : ST_BOARDING_POINTS;

    let liveSeatLocks = {};
    let adminOverrides = [];
    try {
      const deptKey = isPrivateTravels ? 'travels' : 'bus';
      const [seatData, invData] = await Promise.all([
        apiFetch(`/api/seats/booked?date=${encodeURIComponent(travelDate)}`),
        apiFetch(`/api/admin/${deptKey}/inventory`)
      ]);
      liveSeatLocks = seatData?.bookedByVehicle || {};
      adminOverrides = Array.isArray(invData) ? invData : [];
      setDbSynced(true);
    } catch {
      setDbSynced(false);
    }

    // Merge live SQLite booked seats & admin fare overrides into each vehicle
    const matches = sourceList
      .filter(b => b.destination.toLowerCase() === destination.toLowerCase())
      .map(b => {
        const lockedForVehicle = liveSeatLocks[b.id] || [];
        // Match admin fare update by operator + destination name if present in SQLite
        const matchedOverride = adminOverrides.find(
          inv =>
            inv.name.toLowerCase().includes(b.operator.split(' ')[0].toLowerCase()) &&
            inv.name.toLowerCase().includes(b.destination.toLowerCase())
        );
        const liveFare = matchedOverride && matchedOverride.price > 0 ? matchedOverride.price : b.fare;
        const isPaused = matchedOverride && matchedOverride.status === 'PAUSED';

        if (b.seaterLayout) {
          const updatedSeater = b.seaterLayout.map(s => ({
            ...s,
            price: liveFare,
            status: lockedForVehicle.includes(s.no) ? 'booked' : s.status
          }));
          const avail = updatedSeater.filter(s => s.status !== 'booked').length;
          return { ...b, fare: liveFare, isPaused, seaterLayout: updatedSeater, availableSeatsCount: avail };
        }

        if (b.layout) {
          const fareDiff = liveFare - b.fare;
          const updatedLower = b.layout.lowerDeck.map(s => ({
            ...s,
            price: Math.max(100, s.price + fareDiff),
            status: lockedForVehicle.includes(s.no) ? 'booked' : s.status
          }));
          const updatedUpper = b.layout.upperDeck.map(s => ({
            ...s,
            price: Math.max(100, s.price + fareDiff),
            status: lockedForVehicle.includes(s.no) ? 'booked' : s.status
          }));
          const avail =
            updatedLower.filter(s => s.status !== 'booked').length +
            updatedUpper.filter(s => s.status !== 'booked').length;
          return {
            ...b,
            fare: liveFare,
            isPaused,
            layout: { lowerDeck: updatedLower, upperDeck: updatedUpper },
            availableSeatsCount: avail
          };
        }

        return { ...b, fare: liveFare, isPaused };
      })
      .filter(b => !b.isPaused);

    setBookedSeatsMap(liveSeatLocks);
    setItems(matches);
    setBoardingPoints(bpList);
    setSelectedBoardingPoint(bpList[0]?.name || '');
    setLoading(false);
  };

  const filteredItems = items.filter(bus => {
    if (operatorFilter !== 'all' && !bus.operator.toLowerCase().includes(operatorFilter.toLowerCase())) {
      return false;
    }
    if (modelFilter !== 'all' && !bus.busType.toLowerCase().includes(modelFilter.toLowerCase())) {
      return false;
    }
    if (timeFilter !== 'all') {
      const hour = parseInt(bus.departureTime.split(':')[0], 10);
      if (timeFilter === 'morning' && (hour < 6 || hour >= 12)) return false;
      if (timeFilter === 'afternoon' && (hour < 12 || hour >= 20)) return false;
      if (timeFilter === 'night' && (hour >= 6 && hour < 20)) return false;
    }
    return true;
  });

  const uniqueOperators = Array.from(new Set(items.map(b => b.operator)));
  const activeFilterCount =
    (operatorFilter !== 'all' ? 1 : 0) +
    (modelFilter !== 'all' ? 1 : 0) +
    (timeFilter !== 'all' ? 1 : 0);

  const handleOpenSeatLayout = (bus) => {
    setActiveVehicle(bus);
    setSelectedSeats([]);
    setSelectedBoardingPoint(boardingPoints[0]?.name || '');
    setSelectedDropPoint(bus.dropPoints[0] || 'Main City Drop Point');
  };

  const toggleSeat = (seatNo, status, price) => {
    if (status === 'booked') return;
    if (selectedSeats.some(s => s.no === seatNo)) {
      setSelectedSeats(selectedSeats.filter(s => s.no !== seatNo));
    } else {
      setSelectedSeats([...selectedSeats, { no: seatNo, price }]);
    }
  };

  const totalSeatPrice = selectedSeats.reduce((sum, s) => sum + s.price, 0);

  const handleProceedBooking = () => {
    if (selectedSeats.length === 0) return;
    const seatNames = selectedSeats.map(s => s.no).join(', ');
    onSelectBus({
      type: isPrivateTravels ? 'travels' : 'bus',
      title: `${activeVehicle.operator} (${isPrivateTravels ? 'Private Sleeper' : 'ST Bus'} via Raju Tours & Travels): Kolhapur → ${activeVehicle.destination}`,
      price: totalSeatPrice,
      details: `${activeVehicle.busType} • Dep: ${activeVehicle.departureTime} • ${isPrivateTravels ? 'Berths' : 'Seats'}: ${seatNames} • Pickup: ${selectedBoardingPoint}`,
      extra: {
        bus: activeVehicle,
        travelDate,
        selectedSeats: selectedSeats.map(s => s.no),
        boardingPoint: selectedBoardingPoint,
        dropPoint: selectedDropPoint
      }
    });
    setActiveVehicle(null);
  };

  const accentText = isPrivateTravels ? 'text-indigo-700' : 'text-rose-700';
  const accentBg = isPrivateTravels ? 'bg-indigo-600' : 'bg-rose-600';
  const accentSoft = isPrivateTravels ? 'bg-indigo-50 border-indigo-200 text-indigo-800' : 'bg-rose-50 border-rose-200 text-rose-800';

  const coachModels = isPrivateTravels
    ? [
        { id: 'all', name: 'All Sleeper Coaches' },
        { id: 'Volvo', name: 'Volvo Multi-Axle B11R' },
        { id: 'BharatBenz', name: 'BharatBenz AC Sleeper' },
        { id: 'Scania', name: 'Scania Diamond Class' },
        { id: 'Mercedes', name: 'Mercedes-Benz High-Deck' },
      ]
    : [
        { id: 'all', name: 'All ST Bus Types' },
        { id: 'Volvo', name: 'Shivneri / Airavat Volvo AC' },
        { id: 'Shivshahi', name: 'Shivshahi AC Seater' },
        { id: 'Hirkani', name: 'Hirkani Semi-Luxury' },
        { id: 'Ashwamedh', name: 'Ashwamedh Multi-Axle' },
      ];

  const filterPanelContent = (
    <div className="space-y-5">
      {/* Operator Filter */}
      <div>
        <label className="text-xs font-bold text-slate-700 block mb-2 uppercase tracking-wider">
          {isPrivateTravels ? 'Private Travel Operators' : 'State Transport Corporations'}
        </label>
        <div className="space-y-1.5 text-xs">
          <label 
            className={`flex items-center justify-between p-2 rounded-xl cursor-pointer transition border ${
              operatorFilter === 'all' ? `${accentSoft} font-bold` : 'border-transparent hover:bg-slate-50 text-slate-700 font-medium'
            }`}
          >
            <div className="flex items-center gap-2">
              <input
                type="radio"
                name={`operatorFilter-${mode}`}
                checked={operatorFilter === 'all'}
                onChange={() => setOperatorFilter('all')}
                className="rounded"
              />
              <span>All ({items.length})</span>
            </div>
          </label>

          {uniqueOperators.map(op => {
            const count = items.filter(b => b.operator === op).length;
            return (
              <label 
                key={op}
                className={`flex items-center justify-between p-2 rounded-xl cursor-pointer transition border ${
                  operatorFilter === op ? `${accentSoft} font-bold` : 'border-transparent hover:bg-slate-50 text-slate-700 font-medium'
                }`}
              >
                <div className="flex items-center gap-2">
                  <input
                    type="radio"
                    name={`operatorFilter-${mode}`}
                    checked={operatorFilter === op}
                    onChange={() => setOperatorFilter(op)}
                    className="rounded"
                  />
                  <span>{op}</span>
                </div>
                <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-bold">{count}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Coach Category Filter */}
      <div>
        <label className="text-xs font-bold text-slate-700 block mb-2 uppercase tracking-wider">
          {isPrivateTravels ? 'Luxury Coach Model' : 'ST Bus Category'}
        </label>
        <div className="space-y-1.5 text-xs">
          {coachModels.map(op => (
            <label 
              key={op.id}
              className={`flex items-center gap-2 p-2 rounded-xl cursor-pointer transition border ${
                modelFilter === op.id ? `${accentSoft} font-bold` : 'border-transparent hover:bg-slate-50 text-slate-700 font-medium'
              }`}
            >
              <input
                type="radio"
                name={`busModel-${mode}`}
                checked={modelFilter === op.id}
                onChange={() => setModelFilter(op.id)}
                className="rounded"
              />
              <span>{op.name}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Departure Timing Filter */}
      <div>
        <label className="text-xs font-bold text-slate-700 block mb-2 uppercase tracking-wider">
          Departure Time
        </label>
        <div className="space-y-1.5 text-xs">
          {[
            { id: 'all', label: 'All Departures' },
            { id: 'morning', label: 'Morning (06:00 – 12:00)' },
            { id: 'afternoon', label: 'Afternoon (12:00 – 20:00)' },
            { id: 'night', label: 'Night (20:00 – 05:00)' },
          ].map(time => (
            <label 
              key={time.id}
              className={`flex items-center gap-2 p-2 rounded-xl cursor-pointer transition border ${
                timeFilter === time.id ? `${accentSoft} font-bold` : 'border-transparent hover:bg-slate-50 text-slate-700 font-medium'
              }`}
            >
              <input
                type="radio"
                name={`busTiming-${mode}`}
                checked={timeFilter === time.id}
                onChange={() => setTimeFilter(time.id)}
                className="rounded"
              />
              <span>{time.label}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="py-4 sm:py-6">

      {/* Clear Mode Comparison Switcher: ST/MSRTC Bus vs Private Luxury Travels */}
      <div className="grid grid-cols-2 gap-2.5 sm:gap-4 mb-5">
        <button
          onClick={() => onSwitchMode && onSwitchMode('buses')}
          className={`p-3 sm:p-4 rounded-2xl border-2 text-left transition cursor-pointer flex items-center gap-3 ${
            !isPrivateTravels
              ? 'bg-rose-50/80 border-rose-600 shadow-sm ring-2 ring-rose-100'
              : 'bg-white border-slate-200 hover:border-rose-300 opacity-85 hover:opacity-100'
          }`}
        >
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
            !isPrivateTravels ? 'bg-rose-600 text-white shadow-sm' : 'bg-rose-50 text-rose-600'
          }`}>
            <Armchair className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="font-black text-xs sm:text-sm text-slate-900">ST / MSRTC Bus</span>
              <span className="text-[9px] sm:text-[10px] font-black uppercase px-1.5 py-0.5 rounded-full bg-rose-100 text-rose-700">
                2+2 Seater
              </span>
            </div>
            <p className="text-[10px] sm:text-xs text-slate-500 truncate mt-0.5">
              Shivneri • Shivshahi • Hirkani • CBS Platforms (From ₹360)
            </p>
          </div>
        </button>

        <button
          onClick={() => onSwitchMode && onSwitchMode('travels')}
          className={`p-3 sm:p-4 rounded-2xl border-2 text-left transition cursor-pointer flex items-center gap-3 ${
            isPrivateTravels
              ? 'bg-indigo-50/80 border-indigo-600 shadow-sm ring-2 ring-indigo-100'
              : 'bg-white border-slate-200 hover:border-indigo-300 opacity-85 hover:opacity-100'
          }`}
        >
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
            isPrivateTravels ? 'bg-indigo-600 text-white shadow-sm' : 'bg-indigo-50 text-indigo-600'
          }`}>
            <BedDouble className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="font-black text-xs sm:text-sm text-slate-900">Private Travels</span>
              <span className="text-[9px] sm:text-[10px] font-black uppercase px-1.5 py-0.5 rounded-full bg-indigo-100 text-indigo-700">
                2+1 AC Sleeper
              </span>
            </div>
            <p className="text-[10px] sm:text-xs text-slate-500 truncate mt-0.5">
              Konduskar • VRL • Sanjay • Paulo • Luxury Berths (From ₹650)
            </p>
          </div>
        </button>
      </div>
      
      {/* Header + Quick Route Chips */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3.5 mb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
              isPrivateTravels ? 'bg-indigo-100 text-indigo-700' : 'bg-rose-100 text-rose-700'
            }`}>
              {isPrivateTravels ? <Sparkles className="w-4 h-4" /> : <Bus className="w-4 h-4" />}
            </span>
            <h1 className="text-base sm:text-xl lg:text-2xl font-black text-slate-900 tracking-tight leading-snug">
              {isPrivateTravels
                ? `Private AC Sleeper Travels: Kolhapur → ${destination}`
                : `MSRTC & State Transport Buses: CBS Kolhapur → ${destination}`}
            </h1>
          </div>
          <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">
            {isPrivateTravels
              ? 'Luxury 2+1 Lower/Upper Deck AC Sleepers with Private Lounge & Highway Pickups (Konduskar, VRL, Sanjay, Paulo, SRS)'
              : 'Fixed-tariff Government & Interstate Seater Buses departing directly from CBS ST Stand Platforms (Shivneri, Shivshahi, Hirkani, KSRTC)'}
          </p>
        </div>

        {/* Popular Destination Quick-Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 lg:pb-0">
          <span className="text-[10px] font-bold text-slate-400 mr-0.5 uppercase shrink-0">Routes:</span>
          {popularRoutes.map((r) => {
            const isSelected = destination === r.city;
            return (
              <button
                key={r.city}
                onClick={() => handleRouteSelect(r.city)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shrink-0 cursor-pointer ${
                  isSelected
                    ? `${accentBg} text-white shadow-sm`
                    : 'bg-white border border-slate-200 text-slate-700 hover:border-slate-400'
                }`}
              >
                <span>{r.city}</span>
                <span className={`text-[10px] ${isSelected ? 'text-white/90 font-extrabold' : `${accentText} font-semibold`}`}>
                  {r.fare}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Results Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-5 lg:gap-6">
        
        {/* Desktop Sticky Filter Sidebar */}
        <aside className="hidden lg:block lg:col-span-1 space-y-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs sticky top-24">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
              <h3 className="font-extrabold text-xs text-slate-900 flex items-center gap-2 uppercase tracking-wider">
                <Filter className={`w-3.5 h-3.5 ${accentText}`} />
                {isPrivateTravels ? 'Filter Travels' : 'Filter ST Buses'}
              </h3>
              {activeFilterCount > 0 && (
                <button
                  onClick={() => { setOperatorFilter('all'); setModelFilter('all'); setTimeFilter('all'); }}
                  className={`text-[11px] ${accentText} font-bold hover:underline flex items-center gap-1 cursor-pointer`}
                >
                  <RotateCcw className="w-3 h-3" /> Reset
                </button>
              )}
            </div>

            {filterPanelContent}

            {/* Boarding Info Card */}
            <div className="mt-5 pt-4 border-t border-slate-100">
              <h4 className="font-black text-[11px] text-slate-900 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                {isPrivateTravels ? <MapPin className="w-3.5 h-3.5 text-indigo-600" /> : <Building className="w-3.5 h-3.5 text-rose-600" />}
                {isPrivateTravels ? 'Private Travels Boarding' : 'CBS ST Stand Platforms'}
              </h4>
              <div className={`p-2.5 rounded-xl border text-[11px] text-slate-600 ${accentSoft}`}>
                <strong className="text-slate-900 block">
                  {isPrivateTravels ? 'Raju Tours & Travels Lounge (Opp. CBS)' : 'CBS Central ST Bus Stand'}
                </strong>
                <span className="text-[10px] block mt-0.5">
                  {isPrivateTravels
                    ? 'Mahalaxmi Chambers • Kawala Naka • Tawade Hotel'
                    : 'Platform 1–6 (Pune, Mumbai, Goa & Interstate Bays)'}
                </span>
                <span className={`text-[10px] font-bold block mt-1 ${accentText}`}>
                  📞 0231-2651234 / +91 98220 12345
                </span>
              </div>
            </div>
          </div>
        </aside>

        {/* Results Column */}
        <div className="lg:col-span-3 space-y-3.5 sm:space-y-4">
          
          {/* Results Summary + Mobile Filter Button */}
          <div className="flex flex-wrap items-center justify-between gap-2 bg-white px-3.5 sm:px-4 py-3 rounded-2xl border border-slate-200/80 shadow-xs">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-bold text-slate-900 text-xs sm:text-sm">
                {filteredItems.length} {isPrivateTravels ? 'Private Sleeper Coaches' : 'ST / MSRTC Buses'} to {destination}
              </span>
              <span className={`text-[10px] sm:text-xs font-bold flex items-center gap-1 px-2 py-0.5 rounded-full ${
                isPrivateTravels ? 'bg-indigo-50 text-indigo-700' : 'bg-rose-50 text-rose-700'
              }`}>
                <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${isPrivateTravels ? 'bg-indigo-500' : 'bg-rose-500'}`} />
                {dbSynced
                  ? (isPrivateTravels ? 'Live SQLite Seat Sync • 2+1 Sleepers' : 'Live SQLite Seat Sync • 2+2 Seaters')
                  : (isPrivateTravels ? '2+1 AC Sleeper Berths' : '2+2 Pushback Seaters • Govt Tariff')}
              </span>
            </div>

            <button
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-800 cursor-pointer transition"
            >
              <SlidersHorizontal className={`w-3.5 h-3.5 ${accentText}`} />
              <span>Filters</span>
              {activeFilterCount > 0 && (
                <span className={`w-4 h-4 rounded-full text-white text-[10px] flex items-center justify-center font-black ${accentBg}`}>
                  {activeFilterCount}
                </span>
              )}
            </button>
          </div>

          {loading ? (
            <div className="py-16 text-center bg-white rounded-3xl border border-slate-200">
              <div className={`w-8 h-8 border-4 border-t-transparent rounded-full animate-spin mx-auto mb-2.5 ${
                isPrivateTravels ? 'border-indigo-600' : 'border-rose-600'
              }`} />
              <p className="text-xs font-bold text-slate-500">
                Loading {isPrivateTravels ? 'Private Luxury Travels' : 'MSRTC ST Buses'}...
              </p>
            </div>
          ) : filteredItems.length === 0 ? (
            <div className="py-12 px-4 text-center bg-white rounded-3xl border border-slate-200">
              <p className="text-sm font-bold text-slate-800">No services match your selected filters.</p>
              <button
                onClick={() => { setOperatorFilter('all'); setModelFilter('all'); setTimeFilter('all'); }}
                className={`mt-3 px-4 py-2 rounded-xl text-white text-xs font-bold cursor-pointer ${accentBg}`}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            filteredItems.map((bus) => {
              const emiVal = Math.round(bus.fare / 3);
              return (
                <div 
                  key={bus.id}
                  className={`bg-white rounded-2xl sm:rounded-3xl border shadow-xs hover:shadow-lg transition-all p-4 sm:p-6 ${
                    isPrivateTravels
                      ? 'border-slate-200/90 hover:border-indigo-400'
                      : 'border-slate-200/90 hover:border-rose-400'
                  }`}
                >
                  {/* Card Top */}
                  <div className="flex items-start justify-between gap-3 pb-3.5 border-b border-slate-100">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                        <span className="text-base sm:text-lg font-black text-slate-900">
                          {bus.operator}
                        </span>
                        <span className="bg-emerald-50 text-emerald-700 text-[10px] font-black px-1.5 sm:px-2 py-0.5 rounded-full border border-emerald-200 flex items-center gap-0.5">
                          <Star className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-emerald-600" /> {bus.rating}
                        </span>
                        <span className={`text-[9px] sm:text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider ${
                          isPrivateTravels ? 'bg-indigo-100 text-indigo-700' : 'bg-rose-100 text-rose-700'
                        }`}>
                          {bus.serviceTier}
                        </span>
                      </div>
                      <p className="text-[11px] sm:text-xs text-slate-500 font-medium mt-1 truncate">
                        {bus.busType}
                      </p>
                      {!isPrivateTravels && bus.platform && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded-md mt-1.5 border border-rose-100">
                          <Building className="w-3 h-3" /> {bus.platform}
                        </span>
                      )}
                    </div>

                    <div className="text-right shrink-0">
                      <div className="text-xl sm:text-2xl font-black text-slate-900">
                        ₹{bus.fare.toLocaleString('en-IN')}
                      </div>
                      <div className="text-[10px] sm:text-[11px] text-emerald-600 font-bold flex items-center justify-end gap-1">
                        {isPrivateTravels ? (
                          <>
                            <CreditCard className="w-3 h-3 hidden sm:inline" />
                            <span>0% EMI ₹{emiVal}/mo</span>
                          </>
                        ) : (
                          <span>Fixed ST Govt Fare</span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Middle Timeline */}
                  <div className="py-3.5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center justify-between sm:justify-start gap-3 sm:gap-6">
                      <div>
                        <div className="text-lg sm:text-xl font-black text-slate-900">{bus.departureTime}</div>
                        <div className={`text-[11px] sm:text-xs font-bold ${accentText}`}>{bus.origin}</div>
                        <div className="text-[10px] text-slate-400">
                          {isPrivateTravels ? 'Raju Tours & Travels Pickup' : 'CBS ST Bay'}
                        </div>
                      </div>

                      <div className="flex flex-col items-center flex-1 sm:flex-none">
                        <span className="text-[10px] sm:text-[11px] text-slate-500 font-semibold">{bus.duration}</span>
                        <div className={`w-full max-w-[90px] sm:w-24 h-0.5 relative my-1 ${
                          isPrivateTravels ? 'bg-indigo-300' : 'bg-rose-300'
                        }`}>
                          <div className={`absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full ${accentBg}`} />
                        </div>
                        <span className="text-[9px] sm:text-[10px] text-emerald-600 font-bold">
                          {isPrivateTravels ? 'Luxury Express' : 'ST Highway'}
                        </span>
                      </div>

                      <div className="text-right sm:text-left">
                        <div className="text-lg sm:text-xl font-black text-slate-900">{bus.arrivalTime}</div>
                        <div className="text-[11px] sm:text-xs font-bold text-slate-700">{bus.destination}</div>
                        <div className="text-[10px] text-slate-400">
                          {isPrivateTravels ? 'City Drop Points' : 'Main ST Stand'}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                      <div className="text-left sm:text-right">
                        <span className="text-xs font-extrabold text-emerald-600 block">
                          {bus.availableSeatsCount} {isPrivateTravels ? 'Berths' : 'Seats'} Left
                        </span>
                        <span className="text-[10px] text-slate-400 font-medium">
                          {isPrivateTravels ? 'Lower & Upper Sleeper' : '2+2 Pushback Chairs'}
                        </span>
                      </div>

                      <button
                        onClick={() => handleOpenSeatLayout(bus)}
                        className={`px-5 py-2.5 rounded-xl text-white font-black text-xs shadow-md transition transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer ${
                          isPrivateTravels
                            ? 'bg-gradient-to-r from-indigo-600 to-[#ef6614] hover:opacity-95 shadow-indigo-500/20'
                            : 'bg-rose-600 hover:bg-rose-700 shadow-rose-500/20'
                        }`}
                      >
                        {isPrivateTravels ? 'Select Sleeper Berth' : 'Select ST Seat'}
                      </button>
                    </div>
                  </div>

                  {/* Amenities Bottom Line */}
                  <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-[10px] sm:text-[11px] text-slate-500">
                    <div className="flex flex-wrap gap-1.5">
                      {bus.amenities.slice(0, 4).map((am, i) => (
                        <span key={i} className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md font-medium">
                          {am}
                        </span>
                      ))}
                    </div>
                    <div className={`flex items-center gap-1 font-semibold text-[10px] ${accentText}`}>
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>Raju Tours & Travels Authorized Ticket</span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

      </div>

      {/* MOBILE / TABLET FILTER DRAWER */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden bg-slate-950/60 backdrop-blur-xs flex justify-end">
          <div className="w-[86vw] max-w-sm bg-white h-full flex flex-col shadow-2xl animate-in slide-in-from-right duration-200">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <h3 className="font-black text-sm text-slate-900 flex items-center gap-2">
                <SlidersHorizontal className={`w-4 h-4 ${accentText}`} />
                {isPrivateTravels ? 'Filter Private Travels' : 'Filter ST Buses'}
              </h3>
              <button
                onClick={() => setMobileFiltersOpen(false)}
                className="p-1.5 rounded-full bg-slate-200/70 text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 flex-1 overflow-y-auto">
              {filterPanelContent}
            </div>
            <div className="p-4 border-t border-slate-100 flex items-center gap-2 bg-white">
              <button
                onClick={() => { setOperatorFilter('all'); setModelFilter('all'); setTimeFilter('all'); }}
                className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 cursor-pointer"
              >
                Reset
              </button>
              <button
                onClick={() => setMobileFiltersOpen(false)}
                className={`flex-1 py-2.5 rounded-xl text-white text-xs font-black cursor-pointer ${accentBg}`}
              >
                Show {filteredItems.length} Results
              </button>
            </div>
          </div>
        </div>
      )}

      {/* RESPONSIVE SEAT / BERTH SELECTION MODAL */}
      {activeVehicle && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center sm:p-4">
          <div className="bg-white rounded-t-3xl sm:rounded-3xl max-w-4xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
            
            {/* Sticky Modal Header */}
            <div className="flex items-start justify-between p-4 sm:p-6 border-b border-slate-100 bg-slate-50/70 shrink-0">
              <div className="pr-3">
                <span className={`text-[10px] sm:text-xs font-bold uppercase tracking-wider block ${accentText}`}>
                  {isPrivateTravels ? '2+1 AC Sleeper Berth Map • Private Travels' : '2+2 Pushback Chair Map • MSRTC / ST Bus'}
                </span>
                <h3 className="text-base sm:text-xl font-black text-slate-900 leading-tight">
                  {activeVehicle.operator} — {activeVehicle.serviceTier}
                </h3>
                <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">
                  {activeVehicle.origin} ({activeVehicle.departureTime}) → {activeVehicle.destination} ({activeVehicle.arrivalTime})
                </p>
              </div>
              <button
                onClick={() => setActiveVehicle(null)}
                className="w-8 h-8 rounded-full bg-slate-200/70 hover:bg-slate-200 text-slate-600 flex items-center justify-center shrink-0 cursor-pointer transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Seat Map */}
            <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-5">
              {/* Legend */}
              <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-[11px] sm:text-xs font-medium bg-slate-50 p-2.5 sm:p-3 rounded-2xl">
                <div className="flex items-center gap-1.5">
                  <span className="w-3.5 h-3.5 rounded border-2 border-slate-300 bg-white" />
                  <span className="text-slate-600">Available</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className={`w-3.5 h-3.5 rounded ${accentBg}`} />
                  <span className="text-slate-600">Selected</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-3.5 h-3.5 rounded bg-pink-100 border border-pink-300" />
                  <span className="text-slate-600">Ladies</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-3.5 h-3.5 rounded bg-slate-300" />
                  <span className="text-slate-400">Booked</span>
                </div>
              </div>

              {/* Conditional Seat Map: 2+2 Chair Seater for ST Bus vs Lower/Upper 2+1 Sleeper for Private Travels */}
              {!isPrivateTravels && activeVehicle.seaterLayout ? (
                <div className="max-w-md mx-auto p-4 sm:p-5 rounded-2xl border border-rose-200 bg-rose-50/30">
                  <div className="flex items-center justify-between font-bold text-xs text-slate-700 mb-3 pb-2 border-b border-rose-200/70">
                    <span>ST BUS 2+2 SEATER DECK</span>
                    <span className="text-[10px] text-slate-500">Front Cabin • Driver 🛞</span>
                  </div>
                  <div className="grid grid-cols-5 gap-2 items-center">
                    {activeVehicle.seaterLayout.map((seat, idx) => {
                      const isSelected = selectedSeats.some(s => s.no === seat.no);
                      const isBooked = seat.status === 'booked';
                      const isLadies = seat.status === 'ladies';

                      let seatClass = 'bg-white border-2 border-slate-200 text-slate-800 hover:border-rose-500';
                      if (isBooked) seatClass = 'bg-slate-200 border-slate-200 text-slate-400 cursor-not-allowed';
                      else if (isSelected) seatClass = 'bg-rose-600 border-rose-600 text-white shadow-md scale-[1.04]';
                      else if (isLadies) seatClass = 'bg-pink-50 border-pink-300 text-pink-700';

                      return (
                        <React.Fragment key={seat.no}>
                          {/* Insert Aisle walkway column after every 2nd seat in a row of 4 */}
                          {idx % 4 === 2 && (
                            <div className="text-center text-[9px] font-bold text-slate-300 select-none">
                              AISLE
                            </div>
                          )}
                          <button
                            disabled={isBooked}
                            onClick={() => toggleSeat(seat.no, seat.status, seat.price)}
                            className={`h-12 sm:h-14 rounded-xl flex flex-col items-center justify-center p-1 text-xs font-black transition cursor-pointer ${seatClass}`}
                          >
                            <span className="text-[11px]">{seat.no}</span>
                            <span className="text-[9px] font-medium">₹{seat.price}</span>
                          </button>
                        </React.Fragment>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                  {/* Lower Deck Sleeper */}
                  <div className="p-3.5 sm:p-4 rounded-2xl border border-indigo-200 bg-indigo-50/20">
                    <div className="flex items-center justify-between font-bold text-xs text-slate-700 mb-3 pb-2 border-b border-indigo-200/70">
                      <span>LOWER SLEEPER DECK</span>
                      <span className="text-[10px] text-slate-400">Driver Cockpit 🛞</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                      {activeVehicle.layout.lowerDeck.map((seat) => {
                        const isSelected = selectedSeats.some(s => s.no === seat.no);
                        const isBooked = seat.status === 'booked';
                        const isLadies = seat.status === 'ladies';

                        let seatClass = 'bg-white border-2 border-slate-200 text-slate-800 hover:border-indigo-600';
                        if (isBooked) seatClass = 'bg-slate-200 border-slate-200 text-slate-400 cursor-not-allowed';
                        else if (isSelected) seatClass = 'bg-indigo-600 border-indigo-600 text-white shadow-md scale-[1.03]';
                        else if (isLadies) seatClass = 'bg-pink-50 border-pink-300 text-pink-700';

                        return (
                          <button
                            key={seat.no}
                            disabled={isBooked}
                            onClick={() => toggleSeat(seat.no, seat.status, seat.price)}
                            className={`h-16 sm:h-18 rounded-xl flex flex-col items-center justify-center p-1 text-xs font-black transition cursor-pointer ${seatClass}`}
                          >
                            <span className="text-xs">{seat.no}</span>
                            <span className="text-[10px] font-medium mt-0.5">₹{seat.price}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Upper Deck Sleeper */}
                  <div className="p-3.5 sm:p-4 rounded-2xl border border-indigo-200 bg-indigo-50/20">
                    <div className="flex items-center justify-between font-bold text-xs text-slate-700 mb-3 pb-2 border-b border-indigo-200/70">
                      <span>UPPER SLEEPER DECK</span>
                      <span className="text-[10px] text-slate-400">Panoramic Berth</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                      {activeVehicle.layout.upperDeck.map((seat) => {
                        const isSelected = selectedSeats.some(s => s.no === seat.no);
                        const isBooked = seat.status === 'booked';
                        const isLadies = seat.status === 'ladies';

                        let seatClass = 'bg-white border-2 border-slate-200 text-slate-800 hover:border-indigo-600';
                        if (isBooked) seatClass = 'bg-slate-200 border-slate-200 text-slate-400 cursor-not-allowed';
                        else if (isSelected) seatClass = 'bg-indigo-600 border-indigo-600 text-white shadow-md scale-[1.03]';
                        else if (isLadies) seatClass = 'bg-pink-50 border-pink-300 text-pink-700';

                        return (
                          <button
                            key={seat.no}
                            disabled={isBooked}
                            onClick={() => toggleSeat(seat.no, seat.status, seat.price)}
                            className={`h-16 sm:h-18 rounded-xl flex flex-col items-center justify-center p-1 text-xs font-black transition cursor-pointer ${seatClass}`}
                          >
                            <span className="text-xs">{seat.no}</span>
                            <span className="text-[10px] font-medium mt-0.5">₹{seat.price}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* Boarding & Drop Point Selectors */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
                    {isPrivateTravels ? 'Private Travels Pickup Point' : 'CBS ST Stand Boarding Point'}
                  </label>
                  <select
                    value={selectedBoardingPoint}
                    onChange={(e) => setSelectedBoardingPoint(e.target.value)}
                    className="w-full bg-transparent font-bold text-slate-800 text-xs focus:outline-hidden cursor-pointer"
                  >
                    {boardingPoints.map((bp) => (
                      <option key={bp.id} value={bp.name}>
                        {bp.name} ({bp.timeOffset})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
                    Destination Drop Point
                  </label>
                  <select
                    value={selectedDropPoint}
                    onChange={(e) => setSelectedDropPoint(e.target.value)}
                    className="w-full bg-transparent font-bold text-slate-800 text-xs focus:outline-hidden cursor-pointer"
                  >
                    {activeVehicle.dropPoints.map((dp, idx) => (
                      <option key={idx} value={dp}>
                        {dp}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Sticky Bottom Checkout Footer */}
            <div className={`p-4 sm:p-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0 pb-safe ${
              isPrivateTravels ? 'bg-indigo-50/70' : 'bg-rose-50/70'
            }`}>
              <div>
                <span className="text-[11px] text-slate-600 font-semibold block">
                  {isPrivateTravels ? 'Selected Berths' : 'Selected Seats'}: {selectedSeats.length > 0 ? selectedSeats.map(s => s.no).join(', ') : 'Tap to select'}
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="text-xl font-black text-slate-900">
                    ₹{totalSeatPrice.toLocaleString('en-IN')}
                  </span>
                  <span className="text-[10px] text-emerald-600 font-bold">
                    ✓ Instant Digital Boarding Pass
                  </span>
                </div>
              </div>

              <button
                onClick={handleProceedBooking}
                disabled={selectedSeats.length === 0}
                className={`w-full sm:w-auto px-6 py-3 rounded-xl font-black text-xs sm:text-sm uppercase tracking-wider shadow-lg transition cursor-pointer ${
                  selectedSeats.length > 0
                    ? 'bg-[#ef6614] hover:bg-[#d9550b] text-white shadow-orange-500/30'
                    : 'bg-slate-300 text-slate-500 cursor-not-allowed'
                }`}
              >
                Continue ({selectedSeats.length} {isPrivateTravels ? (selectedSeats.length === 1 ? 'Berth' : 'Berths') : (selectedSeats.length === 1 ? 'Seat' : 'Seats')})
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
