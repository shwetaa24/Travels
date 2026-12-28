import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, HeartPulse, Luggage, PlaneTakeoff, 
  Clock, CheckCircle2, AlertCircle, FileText, 
  HelpCircle, Sparkles, CreditCard
} from 'lucide-react';
import { INSURANCE_PLANS } from '../data/mockData';

export default function InsurancePlans({ onSelectInsurance, externalTripType = 'Domestic' }) {
  const [tripType, setTripType] = useState(externalTripType);

  useEffect(() => {
    if (externalTripType) setTripType(externalTripType);
  }, [externalTripType]);
  const [days, setDays] = useState(5);
  const [travelersCount, setTravelersCount] = useState(1);
  const [travelerAge, setTravelerAge] = useState(30);

  const filteredPlans = INSURANCE_PLANS.filter(plan => {
    if (tripType === 'Domestic') return plan.type === 'Domestic';
    if (tripType === 'Student') return plan.type === 'Student';
    return plan.type === 'International';
  });

  return (
    <div className="py-4 sm:py-6">
      {/* Search & Calculator Card */}
      <div className="bg-white rounded-2xl sm:rounded-3xl shadow-md border border-slate-200/80 p-4 sm:p-6 mb-6 sm:mb-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-5 pb-4 border-b border-slate-100">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold mb-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Raju Tours & Travels Authorized Insurance Desk
            </div>
            <h2 className="text-lg sm:text-2xl font-black text-slate-900 leading-snug">
              Travel Insurance with Instant Cashless Policy
            </h2>
          </div>

          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-2xl text-xs font-bold overflow-x-auto no-scrollbar w-fit max-w-full">
            {['Domestic', 'International', 'Student'].map(t => (
              <button
                key={t}
                onClick={() => setTripType(t)}
                className={`px-3.5 sm:px-4 py-2 rounded-xl whitespace-nowrap transition cursor-pointer ${
                  tripType === t
                    ? 'bg-[#0066cc] text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {t} Travel
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Calculator Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
              Trip Duration (Days)
            </label>
            <input
              type="number"
              min={1}
              max={180}
              value={days}
              onChange={(e) => setDays(Math.max(1, Number(e.target.value)))}
              className="w-full bg-transparent font-black text-slate-800 text-lg focus:outline-hidden"
            />
            <p className="text-xs text-slate-400 mt-1">Covers from departure till return landing</p>
          </div>

          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
              Number of Travelers
            </label>
            <select
              value={travelersCount}
              onChange={(e) => setTravelersCount(Number(e.target.value))}
              className="w-full bg-transparent font-black text-slate-800 text-base focus:outline-hidden cursor-pointer"
            >
              {[1, 2, 3, 4, 5, 6].map(n => (
                <option key={n} value={n}>{n} {n === 1 ? 'Traveler' : 'Travelers (Family Plan)'}</option>
              ))}
            </select>
            <p className="text-xs text-slate-400 mt-1">Family discount included automatically</p>
          </div>

          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
              Oldest Traveler Age
            </label>
            <input
              type="number"
              min={1}
              max={85}
              value={travelerAge}
              onChange={(e) => setTravelerAge(Math.max(1, Number(e.target.value)))}
              className="w-full bg-transparent font-black text-slate-800 text-lg focus:outline-hidden"
            />
            <p className="text-xs text-slate-400 mt-1">
              {travelerAge > 60 ? 'Senior Citizen special pre-existing coverage applied' : 'Standard premium tier'}
            </p>
          </div>
        </div>
      </div>

      {/* Insurance Plan Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredPlans.map((plan) => {
          const calculatedPremium = Math.round(
            (plan.basePrice + (days * plan.pricePerDay * (travelerAge > 60 ? 1.4 : 1))) * travelersCount
          );

          return (
            <div
              key={plan.id}
              className="bg-white rounded-3xl border border-slate-200/80 shadow-xs hover:shadow-xl transition-all p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-brand-50 text-brand-700 border border-brand-200">
                      {plan.type} Coverage
                    </span>
                    <h3 className="text-xl font-black text-slate-900 mt-1">{plan.name}</h3>
                  </div>

                  <span className="bg-emerald-100 text-emerald-800 text-xs font-black px-3 py-1 rounded-full">
                    {plan.badge}
                  </span>
                </div>

                {/* Key Coverage Grid */}
                <div className="grid grid-cols-2 gap-3 bg-slate-50 p-4 rounded-2xl mb-5">
                  <div>
                    <span className="text-[11px] font-bold text-slate-400 uppercase block">Medical Expenses</span>
                    <span className="text-sm font-extrabold text-slate-900 block mt-0.5">{plan.medicalCover}</span>
                  </div>
                  <div>
                    <span className="text-[11px] font-bold text-slate-400 uppercase block">Total Sum Insured</span>
                    <span className="text-sm font-extrabold text-brand-600 block mt-0.5">{plan.sumInsured}</span>
                  </div>
                  <div>
                    <span className="text-[11px] font-bold text-slate-400 uppercase block">Baggage Loss / Delay</span>
                    <span className="text-xs font-semibold text-slate-700 block mt-0.5">{plan.baggageLoss}</span>
                  </div>
                  <div>
                    <span className="text-[11px] font-bold text-slate-400 uppercase block">Trip Cancellation</span>
                    <span className="text-xs font-semibold text-slate-700 block mt-0.5">{plan.tripCancellation}</span>
                  </div>
                </div>

                {/* Bullet Features */}
                <div className="space-y-2 mb-6">
                  {plan.keyFeatures.map((feat, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Price & Action */}
              <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <span className="text-xs text-slate-400 block">Total Premium for {days} Days ({travelersCount} pax)</span>
                  <div className="text-2xl sm:text-3xl font-black text-slate-900">
                    ₹{calculatedPremium.toLocaleString('en-IN')}
                  </div>
                  <span className="text-[11px] text-emerald-600 font-semibold block">
                    Zero Deductible • Instant Digital Certificate
                  </span>
                </div>

                <button
                  onClick={() => onSelectInsurance({
                    type: 'insurance',
                    title: `Travel Insurance - ${plan.name}`,
                    price: calculatedPremium,
                    details: `Duration: ${days} Days • ${travelersCount} Traveler(s) • Max Medical: ${plan.medicalCover} • Sum Insured: ${plan.sumInsured}`,
                    extra: { plan, days, travelersCount, travelerAge }
                  })}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-extrabold text-xs shadow-md shadow-emerald-500/20 transition transform hover:-translate-y-0.5 cursor-pointer"
                >
                  Buy Insurance Policy
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
