import React, { useState } from 'react';
import { 
  Plane, ArrowRightLeft, Calendar, Users, Filter, 
  Clock, ShieldAlert, Sparkles, Check, ChevronDown, 
  CreditCard, Luggage, Utensils
} from 'lucide-react';
import { FLIGHTS, CITIES } from '../data/mockData';

export default function FlightSearch({ onSelectFlight, hideTopSearch = false }) {
  const [tripType, setTripType] = useState('oneway');
  const [origin, setOrigin] = useState('DEL');
  const [destination, setDestination] = useState('BOM');
  const [departDate, setDepartDate] = useState('2026-12-05');
  const [passengers, setPassengers] = useState(1);
  const [travelClass, setTravelClass] = useState('Economy');
  const [specialFare, setSpecialFare] = useState('regular');
  
  // Filters
  const [selectedAirline, setSelectedAirline] = useState('all');
  const [stopsFilter, setStopsFilter] = useState('all');
  const [sortBy, setSortBy] = useState('price-low');

  const handleSwap = () => {
    const temp = origin;
    setOrigin(destination);
    setDestination(temp);
  };

  // Filter & sort flights
  let filteredFlights = FLIGHTS.filter(flight => {
    if (selectedAirline !== 'all' && flight.airline !== selectedAirline) return false;
    if (stopsFilter === 'nonstop' && flight.stops !== 'Non-stop') return false;
    return true;
  });

  if (sortBy === 'price-low') {
    filteredFlights.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-high') {
    filteredFlights.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'duration') {
    filteredFlights.sort((a, b) => a.duration.localeCompare(b.duration));
  }

  const airlinesList = Array.from(new Set(FLIGHTS.map(f => f.airline)));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 pb-16">
      {/* Search Input Box Card */}
      {!hideTopSearch && (
        <div className="bg-white rounded-3xl shadow-xl border border-slate-200/80 p-5 sm:p-7 mb-8">
        {/* Top Controls: Trip Type */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-xl">
            {['oneway', 'roundtrip', 'multicity'].map((type) => (
              <button
                key={type}
                onClick={() => setTripType(type)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold capitalize transition ${
                  tripType === type
                    ? 'bg-brand-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {type === 'oneway' ? 'One Way' : type === 'roundtrip' ? 'Round Trip' : 'Multi-City'}
              </button>
            ))}
          </div>

          {/* Special Fares */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-slate-500 font-semibold">Special Fare:</span>
            {[
              { id: 'regular', label: 'Regular' },
              { id: 'student', label: 'Student (Extra Baggage)' },
              { id: 'senior', label: 'Senior Citizen' },
              { id: 'armed', label: 'Armed Forces' },
            ].map(fare => (
              <button
                key={fare.id}
                onClick={() => setSpecialFare(fare.id)}
                className={`px-2.5 py-1 rounded-lg border text-xs font-medium transition ${
                  specialFare === fare.id
                    ? 'border-brand-500 bg-brand-50 text-brand-700 font-semibold'
                    : 'border-slate-200 text-slate-600 hover:border-slate-300'
                }`}
              >
                {fare.label}
              </button>
            ))}
          </div>
        </div>

        {/* Input Fields Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
          {/* From */}
          <div className="md:col-span-3 bg-slate-50 hover:bg-slate-100/80 p-3.5 rounded-2xl border border-slate-200 transition">
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
              From City / Airport
            </label>
            <select
              value={origin}
              onChange={(e) => setOrigin(e.target.value)}
              className="w-full bg-transparent font-bold text-slate-800 text-base focus:outline-hidden cursor-pointer"
            >
              {CITIES.map(c => (
                <option key={c.code} value={c.code}>
                  {c.name} ({c.code}) - {c.country}
                </option>
              ))}
            </select>
            <p className="text-xs text-slate-400 truncate mt-0.5">
              {CITIES.find(c => c.code === origin)?.airport || origin}
            </p>
          </div>

          {/* Swap Button */}
          <div className="flex justify-center md:col-span-1">
            <button
              onClick={handleSwap}
              className="p-2.5 rounded-full bg-white hover:bg-brand-50 border border-slate-200 text-brand-600 shadow-xs hover:rotate-180 transition-all duration-300"
              title="Swap Departure and Destination"
            >
              <ArrowRightLeft className="w-4 h-4" />
            </button>
          </div>

          {/* To */}
          <div className="md:col-span-3 bg-slate-50 hover:bg-slate-100/80 p-3.5 rounded-2xl border border-slate-200 transition">
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
              To Destination
            </label>
            <select
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="w-full bg-transparent font-bold text-slate-800 text-base focus:outline-hidden cursor-pointer"
            >
              {CITIES.map(c => (
                <option key={c.code} value={c.code}>
                  {c.name} ({c.code}) - {c.country}
                </option>
              ))}
            </select>
            <p className="text-xs text-slate-400 truncate mt-0.5">
              {CITIES.find(c => c.code === destination)?.airport || destination}
            </p>
          </div>

          {/* Departure Date */}
          <div className="md:col-span-2 bg-slate-50 hover:bg-slate-100/80 p-3.5 rounded-2xl border border-slate-200 transition">
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
              Departure
            </label>
            <input
              type="date"
              value={departDate}
              onChange={(e) => setDepartDate(e.target.value)}
              className="w-full bg-transparent font-bold text-slate-800 text-sm focus:outline-hidden"
            />
            <p className="text-xs text-slate-400 mt-0.5">Instant confirmation</p>
          </div>

          {/* Travelers & Class */}
          <div className="md:col-span-3 bg-slate-50 hover:bg-slate-100/80 p-3.5 rounded-2xl border border-slate-200 transition">
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
              Travellers & Class
            </label>
            <div className="flex items-center gap-2">
              <select
                value={passengers}
                onChange={(e) => setPassengers(Number(e.target.value))}
                className="bg-transparent font-bold text-slate-800 text-sm focus:outline-hidden"
              >
                {[1, 2, 3, 4, 5, 6, 8].map(n => (
                  <option key={n} value={n}>{n} {n === 1 ? 'Adult' : 'Adults'}</option>
                ))}
              </select>
              <span className="text-slate-300">|</span>
              <select
                value={travelClass}
                onChange={(e) => setTravelClass(e.target.value)}
                className="bg-transparent font-bold text-slate-800 text-sm focus:outline-hidden"
              >
                <option value="Economy">Economy</option>
                <option value="Premium Economy">Prem. Economy</option>
                <option value="Business">Business</option>
                <option value="First">First Class</option>
              </select>
            </div>
            <p className="text-xs text-emerald-600 font-medium mt-0.5">✓ 0% Cancellation Fee available</p>
          </div>
        </div>
      </div>
      )}

      {/* Main Content: Filters + Results */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Filters Sidebar */}
        <div className="lg:col-span-1 space-y-5">
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
              <h3 className="font-bold text-slate-900 flex items-center gap-2 text-sm">
                <Filter className="w-4 h-4 text-brand-600" />
                Flight Filters
              </h3>
              <button 
                onClick={() => { setSelectedAirline('all'); setStopsFilter('all'); setSortBy('price-low'); }}
                className="text-xs text-brand-600 hover:underline font-semibold"
              >
                Reset
              </button>
            </div>

            {/* Stops Filter */}
            <div className="mb-5">
              <label className="text-xs font-bold text-slate-700 block mb-2 uppercase tracking-wider">
                Stops
              </label>
              <div className="space-y-2">
                {[
                  { id: 'all', label: 'All Flights' },
                  { id: 'nonstop', label: 'Non-stop Only' },
                ].map(opt => (
                  <label key={opt.id} className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                    <input
                      type="radio"
                      name="stops"
                      checked={stopsFilter === opt.id}
                      onChange={() => setStopsFilter(opt.id)}
                      className="text-brand-600 focus:ring-brand-500 rounded"
                    />
                    <span>{opt.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Airlines Filter */}
            <div className="mb-5">
              <label className="text-xs font-bold text-slate-700 block mb-2 uppercase tracking-wider">
                Airlines
              </label>
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                  <input
                    type="radio"
                    name="airline"
                    checked={selectedAirline === 'all'}
                    onChange={() => setSelectedAirline('all')}
                    className="text-brand-600 focus:ring-brand-500"
                  />
                  <span>All Airlines</span>
                </label>
                {airlinesList.map(airline => (
                  <label key={airline} className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                    <input
                      type="radio"
                      name="airline"
                      checked={selectedAirline === airline}
                      onChange={() => setSelectedAirline(airline)}
                      className="text-brand-600 focus:ring-brand-500"
                    />
                    <span>{airline}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* EMI Promo Banner inside sidebar */}
            <div className="bg-gradient-to-br from-indigo-50 to-brand-50 p-4 rounded-xl border border-brand-100">
              <div className="flex items-center gap-2 text-brand-700 font-bold text-xs mb-1">
                <CreditCard className="w-4 h-4" />
                <span>Travel Now, Pay Later</span>
              </div>
              <p className="text-[11px] text-slate-600 leading-relaxed">
                Enjoy 0% No Cost EMI on HDFC, ICICI, Axis & Bajaj Finserv. Split in 3, 6 or 12 months!
              </p>
            </div>
          </div>
        </div>

        {/* Results List */}
        <div className="lg:col-span-3 space-y-4">
          {/* Results Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-3.5 rounded-2xl border border-slate-200/80">
            <div>
              <span className="font-bold text-slate-900 text-sm">
                {filteredFlights.length} Flights Available
              </span>
              <span className="text-xs text-slate-500 ml-2">
                from {origin} to {destination}
              </span>
            </div>

            <div className="flex items-center gap-2 text-xs">
              <span className="text-slate-500 font-medium">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-slate-100 text-slate-800 font-semibold py-1 px-2.5 rounded-lg border border-slate-200 focus:outline-hidden"
              >
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="duration">Fastest Duration</option>
              </select>
            </div>
          </div>

          {/* Flight Cards */}
          {filteredFlights.map((flight) => {
            const emiPerMonth = Math.round(flight.price / 6);
            return (
              <div
                key={flight.id}
                className="bg-white rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-5"
              >
                {/* Airline & Aircraft */}
                <div className="flex items-center gap-3.5 min-w-[170px]">
                  <div className="w-12 h-12 rounded-xl bg-slate-100 overflow-hidden flex items-center justify-center p-1 border border-slate-200">
                    <img src={flight.logo} alt={flight.airline} className="w-full h-full object-cover rounded-lg" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-slate-900 text-sm">{flight.airline}</h4>
                    <p className="text-xs text-slate-500">{flight.airlineCode} • {flight.aircraft}</p>
                    <div className="flex gap-1 mt-1">
                      {flight.tags.map((tag, idx) => (
                        <span key={idx} className="bg-emerald-50 text-emerald-700 text-[10px] font-semibold px-1.5 py-0.5 rounded border border-emerald-200">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Timing & Route */}
                <div className="flex items-center gap-4 sm:gap-6 flex-1 justify-center">
                  <div className="text-right">
                    <div className="text-lg sm:text-xl font-black text-slate-900">{flight.departureTime}</div>
                    <div className="text-xs font-semibold text-slate-600">{flight.origin}</div>
                    <div className="text-[10px] text-slate-400">{flight.originCity}</div>
                  </div>

                  <div className="flex flex-col items-center min-w-[90px]">
                    <span className="text-[11px] text-slate-500 font-medium">{flight.duration}</span>
                    <div className="w-20 sm:w-28 h-0.5 bg-slate-300 relative my-1">
                      <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-brand-600" />
                    </div>
                    <span className="text-[10px] text-slate-400 font-semibold">{flight.stops}</span>
                  </div>

                  <div className="text-left">
                    <div className="text-lg sm:text-xl font-black text-slate-900">{flight.arrivalTime}</div>
                    <div className="text-xs font-semibold text-slate-600">{flight.destination}</div>
                    <div className="text-[10px] text-slate-400">{flight.destinationCity}</div>
                  </div>
                </div>

                {/* Amenities pills */}
                <div className="hidden xl:flex flex-col gap-1 text-[11px] text-slate-500 min-w-[140px]">
                  <div className="flex items-center gap-1.5">
                    <Luggage className="w-3.5 h-3.5 text-slate-400" />
                    <span>{flight.baggage}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Utensils className="w-3.5 h-3.5 text-slate-400" />
                    <span>{flight.meal}</span>
                  </div>
                </div>

                {/* Price & Booking action */}
                <div className="w-full md:w-auto flex md:flex-col items-center md:items-end justify-between border-t md:border-t-0 pt-3 md:pt-0 border-slate-100 min-w-[140px]">
                  <div>
                    <div className="text-xl sm:text-2xl font-black text-slate-900">
                      ₹{flight.price.toLocaleString('en-IN')}
                    </div>
                    <div className="text-[11px] text-emerald-600 font-semibold flex items-center justify-end gap-1">
                      <CreditCard className="w-3 h-3" />
                      <span>EMI from ₹{emiPerMonth.toLocaleString('en-IN')}/mo</span>
                    </div>
                  </div>

                  <button
                    onClick={() => onSelectFlight({
                      type: 'flight',
                      title: `${flight.airline} (${flight.airlineCode}): ${flight.origin} → ${flight.destination}`,
                      price: flight.price * passengers,
                      details: `${flight.departureTime} - ${flight.arrivalTime} • ${flight.duration} (${flight.stops}) • Class: ${travelClass}`,
                      extra: { flight, passengers, travelClass, departDate }
                    })}
                    className="mt-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-700 hover:to-indigo-700 text-white font-bold text-xs shadow-md shadow-brand-500/20 transition transform hover:-translate-y-0.5 active:translate-y-0"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
