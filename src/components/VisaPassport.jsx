import React, { useState } from 'react';
import { 
  FileCheck, BookOpen, Clock, ShieldCheck, 
  CheckCircle2, AlertCircle, FileText, Download, 
  Sparkles, Zap, RefreshCw, Send, ChevronRight
} from 'lucide-react';
import { VISA_SERVICES, PASSPORT_SERVICES } from '../data/mockData';

export default function VisaPassport({ onSelectVisa, onSelectPassport }) {
  const [activeSubTab, setActiveSubTab] = useState('visa'); // 'visa' or 'passport'
  const [selectedCountry, setSelectedCountry] = useState(VISA_SERVICES[0].id);

  const currentVisa = VISA_SERVICES.find(v => v.id === selectedCountry) || VISA_SERVICES[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 pb-16">
      {/* Top Toggle Banner */}
      <div className="bg-white rounded-3xl shadow-xl border border-slate-200/80 p-5 sm:p-7 mb-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-100 text-indigo-800 text-xs font-bold mb-2">
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" /> Authorized Visa & Passport Facilitator
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              Hassle-Free Visa & Passport Documentation
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              99.4% approval track record with expert pre-audit of financial documents and interview prep.
            </p>
          </div>

          <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-2xl">
            <button
              onClick={() => setActiveSubTab('visa')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-extrabold transition ${
                activeSubTab === 'visa'
                  ? 'bg-brand-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <FileCheck className="w-4 h-4" />
              <span>International Tourist Visa</span>
            </button>
            <button
              onClick={() => setActiveSubTab('passport')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-extrabold transition ${
                activeSubTab === 'passport'
                  ? 'bg-brand-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Passport Seva Kendra (PSK)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Sub-Tab 1: VISA */}
      {activeSubTab === 'visa' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Countries Selector Sidebar */}
          <div className="lg:col-span-4 space-y-3">
            <h3 className="font-extrabold text-sm text-slate-800 uppercase tracking-wider mb-2">
              Select Destination Country
            </h3>
            {VISA_SERVICES.map((visa) => {
              const isSelected = selectedCountry === visa.id;
              return (
                <div
                  key={visa.id}
                  onClick={() => setSelectedCountry(visa.id)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                    isSelected
                      ? 'border-brand-600 bg-brand-50/50 shadow-md ring-2 ring-brand-100'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{visa.flag}</span>
                      <div>
                        <h4 className="font-bold text-slate-900 text-sm">{visa.country}</h4>
                        <p className="text-xs text-slate-500">{visa.type}</p>
                      </div>
                    </div>
                    <ChevronRight className={`w-4 h-4 ${isSelected ? 'text-brand-600' : 'text-slate-300'}`} />
                  </div>
                  <div className="mt-3 flex items-center justify-between text-xs pt-2.5 border-t border-slate-100/80">
                    <span className="text-slate-500 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-slate-400" /> {visa.processingTime}
                    </span>
                    <span className="font-extrabold text-slate-900">₹{visa.fee.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Visa Details & Application Card */}
          <div className="lg:col-span-8">
            <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <span className="text-4xl">{currentVisa.flag}</span>
                  <div>
                    <h3 className="text-2xl font-black text-slate-900">{currentVisa.country}</h3>
                    <p className="text-sm font-semibold text-brand-600">{currentVisa.type}</p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-xs text-slate-400 block">Total Visa & Processing Fee</span>
                  <span className="text-3xl font-black text-slate-900">₹{currentVisa.fee.toLocaleString('en-IN')}</span>
                  <span className="text-xs text-emerald-600 block font-semibold">Includes Govt & Service Taxes</span>
                </div>
              </div>

              {/* Specs Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 my-6 bg-slate-50 p-4 rounded-2xl">
                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Processing Time</span>
                  <span className="text-xs font-black text-slate-800 mt-0.5 block">{currentVisa.processingTime}</span>
                </div>
                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Validity</span>
                  <span className="text-xs font-black text-slate-800 mt-0.5 block">{currentVisa.validity}</span>
                </div>
                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Entry Type</span>
                  <span className="text-xs font-black text-slate-800 mt-0.5 block">{currentVisa.entry}</span>
                </div>
                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Approval Rate</span>
                  <span className="text-xs font-black text-emerald-600 mt-0.5 block">99.4% Verified</span>
                </div>
              </div>

              {/* Checklist & Features */}
              <div className="space-y-6">
                <div>
                  <h4 className="font-extrabold text-sm text-slate-900 mb-3 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-brand-600" />
                    Mandatory Documents Required:
                  </h4>
                  <ul className="space-y-2">
                    {currentVisa.documents.map((doc, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-700 bg-slate-50/70 p-2.5 rounded-xl border border-slate-100">
                        <CheckCircle2 className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
                        <span>{doc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-extrabold text-sm text-slate-900 mb-2">Why apply through Raju Tours & Travels:</h4>
                  <div className="flex flex-wrap gap-2">
                    {currentVisa.features.map((feat, i) => (
                      <span key={i} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 font-semibold">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        {feat}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Apply Button */}
                <div className="pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                  <div className="text-xs text-slate-500">
                    Need help? Our visa specialist calls you within <strong>15 minutes</strong> of submission.
                  </div>

                  <button
                    onClick={() => onSelectVisa({
                      type: 'visa',
                      title: `Tourist Visa Application - ${currentVisa.country}`,
                      price: currentVisa.fee,
                      details: `${currentVisa.type} • Processing: ${currentVisa.processingTime} • Validity: ${currentVisa.validity}`,
                      extra: { visa: currentVisa }
                    })}
                    className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-700 hover:to-indigo-700 text-white font-extrabold text-xs shadow-lg shadow-brand-500/25 transition transform hover:-translate-y-0.5"
                  >
                    Apply for {currentVisa.country} Visa
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Sub-Tab 2: PASSPORT SERVICES */}
      {activeSubTab === 'passport' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PASSPORT_SERVICES.map((serv) => {
              const totalCost = serv.govtFee + serv.serviceFee;
              return (
                <div
                  key={serv.id}
                  className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-7 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center font-bold">
                        {serv.id === 'PS-TATKAL' ? <Zap className="w-6 h-6 text-amber-500" /> : <BookOpen className="w-6 h-6" />}
                      </div>
                      <span className="text-xs bg-slate-100 text-slate-700 px-3 py-1 rounded-full font-bold flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-slate-500" /> {serv.deliveryTime}
                      </span>
                    </div>

                    <h3 className="text-lg font-black text-slate-900 mb-1.5">{serv.title}</h3>
                    <p className="text-xs text-slate-500 leading-relaxed mb-4">{serv.description}</p>

                    {/* Inclusions */}
                    <div className="space-y-1.5 mb-6">
                      <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Service Inclusions</h4>
                      {serv.included.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs text-slate-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Fee Breakdown & Book */}
                  <div className="pt-4 border-t border-slate-100 flex items-end justify-between">
                    <div>
                      <div className="text-[11px] text-slate-400">
                        Govt Fee ₹{serv.govtFee} + Assistance ₹{serv.serviceFee}
                      </div>
                      <div className="text-2xl font-black text-slate-900">
                        ₹{totalCost.toLocaleString('en-IN')}
                      </div>
                    </div>

                    <button
                      onClick={() => onSelectPassport({
                        type: 'passport',
                        title: serv.title,
                        price: totalCost,
                        details: `Delivery: ${serv.deliveryTime} • Full PSK Slot Booking & Document Audit Included`,
                        extra: { service: serv }
                      })}
                      className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-500/20 transition transform hover:-translate-y-0.5"
                    >
                      Book Assistance
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
