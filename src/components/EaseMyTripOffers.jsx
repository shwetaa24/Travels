import React, { useState, useEffect } from 'react';
import { Copy, Check } from 'lucide-react';
import { PAGE_BANNERS } from '../data/pageBanners';

const OFFER_FILTER_TABS = [
  { id: 'current', label: 'All Deals' },
  { id: 'buses', label: 'ST Bus' },
  { id: 'travels', label: 'Travels' },
  { id: 'flights', label: 'Flights' },
  { id: 'hotels', label: 'Hotels' },
  { id: 'insurance', label: 'Insurance' },
  { id: 'bank', label: '0% EMI' },
];

export default function EaseMyTripOffers({ activeTab }) {
  const [copiedCode, setCopiedCode] = useState(null);
  const [offerFilter, setOfferFilter] = useState('current');

  useEffect(() => {
    setOfferFilter('current');
  }, [activeTab]);

  const pageData = PAGE_BANNERS[activeTab] || PAGE_BANNERS.buses;

  const displayedOffers =
    offerFilter === 'current'
      ? pageData.offers || []
      : offerFilter === 'bank'
      ? PAGE_BANNERS.emi.offers
      : PAGE_BANNERS[offerFilter]?.offers || pageData.offers || [];

  const handleCopy = (code) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <section className="pt-8 border-t border-slate-200/80 mt-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-5">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
            Exclusive Offers
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Copy a promo code and apply it at checkout for instant savings.
          </p>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {OFFER_FILTER_TABS.map((tab) => {
            const active = offerFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setOfferFilter(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                  active
                    ? 'bg-slate-900 text-white'
                    : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-300 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {displayedOffers.map((offer) => {
          const isCopied = copiedCode === offer.code;
          return (
            <div
              key={offer.id}
              className="rounded-xl overflow-hidden border border-slate-200 bg-white shadow-2xs hover:shadow-md transition flex flex-col justify-between"
            >
              <div className="relative h-28 overflow-hidden bg-slate-100">
                <img
                  src={offer.image}
                  alt={offer.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                <div className="absolute bottom-2.5 left-3 right-3 text-white">
                  <h3 className="text-xs font-bold leading-snug line-clamp-2">
                    {offer.title}
                  </h3>
                </div>
              </div>

              <div className="p-3.5 flex-1 flex flex-col justify-between gap-3">
                <p className="text-xs text-slate-500 line-clamp-2">
                  {offer.validity}
                </p>

                <div className="flex items-center justify-between pt-2.5 border-t border-slate-100">
                  <span className="font-mono font-bold text-xs text-[#0066cc] bg-blue-50 px-2.5 py-1 rounded-md border border-blue-100">
                    {offer.code}
                  </span>

                  <button
                    type="button"
                    onClick={() => handleCopy(offer.code)}
                    className="text-xs font-semibold text-slate-600 hover:text-[#0066cc] flex items-center gap-1 transition cursor-pointer"
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="text-emerald-600">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
