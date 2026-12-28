import React from 'react';
import { 
  Bus, Plane, Train, Building2, Palmtree, ShieldCheck, 
  Compass, CreditCard, FileCheck, PhoneCall, Mail, 
  MapPin, Heart, Shield, Lock, Award
} from 'lucide-react';

export default function Footer({ setActiveTab, openEmiCalculator }) {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Top Badges Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pb-12 border-b border-slate-800 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-800 text-brand-400 flex items-center justify-center shrink-0">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h5 className="font-extrabold text-white text-xs">100% Safe Bookings</h5>
              <p className="text-[11px] text-slate-400">IRCTC & IATA Accredited Partner</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-800 text-emerald-400 flex items-center justify-center shrink-0">
              <CreditCard className="w-5 h-5" />
            </div>
            <div>
              <h5 className="font-extrabold text-white text-xs">0% No-Cost EMI</h5>
              <p className="text-[11px] text-slate-400">Instant approval across 5+ banks</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-800 text-amber-400 flex items-center justify-center shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h5 className="font-extrabold text-white text-xs">Best Rate Guarantee</h5>
              <p className="text-[11px] text-slate-400">Direct airline & hotel tariffs</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-800 text-sky-400 flex items-center justify-center shrink-0">
              <PhoneCall className="w-5 h-5" />
            </div>
            <div>
              <h5 className="font-extrabold text-white text-xs">24x7 Support</h5>
              <p className="text-[11px] text-slate-400">Toll-free dedicated assistance</p>
            </div>
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 py-12 border-b border-slate-800">
          {/* Brand info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white font-bold">
                <Bus className="w-5 h-5" />
              </div>
              <span className="text-xl font-black text-white">
                Raju <span className="text-orange-400">Tours &amp; Travels</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Kolhapur's premier authorized travel booking agency based at Central Bus Stand (CBS). Providing authorized booking for Konduskar, VRL, Sanjay, Paulo, MSRTC Shivneri, flights, IRCTC trains, and customized holiday packages with 0% No-Cost EMI options.
            </p>
            <div className="space-y-1.5 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <PhoneCall className="w-4 h-4 text-emerald-400" />
                <span>0231-2651234 / +91 98220 54321</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-400" />
                <span>Shop 4 & 5, Mahalaxmi Chambers, Opp. CBS Stand, Kolhapur</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-brand-400" />
                <span>Raju Tours & Travelskolhapur@gmail.com</span>
              </div>
            </div>
          </div>

          {/* Quick Booking Links */}
          <div>
            <h4 className="font-black text-white text-xs uppercase tracking-wider mb-4">Bookings</h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button onClick={() => setActiveTab('flights')} className="hover:text-white transition">
                  Flight Tickets (Domestic & Intl)
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('trains')} className="hover:text-white transition">
                  IRCTC Train Tickets (Vande Bharat)
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('hotels')} className="hover:text-white transition">
                  Luxury Hotels & Beach Resorts
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('holidays')} className="hover:text-white transition">
                  Holiday & Honeymoon Packages
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('citytours')} className="hover:text-white transition">
                  City Sightseeing & Museum Passes
                </button>
              </li>
            </ul>
          </div>

          {/* Documentation & Cover */}
          <div>
            <h4 className="font-black text-white text-xs uppercase tracking-wider mb-4">Visa & Protection</h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button onClick={() => setActiveTab('visa')} className="hover:text-white transition">
                  Dubai 30-Day Express eVisa
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('visa')} className="hover:text-white transition">
                  Schengen Europe Tourist Visa
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('visa')} className="hover:text-white transition">
                  PSK Fresh & Tatkal Passport
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('insurance')} className="hover:text-white transition">
                  Worldwide Cashless Medical Insurance
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('insurance')} className="hover:text-white transition">
                  Student Overseas Guard
                </button>
              </li>
            </ul>
          </div>

          {/* Financing & EMI */}
          <div>
            <h4 className="font-black text-white text-xs uppercase tracking-wider mb-4">Payment & EMI</h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button onClick={openEmiCalculator} className="text-amber-300 font-bold hover:underline">
                  ★ 0% No-Cost EMI Plans
                </button>
              </li>
              <li>
                <span className="text-slate-400">HDFC Bank SmartEMI</span>
              </li>
              <li>
                <span className="text-slate-400">ICICI Bank Instant PayLater</span>
              </li>
              <li>
                <span className="text-slate-400">Bajaj Finserv EMI Card</span>
              </li>
              <li>
                <span className="text-slate-400">UPI (GPay / PhonePe / Paytm)</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} Raju Tours & Travels Kolhapur. All rights reserved.
          </div>
          <div className="flex items-center gap-4 text-[11px]">
            <span>Privacy Policy</span>
            <span>•</span>
            <span>Terms of Service</span>
            <span>•</span>
            <span>Grievance Redressal</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
