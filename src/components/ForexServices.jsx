import React, { useState } from 'react';
import { Banknote, ArrowRightLeft, CreditCard, ShieldCheck, GraduationCap, FileCheck2, CheckCircle2 } from 'lucide-react';

const CURRENCIES = [
  { code: 'USD', name: 'US Dollar', flag: '🇺🇸', buyRate: 84.20, sellRate: 85.40 },
  { code: 'EUR', name: 'Euro', flag: '🇪🇺', buyRate: 90.80, sellRate: 92.30 },
  { code: 'GBP', name: 'British Pound', flag: '🇬🇧', buyRate: 106.50, sellRate: 108.40 },
  { code: 'AED', name: 'UAE Dirham', flag: '🇦🇪', buyRate: 22.85, sellRate: 23.45 },
  { code: 'SGD', name: 'Singapore Dollar', flag: '🇸🇬', buyRate: 62.90, sellRate: 64.10 },
  { code: 'AUD', name: 'Australian Dollar', flag: '🇦🇺', buyRate: 55.20, sellRate: 56.50 },
  { code: 'CAD', name: 'Canadian Dollar', flag: '🇨🇦', buyRate: 60.80, sellRate: 62.10 },
];

export default function ForexServices({ onSelectService }) {
  const [action, setAction] = useState('buy'); // 'buy' | 'sell'
  const [currencyCode, setCurrencyCode] = useState('USD');
  const [amount, setAmount] = useState(500);

  const selected = CURRENCIES.find((c) => c.code === currencyCode) || CURRENCIES[0];
  const rate = action === 'buy' ? selected.sellRate : selected.buyRate;
  const totalInr = Math.round(Number(amount || 0) * rate);

  const handleBookForex = () => {
    if (!onSelectService) return;
    onSelectService({
      type: 'visa',
      title: `Foreign Exchange: ${action === 'buy' ? 'Buy' : 'Sell'} ${amount} ${selected.code} (${selected.name})`,
      details: `Live Rate: ₹${rate.toFixed(2)} / ${selected.code} • Rajarampuri Kolhapur Authorized Forex Desk`,
      price: Math.max(500, totalInr),
    });
  };

  const extraServices = [
    {
      icon: CreditCard,
      title: 'Multi-Currency Forex Card',
      desc: 'Load up to 16 currencies with zero cross-currency markup and instant reload support.',
      price: 500,
      badge: 'Zero Markup'
    },
    {
      icon: GraduationCap,
      title: 'Study Abroad Wire Transfer',
      desc: 'University tuition fee remittance (USA, UK, Canada, Germany, Australia) at best bank rates.',
      price: 1500,
      badge: 'Student Desk'
    },
    {
      icon: FileCheck2,
      title: 'Certificate Attestation & Apostille',
      desc: 'MEA Apostille, Embassy Attestation & HRD verification for degrees, birth & marriage certificates.',
      price: 2499,
      badge: 'Fast-Track'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Live Currency Converter & Booking Box */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-slate-100">
          <div>
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <Banknote className="w-5 h-5 text-[#0066cc]" />
              Foreign Exchange (Forex) Desk — Kolhapur
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              RBI-compliant currency notes, multi-currency Forex cards & student remittance at best rates.
            </p>
          </div>
          <div className="inline-flex bg-slate-100 p-1 rounded-lg w-fit">
            <button
              type="button"
              onClick={() => setAction('buy')}
              className={`px-4 py-1.5 rounded-md text-xs font-semibold transition cursor-pointer ${
                action === 'buy' ? 'bg-[#0066cc] text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Buy Forex
            </button>
            <button
              type="button"
              onClick={() => setAction('sell')}
              className={`px-4 py-1.5 rounded-md text-xs font-semibold transition cursor-pointer ${
                action === 'sell' ? 'bg-[#0066cc] text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Sell Forex
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6 items-end">
          <div>
            <label className="text-xs font-semibold text-slate-600 block mb-1.5">Currency</label>
            <select
              value={currencyCode}
              onChange={(e) => setCurrencyCode(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-bold text-slate-900 bg-white focus:outline-hidden focus:border-[#0066cc]"
            >
              {CURRENCIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.flag} {c.code} — {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-600 block mb-1.5">
              Amount ({selected.code})
            </label>
            <input
              type="number"
              min={50}
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-bold text-slate-900 focus:outline-hidden focus:border-[#0066cc]"
            />
          </div>

          <div className="p-3 rounded-xl bg-blue-50/70 border border-blue-100">
            <span className="text-[11px] font-semibold text-slate-500 block">
              Estimated INR (@ ₹{rate.toFixed(2)})
            </span>
            <div className="text-xl font-extrabold text-[#0066cc]">
              ₹{totalInr.toLocaleString('en-IN')}
            </div>
          </div>

          <button
            type="button"
            onClick={handleBookForex}
            className="h-11 px-5 rounded-xl bg-[#0066cc] hover:bg-[#0052a3] text-white font-semibold text-sm shadow-xs transition flex items-center justify-center gap-2 cursor-pointer"
          >
            <ArrowRightLeft className="w-4 h-4" />
            <span>Lock Rate & Order</span>
          </button>
        </div>

        {/* Live Rate Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5 mt-6 pt-5 border-t border-slate-100">
          {CURRENCIES.map((c) => (
            <button
              key={c.code}
              type="button"
              onClick={() => setCurrencyCode(c.code)}
              className={`p-2.5 rounded-xl border text-left transition cursor-pointer ${
                currencyCode === c.code
                  ? 'border-[#0066cc] bg-blue-50/60'
                  : 'border-slate-200 hover:border-slate-300 bg-slate-50/50'
              }`}
            >
              <div className="text-xs font-bold text-slate-900">{c.flag} {c.code}</div>
              <div className="text-[11px] text-slate-500 mt-0.5">Buy ₹{c.buyRate.toFixed(2)}</div>
              <div className="text-[11px] font-semibold text-[#0066cc]">Sell ₹{c.sellRate.toFixed(2)}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Forex Card, Study Abroad & Certificate Attestation */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {extraServices.map((svc, i) => {
          const Icon = svc.icon;
          return (
            <div key={i} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0066cc] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700">
                    {svc.badge}
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-900">{svc.title}</h3>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{svc.desc}</p>
              </div>
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase block">Processing Fee</span>
                  <strong className="text-base font-bold text-slate-900">₹{svc.price.toLocaleString('en-IN')}</strong>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectService && onSelectService({
                    type: 'visa',
                    title: svc.title,
                    details: svc.desc,
                    price: svc.price
                  })}
                  className="px-4 py-2 rounded-lg bg-[#0066cc] hover:bg-[#0052a3] text-white text-xs font-semibold cursor-pointer"
                >
                  Apply Now
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 flex items-center gap-3 text-xs text-emerald-900">
        <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
        <span>
          <strong>Same-Day Pickup in Kolhapur:</strong> Collect foreign currency notes & Forex cards at our Rajarampuri office (2019, Yashwant Park) with valid Passport & Air Ticket.
        </span>
      </div>
    </div>
  );
}
