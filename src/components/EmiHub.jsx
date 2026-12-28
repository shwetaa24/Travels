import React, { useState } from 'react';
import { 
  CreditCard, Sparkles, CheckCircle2, ShieldCheck, 
  HelpCircle, ArrowRight, Percent, Building, PhoneCall, Award
} from 'lucide-react';
import { EMI_BANKS } from '../data/mockData';

export default function EmiHub({ onProceedWithEmi }) {
  const [tripAmount, setTripAmount] = useState(45000);
  const [selectedBankId, setSelectedBankId] = useState('HDFC');
  const [selectedTenureMonths, setSelectedTenureMonths] = useState(6);
  const [mobileNumber, setMobileNumber] = useState('');
  const [checkedEligibility, setCheckedEligibility] = useState(false);
  const [preApprovedLimit, setPreApprovedLimit] = useState(null);

  const selectedBank = EMI_BANKS.find(b => b.id === selectedBankId) || EMI_BANKS[0];
  const selectedTenure = selectedBank.tenures.find(t => t.months === selectedTenureMonths) || selectedBank.tenures[0];

  // EMI Formula
  // If rate == 0, simple division: tripAmount / months
  // If rate > 0: P * r * (1+r)^n / ((1+r)^n - 1) where r = annual rate / 12 / 100
  let monthlyEmi = 0;
  let totalInterest = 0;
  let totalPayable = tripAmount;

  if (selectedTenure.rate === 0) {
    monthlyEmi = Math.round(tripAmount / selectedTenure.months);
    totalInterest = 0;
    totalPayable = tripAmount + selectedTenure.processingFee;
  } else {
    const monthlyRate = (selectedTenure.rate / 12) / 100;
    const n = selectedTenure.months;
    monthlyEmi = Math.round(
      (tripAmount * monthlyRate * Math.pow(1 + monthlyRate, n)) / (Math.pow(1 + monthlyRate, n) - 1)
    );
    totalPayable = (monthlyEmi * n) + selectedTenure.processingFee;
    totalInterest = (monthlyEmi * n) - tripAmount;
  }

  const handleCheckEligibility = (e) => {
    e.preventDefault();
    if (!mobileNumber || mobileNumber.length < 10) return;
    setCheckedEligibility(true);
    // Simulated credit approval based on phone
    const simulatedLimits = [120000, 180000, 250000, 95000];
    const limit = simulatedLimits[Math.floor(Math.random() * simulatedLimits.length)];
    setPreApprovedLimit(limit);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 pb-16">
      {/* Hero Card */}
      <div className="bg-white rounded-3xl shadow-xl border border-slate-200/80 p-5 sm:p-7 mb-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-black mb-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" /> 0% Interest Travel Financing
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              Travel Now, Pay Later - EMI Hub
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Convert any Flight, Holiday Package, Train, or Hotel booking into easy monthly installments.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs bg-emerald-50 text-emerald-800 font-bold px-3 py-1.5 rounded-xl border border-emerald-200 flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Instant Bank Approval in 30 Seconds
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Interactive EMI Calculator */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-xs">
          <h3 className="text-lg font-black text-slate-900 mb-6 flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-brand-600" />
            Interactive Travel EMI Calculator
          </h3>

          {/* Amount Slider */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                Total Travel Amount
              </label>
              <span className="text-xl font-black text-brand-600">
                ₹{tripAmount.toLocaleString('en-IN')}
              </span>
            </div>
            <input
              type="range"
              min={5000}
              max={250000}
              step={2500}
              value={tripAmount}
              onChange={(e) => setTripAmount(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-brand-600"
            />
            <div className="flex justify-between text-[11px] text-slate-400 mt-1">
              <span>₹5,000</span>
              <span>₹1,00,000</span>
              <span>₹2,50,000</span>
            </div>
          </div>

          {/* Bank Selector */}
          <div className="mb-6">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-2.5">
              Select Your Bank or Card Provider
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {EMI_BANKS.map(bank => {
                const isSelected = selectedBankId === bank.id;
                return (
                  <button
                    key={bank.id}
                    onClick={() => {
                      setSelectedBankId(bank.id);
                      setSelectedTenureMonths(bank.tenures[0].months);
                    }}
                    className={`p-3 rounded-xl border text-left transition flex items-center gap-2.5 ${
                      isSelected
                        ? 'border-brand-600 bg-brand-50/60 font-bold text-brand-800 ring-2 ring-brand-100'
                        : 'border-slate-200 hover:border-slate-300 text-slate-700'
                    }`}
                  >
                    <span className="text-xl">{bank.logo}</span>
                    <span className="text-xs">{bank.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tenure Buttons */}
          <div className="mb-6">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-2.5">
              Choose Installment Tenure
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {selectedBank.tenures.map(tenure => {
                const isSelected = selectedTenureMonths === tenure.months;
                return (
                  <button
                    key={tenure.months}
                    onClick={() => setSelectedTenureMonths(tenure.months)}
                    className={`p-3 rounded-xl border text-center transition ${
                      isSelected
                        ? 'border-brand-600 bg-brand-600 text-white font-black shadow-md'
                        : 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold'
                    }`}
                  >
                    <div className="text-sm">{tenure.months} Months</div>
                    <div className={`text-[10px] mt-0.5 ${isSelected ? 'text-white/80' : 'text-emerald-600'}`}>
                      {tenure.rate === 0 ? '0% No-Cost EMI' : `@ ${tenure.rate}% p.a.`}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Calculation Result Summary Card */}
          <div className="bg-gradient-to-br from-slate-900 to-brand-950 text-white p-6 rounded-2xl shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/10">
              <div>
                <span className="text-xs text-slate-400 block">Monthly Installment</span>
                <div className="text-3xl font-black text-amber-300">
                  ₹{monthlyEmi.toLocaleString('en-IN')}
                  <span className="text-xs font-normal text-slate-300"> / month</span>
                </div>
              </div>

              <div className="text-right">
                <span className="text-xs text-slate-400 block">Plan Type</span>
                <span className="text-sm font-black text-emerald-400">
                  {selectedTenure.rate === 0 ? '0% No-Cost EMI (Zero Interest)' : `Standard Bank EMI (${selectedTenure.rate}%)`}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 text-xs pt-4">
              <div>
                <span className="text-slate-400 block">Tenure</span>
                <span className="font-bold text-white">{selectedTenure.months} Months</span>
              </div>
              <div>
                <span className="text-slate-400 block">Total Interest</span>
                <span className="font-bold text-emerald-400">
                  {totalInterest === 0 ? '₹0 (Waived)' : `₹${Math.round(totalInterest).toLocaleString('en-IN')}`}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block">Processing Fee</span>
                <span className="font-bold text-white">
                  {selectedTenure.processingFee === 0 ? 'FREE' : `₹${selectedTenure.processingFee}`}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Check Pre-Approved Limit */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-7 shadow-xs">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-black text-slate-900 text-sm">Instant Pre-Approved Limit Check</h3>
                <p className="text-[11px] text-slate-500">Zero impact on your CIBIL score</p>
              </div>
            </div>

            {!checkedEligibility ? (
              <form onSubmit={handleCheckEligibility} className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Mobile Number (Linked with Bank)
                  </label>
                  <div className="flex">
                    <span className="inline-flex items-center px-3 rounded-l-xl border border-r-0 border-slate-200 bg-slate-50 text-slate-500 text-xs font-bold">
                      +91
                    </span>
                    <input
                      type="tel"
                      maxLength={10}
                      placeholder="9876543210"
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, ''))}
                      className="w-full px-3 py-2.5 rounded-r-xl border border-slate-200 text-xs font-bold text-slate-900 focus:outline-hidden focus:border-brand-500"
                      required
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2 text-[11px] text-slate-500">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>By continuing, you agree to receive OTP verification.</span>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-extrabold text-xs shadow-md shadow-brand-500/20 transition"
                >
                  Check My Pre-Approved Limit
                </button>
              </form>
            ) : (
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 text-center">
                <div className="w-12 h-12 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto mb-3 shadow-md">
                  <Award className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider block">
                  Congratulations!
                </span>
                <div className="text-2xl font-black text-slate-900 my-1">
                  ₹{preApprovedLimit.toLocaleString('en-IN')}
                </div>
                <p className="text-xs text-slate-600 mb-4">
                  Pre-approved Travel Credit is ready to use on {selectedBank.name} at 0% No-Cost EMI!
                </p>
                <button
                  onClick={() => setCheckedEligibility(false)}
                  className="text-xs text-brand-600 hover:underline font-bold"
                >
                  Check another number
                </button>
              </div>
            )}
          </div>

          {/* Advantages List */}
          <div className="bg-slate-50 rounded-3xl p-6 border border-slate-200">
            <h4 className="font-extrabold text-slate-900 text-xs uppercase tracking-wider mb-3">
              Why Book on Raju Tours & Travels 0% EMI?
            </h4>
            <div className="space-y-2.5 text-xs text-slate-600">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
                <span><strong>Zero Down Payment:</strong> Fly or holiday immediately without paying a single rupee today.</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
                <span><strong>No Paperwork:</strong> 100% paperless digital verification using Aadhaar/PAN OTP.</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
                <span><strong>Available on Debit & Credit Cards:</strong> Bajaj EMI card, HDFC, ICICI, Axis and SBI.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
