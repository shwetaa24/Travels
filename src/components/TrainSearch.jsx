import React, { useState } from 'react';
import { 
  Train, ArrowRightLeft, Calendar, ShieldCheck, 
  Clock, CheckCircle2, AlertCircle, Utensils, 
  Sparkles, CreditCard, Filter
} from 'lucide-react';
import { TRAINS, CITIES } from '../data/mockData';

export default function TrainSearch({ onSelectTrain, hideTopSearch = false }) {
  const [origin, setOrigin] = useState('NDLS');
  const [destination, setDestination] = useState('BSB');
  const [journeyDate, setJourneyDate] = useState('2026-12-08');
  const [quota, setQuota] = useState('GN');
  const [selectedClass, setSelectedClass] = useState('ALL');
  const [selectedTrainClasses, setSelectedTrainClasses] = useState({});

  const handleSwap = () => {
    const temp = origin;
    setOrigin(destination);
    setDestination(temp);
  };

  const handleSelectClass = (trainId, classCode) => {
    setSelectedTrainClasses(prev => ({
      ...prev,
      [trainId]: classCode
    }));
  };

  const quotas = [
    { id: 'GN', label: 'General' },
    { id: 'TQ', label: 'Tatkal' },
    { id: 'LD', label: 'Ladies' },
    { id: 'SS', label: 'Senior Citizen' },
    { id: 'PT', label: 'Premium Tatkal' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 pb-16">
      {/* Search Input Box Card */}
      {!hideTopSearch && (
        <div className="bg-white rounded-3xl shadow-xl border border-slate-200/80 p-5 sm:p-7 mb-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <span className="bg-orange-500 text-white font-extrabold text-[11px] px-2 py-0.5 rounded uppercase tracking-wider flex items-center gap-1">
              <Train className="w-3.5 h-3.5" /> IRCTC Partner
            </span>
            <span className="text-xs font-semibold text-slate-700">
              Direct PNR Confirmation & Zero Payment Gateway Charges via UPI
            </span>
          </div>

          {/* Quota Selector */}
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-xs">
            {quotas.map(q => (
              <button
                key={q.id}
                onClick={() => setQuota(q.id)}
                className={`px-3 py-1.5 rounded-lg font-bold transition ${
                  quota === q.id
                    ? 'bg-orange-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {q.label}
              </button>
            ))}
          </div>
        </div>

        {/* Input Fields Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
          {/* From Station */}
          <div className="md:col-span-4 bg-slate-50 hover:bg-slate-100/80 p-3.5 rounded-2xl border border-slate-200 transition">
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
              From Station
            </label>
            <select
              value={origin}
              onChange={(e) => setOrigin(e.target.value)}
              className="w-full bg-transparent font-bold text-slate-800 text-base focus:outline-hidden cursor-pointer"
            >
              <option value="NDLS">New Delhi (NDLS)</option>
              <option value="MMCT">Mumbai Central (MMCT)</option>
              <option value="HWH">Howrah Junction (HWH)</option>
              <option value="MAS">Chennai Central (MAS)</option>
              <option value="SBC">KSR Bengaluru (SBC)</option>
              <option value="BSB">Varanasi Junction (BSB)</option>
              <option value="LKO">Lucknow Charbagh (LKO)</option>
            </select>
            <p className="text-xs text-slate-400 mt-0.5">Northern Railway Junction</p>
          </div>

          {/* Swap */}
          <div className="flex justify-center md:col-span-1">
            <button
              onClick={handleSwap}
              className="p-2.5 rounded-full bg-white hover:bg-orange-50 border border-slate-200 text-orange-600 shadow-xs hover:rotate-180 transition-all duration-300"
              title="Swap Stations"
            >
              <ArrowRightLeft className="w-4 h-4" />
            </button>
          </div>

          {/* To Station */}
          <div className="md:col-span-4 bg-slate-50 hover:bg-slate-100/80 p-3.5 rounded-2xl border border-slate-200 transition">
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
              To Station
            </label>
            <select
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="w-full bg-transparent font-bold text-slate-800 text-base focus:outline-hidden cursor-pointer"
            >
              <option value="BSB">Varanasi Junction (BSB)</option>
              <option value="NDLS">New Delhi (NDLS)</option>
              <option value="MMCT">Mumbai Central (MMCT)</option>
              <option value="HWH">Howrah Junction (HWH)</option>
              <option value="MAS">Chennai Central (MAS)</option>
              <option value="SBC">KSR Bengaluru (SBC)</option>
              <option value="LKO">Lucknow Charbagh (LKO)</option>
            </select>
            <p className="text-xs text-slate-400 mt-0.5">Destination Station</p>
          </div>

          {/* Date */}
          <div className="md:col-span-3 bg-slate-50 hover:bg-slate-100/80 p-3.5 rounded-2xl border border-slate-200 transition">
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
              Date of Journey
            </label>
            <input
              type="date"
              value={journeyDate}
              onChange={(e) => setJourneyDate(e.target.value)}
              className="w-full bg-transparent font-bold text-slate-800 text-sm focus:outline-hidden"
            />
            <p className="text-xs text-emerald-600 font-semibold mt-0.5">Free Cancellation with Raju Tours & Travels Guarantee</p>
          </div>
        </div>
      </div>
      )}

      {/* Train Results */}
      <div className="space-y-4">
        <div className="flex items-center justify-between bg-white p-3.5 rounded-2xl border border-slate-200/80">
          <span className="font-bold text-slate-900 text-sm">
            {TRAINS.length} Trains available between stations
          </span>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> High Confirmation Probability
          </div>
        </div>

        {TRAINS.map((train) => {
          const activeClassCode = selectedTrainClasses[train.id] || train.classes[0].code;
          const currentClassObj = train.classes.find(c => c.code === activeClassCode) || train.classes[0];
          const emiVal = Math.round(currentClassObj.price / 3);

          return (
            <div
              key={train.id}
              className="bg-white rounded-3xl border border-slate-200/80 shadow-xs hover:shadow-md transition p-5 sm:p-6"
            >
              {/* Header: Name, Number, Runs On */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100 mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center font-black text-sm">
                    {train.trainNumber.slice(0, 2)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-extrabold text-slate-900 text-base">{train.name}</h3>
                      <span className="text-xs font-semibold text-slate-500">#{train.trainNumber}</span>
                      {train.name.includes('Vande Bharat') && (
                        <span className="bg-gradient-to-r from-amber-500 to-orange-500 text-white text-[10px] font-black px-2 py-0.5 rounded-full uppercase">
                          Semi High-Speed
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-3 text-xs text-slate-500 mt-0.5">
                      <span>Runs On: {train.runsOn.join(', ')}</span>
                      <span>•</span>
                      <span className="text-emerald-600 font-semibold">{train.punctuality} Punctual</span>
                      {train.pantry && (
                        <>
                          <span>•</span>
                          <span className="flex items-center gap-1 text-slate-600">
                            <Utensils className="w-3 h-3 text-orange-500" /> Pantry Available
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs bg-slate-100 text-slate-600 px-2.5 py-1 rounded-lg font-medium">
                    {train.type}
                  </span>
                </div>
              </div>

              {/* Timing & Route */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center mb-5">
                <div className="md:col-span-5 flex items-center justify-between bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <div>
                    <div className="text-xl font-black text-slate-900">{train.departureTime}</div>
                    <div className="text-xs font-bold text-slate-700">{train.originStation} ({train.originCode})</div>
                    <div className="text-[10px] text-slate-400">Departure Station</div>
                  </div>

                  <div className="flex flex-col items-center">
                    <span className="text-xs text-slate-500 font-medium">{train.duration}</span>
                    <div className="w-16 h-0.5 bg-orange-400 relative my-1">
                      <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-orange-600" />
                    </div>
                    <span className="text-[10px] text-emerald-600 font-bold">Fastest Route</span>
                  </div>

                  <div className="text-right">
                    <div className="text-xl font-black text-slate-900">{train.arrivalTime}</div>
                    <div className="text-xs font-bold text-slate-700">{train.destinationStation} ({train.destinationCode})</div>
                    <div className="text-[10px] text-slate-400">Arrival Station</div>
                  </div>
                </div>

                {/* Class Availability Cards */}
                <div className="md:col-span-7 flex flex-wrap gap-2.5">
                  {train.classes.map((cls) => {
                    const isSelected = activeClassCode === cls.code;
                    return (
                      <button
                        key={cls.code}
                        onClick={() => handleSelectClass(train.id, cls.code)}
                        className={`flex-1 min-w-[120px] p-3 rounded-2xl border text-left transition-all ${
                          isSelected
                            ? 'border-orange-500 bg-orange-50/50 shadow-xs ring-2 ring-orange-200'
                            : 'border-slate-200 bg-white hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-extrabold text-xs text-slate-900">{cls.name} ({cls.code})</span>
                          <span className="font-black text-xs text-slate-900">₹{cls.price}</span>
                        </div>
                        <div className={`text-[11px] font-bold ${
                          cls.confirmed ? 'text-emerald-600' : 'text-amber-600'
                        }`}>
                          {cls.status}
                        </div>
                        <div className="text-[10px] text-slate-400 mt-1">
                          {cls.confirmed ? 'Instant Confirmation' : 'High RAC clear probability'}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Bottom booking & EMI action bar */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-100 bg-slate-50/50 -mx-5 -mb-5 p-4 rounded-b-3xl">
                <div className="flex items-center gap-3">
                  <div className="text-xs">
                    <span className="text-slate-500">Selected: </span>
                    <strong className="text-slate-900">{currentClassObj.name} ({currentClassObj.code})</strong>
                    <span className="text-slate-400 ml-2">Total: </span>
                    <strong className="text-base text-slate-900 font-black">₹{currentClassObj.price}</strong>
                  </div>
                  <div className="hidden sm:flex items-center gap-1 text-[11px] text-emerald-700 bg-emerald-100/70 px-2.5 py-0.5 rounded-full font-semibold">
                    <CreditCard className="w-3 h-3" />
                    <span>Or pay ₹{emiVal}/mo on EMI</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => onSelectTrain({
                      type: 'train',
                      title: `${train.name} (${train.trainNumber}) - Class: ${currentClassObj.code}`,
                      price: currentClassObj.price,
                      details: `${train.originStation} (${train.departureTime}) → ${train.destinationStation} (${train.arrivalTime}) • ${train.duration} • Quota: ${quota}`,
                      extra: { train, selectedClass: currentClassObj, journeyDate, quota }
                    })}
                    className="px-6 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs shadow-md shadow-orange-500/20 transition transform hover:-translate-y-0.5"
                  >
                    Book Ticket Now
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
