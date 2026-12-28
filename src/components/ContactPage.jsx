import React, { useState } from 'react';
import {
  PhoneCall, Mail, MapPin, Clock, Send,
  CheckCircle2, MessageSquare, Building2, ShieldCheck, UserCheck
} from 'lucide-react';
import { apiFetch } from '../utils/api';

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    category: 'Flights / Holidays',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const inquiry = {
      id: `INQ-${Math.floor(10000 + Math.random() * 90000)}`,
      ...form,
      createdAt: new Date().toISOString(),
      status: 'OPEN'
    };
    try {
      await apiFetch('/api/inquiries', {
        method: 'POST',
        body: JSON.stringify(form)
      });
    } catch {
      // Offline fallback
    }
    const existing = JSON.parse(localStorage.getItem('shree_inquiries') || '[]');
    existing.unshift(inquiry);
    localStorage.setItem('shree_inquiries', JSON.stringify(existing));
    setSubmitted(true);
    setForm({ name: '', phone: '', email: '', category: 'Flights / Holidays', message: '' });
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `Namaskar Raju Tours & Travels Kolhapur! I have an inquiry regarding ${form.category || 'travel booking'}.`
    );
    window.open(`https://wa.me/919422425629?text=${text}`, '_blank');
  };

  const servicesList = [
    'Flights (Domestic & Intl)',
    'Special Tours (Domestic & Intl)',
    'Forex (Foreign Exchange)',
    'Visa & Passport',
    'Travel & Health Insurance',
    'Train Ticket & Hotel',
    'Car Rent & Bus Booking',
    'Study Abroad',
    'Certificate Attestation'
  ];

  return (
    <div className="py-5 sm:py-8 space-y-6">
      {/* Quick Contact Info Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <a
          href="tel:09422425629"
          className="bg-white p-4 rounded-xl border border-slate-200 hover:border-[#0066cc] shadow-2xs transition flex items-start gap-3"
        >
          <div className="w-10 h-10 rounded-lg bg-blue-50 text-[#0066cc] flex items-center justify-center shrink-0">
            <PhoneCall className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] font-semibold text-slate-400 uppercase block">Mobile Numbers</span>
            <strong className="text-sm font-bold text-slate-900 block">09422425629</strong>
            <span className="text-xs text-[#0066cc] font-semibold">9765720890</span>
          </div>
        </a>

        <a
          href="tel:02312533099"
          className="bg-white p-4 rounded-xl border border-slate-200 hover:border-[#0066cc] shadow-2xs transition flex items-start gap-3"
        >
          <div className="w-10 h-10 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
            <PhoneCall className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] font-semibold text-slate-400 uppercase block">Office Telephone</span>
            <strong className="text-sm font-bold text-slate-900 block">0231-2533099</strong>
            <span className="text-xs text-slate-600 font-semibold">0231-2523499</span>
          </div>
        </a>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-orange-50 text-[#ef6614] flex items-center justify-center shrink-0">
            <Mail className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <span className="text-[11px] font-semibold text-slate-400 uppercase block">Official Emails</span>
            <a href="mailto:rajutravels09@gmail.com" className="text-xs font-bold text-slate-900 hover:text-[#0066cc] block truncate">
              rajutravels09@gmail.com
            </a>
            <a href="mailto:rajutravelsklh39@gmail.com" className="text-xs font-semibold text-slate-600 hover:text-[#0066cc] block truncate">
              rajutravelsklh39@gmail.com
            </a>
          </div>
        </div>

        <button
          type="button"
          onClick={handleWhatsApp}
          className="bg-white p-4 rounded-xl border border-slate-200 hover:border-emerald-500 shadow-2xs transition flex items-start gap-3 text-left cursor-pointer"
        >
          <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <MessageSquare className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] font-semibold text-slate-400 uppercase block">WhatsApp Support</span>
            <strong className="text-sm font-bold text-slate-900 block">+91 94224 25629</strong>
            <span className="text-xs text-emerald-600 font-semibold">Chat for Instant Help →</span>
          </div>
        </button>
      </div>

      {/* Main Grid: Inquiry Form + Office Address & Director */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Contact Form */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-2xs p-6 sm:p-7">
          <div className="mb-5">
            <span className="text-xs font-bold text-[#0066cc] uppercase tracking-wider">Enquiry Desk</span>
            <h2 className="text-xl font-bold text-slate-900 mt-0.5">
              Send an Inquiry or Booking Request
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Our Kolhapur team will respond promptly with best fares and assistance.
            </p>
          </div>

          {submitted ? (
            <div className="p-6 rounded-xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Inquiry Sent Successfully!</h3>
              <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
                Thank you for contacting Raju Tours & Travels. Our Rajarampuri office team will reach out to you shortly.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="px-5 py-2.5 rounded-lg bg-[#0066cc] text-white text-xs font-semibold cursor-pointer"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-hidden focus:border-[#0066cc]"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Mobile / WhatsApp</label>
                  <input
                    type="tel"
                    required
                    placeholder="10-digit mobile number"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-hidden focus:border-[#0066cc]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Email Address</label>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-hidden focus:border-[#0066cc]"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Service Required</label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-hidden focus:border-[#0066cc] bg-white"
                  >
                    <option>Flights / Holidays</option>
                    <option>Domestic & International Special Tours</option>
                    <option>Visa & Passport</option>
                    <option>Foreign Exchange (Forex)</option>
                    <option>Travel & Health Insurance</option>
                    <option>Study Abroad</option>
                    <option>Certificate Attestation</option>
                    <option>ST Bus / Private Travels / Car Rent</option>
                    <option>Train Ticket & Hotel Booking</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Message / Travel Details</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Share your destination, travel date, or service requirement..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-hidden focus:border-[#0066cc]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-lg bg-[#0066cc] hover:bg-[#0052a3] text-white font-semibold text-xs shadow-xs transition flex items-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Inquiry</span>
                </button>
                <button
                  type="button"
                  onClick={handleWhatsApp}
                  className="px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs shadow-xs transition flex items-center gap-2 cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>WhatsApp Us</span>
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Official Office Address & Director Card */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs p-6 space-y-4">
            <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
              <div className="w-10 h-10 rounded-lg bg-blue-50 text-[#0066cc] flex items-center justify-center shrink-0">
                <UserCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">Rajkumar Teli (M. A)</h3>
                <p className="text-xs font-semibold text-[#0066cc]">Manager, Director — Raju Tours & Travels</p>
              </div>
            </div>

            <div className="space-y-3 text-xs sm:text-sm text-slate-600">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#0066cc] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 block">Head Office Address</strong>
                  <p className="mt-0.5 leading-relaxed">
                    2019, Yashwant Park, Nr. Dattaji Park, 8th Lane,<br />
                    Rajarampuri, Kolhapur – Pin 416008, Maharashtra
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <PhoneCall className="w-4 h-4 text-[#0066cc] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 block">Contact Numbers</strong>
                  <p className="mt-0.5">
                    Mobile: <strong className="text-slate-800">09422425629, 9765720890</strong><br />
                    Tel. Ph: <strong className="text-slate-800">0231-2533099, 0231-2523499</strong>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#0066cc] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 block">Email</strong>
                  <p className="mt-0.5">
                    rajutravels09@gmail.com<br />
                    rajutravelsklh39@gmail.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#0066cc] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 block">Office Hours</strong>
                  <p className="mt-0.5">Monday – Sunday • 9:30 AM – 8:30 PM (24x7 Phone Support)</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 text-white rounded-2xl p-6 space-y-3">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-blue-400" />
              <h4 className="text-sm font-bold">Our Core Services</h4>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {servicesList.map((svc) => (
                <span
                  key={svc}
                  className="px-2.5 py-1 rounded-md bg-white/10 border border-white/15 text-[11px] font-medium text-slate-100"
                >
                  {svc}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
