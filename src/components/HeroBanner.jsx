import React from 'react';
import { 
  Plane, Train, Building2, Palmtree, FileCheck, 
  ShieldCheck, Compass, CreditCard, Sparkles, CheckCircle2
} from 'lucide-react';

export default function HeroBanner({ activeTab, setActiveTab }) {
  const tabs = [
    { id: 'flights', label: 'Flights', icon: Plane, sub: 'Domestic & Intl' },
    { id: 'trains', label: 'Trains', icon: Train, sub: 'Vande Bharat / IRCTC' },
    { id: 'hotels', label: 'Hotels', icon: Building2, sub: 'Resorts & Stays' },
    { id: 'holidays', label: 'Holidays', icon: Palmtree, sub: 'Tour Packages' },
    { id: 'visa', label: 'Visa & Passport', icon: FileCheck, sub: 'Fast Track PSK' },
    { id: 'insurance', label: 'Insurance', icon: ShieldCheck, sub: 'Cashless Medical' },
    { id: 'citytours', label: 'City Tours', icon: Compass, sub: 'Activities & Entry' },
    { id: 'emi', label: 'EMI Plans', icon: CreditCard, sub: '0% No-Cost EMI' },
  ];

  return (
    <div className="bg-gradient-to-r from-slate-900 via-brand-950 to-slate-900 text-white pt-4 pb-14 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Sleek Category Navigation Tabs */}
        <div className="bg-white/10 backdrop-blur-md p-1.5 rounded-2xl border border-white/15 shadow-xl">
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-1.5">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex flex-col items-center justify-center py-2.5 px-2 rounded-xl transition-all duration-200 text-center ${
                    isActive
                      ? 'bg-white text-slate-900 shadow-md font-bold scale-[1.02]'
                      : 'text-slate-200 hover:bg-white/10 hover:text-white font-medium'
                  }`}
                >
                  <Icon className={`w-5 h-5 mb-1 ${isActive ? 'text-brand-600' : 'text-slate-300'}`} />
                  <span className="text-xs tracking-tight">{tab.label}</span>
                  <span className={`text-[10px] hidden sm:block ${isActive ? 'text-brand-700' : 'text-slate-400'}`}>
                    {tab.sub}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
