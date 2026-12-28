import React, { useState, useEffect } from 'react';
import { FileText, ShieldCheck, RefreshCw, Send, PhoneCall, Mail, MapPin, Trash2, CheckCircle2, AlertCircle } from 'lucide-react';
import { apiFetch } from '../utils/api';

const POLICY_TABS = [
  { id: 'terms', label: 'Terms & Conditions', icon: FileText },
  { id: 'privacy', label: 'Privacy Policy', icon: ShieldCheck },
  { id: 'refund', label: 'Cancellation & Refund Policy', icon: RefreshCw },
  { id: 'deletion', label: 'Account & Data Deletion', icon: Trash2 },
  { id: 'delivery', label: 'Service Delivery', icon: Send },
];

export default function LegalPolicies({ initialSection = 'terms', onSectionChange, onAccountDeleted }) {
  const [section, setSection] = useState(initialSection);
  const [delEmail, setDelEmail] = useState('');
  const [delPhone, setDelPhone] = useState('');
  const [delReason, setDelReason] = useState('');
  const [delLoading, setDelLoading] = useState(false);
  const [delResult, setDelResult] = useState(null);
  const [delError, setDelError] = useState('');

  useEffect(() => {
    if (initialSection) setSection(initialSection);
  }, [initialSection]);

  const handleSelect = (id) => {
    setSection(id);
    if (onSectionChange) onSectionChange(id);
  };

  const handleDeleteAccount = async (e) => {
    e.preventDefault();
    setDelError('');
    setDelResult(null);
    if (!window.confirm(`Permanently delete your Raju Tours & Travels account and personal data for ${delEmail}? This cannot be undone.`)) {
      return;
    }
    setDelLoading(true);
    try {
      const res = await apiFetch('/api/auth/delete-account', {
        method: 'POST',
        body: JSON.stringify({ email: delEmail, phone: delPhone, reason: delReason })
      }, 10000);
      setDelResult(res);
      const savedUser = JSON.parse(localStorage.getItem('shree_customer_user') || 'null');
      if (savedUser?.email?.toLowerCase() === delEmail.trim().toLowerCase()) {
        localStorage.removeItem('shree_customer_user');
        if (onAccountDeleted) onAccountDeleted();
      }
      setDelEmail('');
      setDelPhone('');
      setDelReason('');
    } catch (err) {
      setDelError(err.message || 'Could not process deletion request. Please email rajutravels09@gmail.com.');
    } finally {
      setDelLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-4 sm:py-6 space-y-6">
      {/* Section Tabs */}
      <div className="bg-white rounded-2xl border border-slate-200 p-2 flex flex-wrap gap-1.5 shadow-2xs">
        {POLICY_TABS.map((tab) => {
          const Icon = tab.icon;
          const active = section === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleSelect(tab.id)}
              className={`flex-1 min-w-[150px] px-3.5 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                active
                  ? 'bg-[#0066cc] text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Policy Document Card */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs p-6 sm:p-9 space-y-6 text-sm text-slate-600 leading-relaxed">
        {section === 'terms' && (
          <>
            <div className="border-b border-slate-100 pb-4">
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">Terms &amp; Conditions</h1>
              <p className="text-xs text-slate-500 mt-1">Last updated: December 2026 • Raju Tours & Travels (Rajarampuri, Kolhapur)</p>
            </div>

            <div className="space-y-4">
              <div>
                <h2 className="font-bold text-slate-900 mb-1">1. Acceptance of Terms</h2>
                <p>
                  By accessing or booking any service on this website (including ST/MSRTC Bus, Private Sleeper Travels, Domestic &amp; International Flights, Trains, Hotels, Special Tours, Visa, Passport, Foreign Exchange, Car Rentals, and Travel Insurance), you agree to be bound by these Terms &amp; Conditions.
                </p>
              </div>

              <div>
                <h2 className="font-bold text-slate-900 mb-1">2. Role as Authorized Travel Agency</h2>
                <p>
                  Raju Tours & Travels operates as an authorized multi-service travel booking agency in Kolhapur. Tickets, accommodations, insurance policies, and tour itineraries are fulfilled in coordination with respective operators, airlines, railways, hotels, insurers, and embassies, whose carrier terms also apply.
                </p>
              </div>

              <div>
                <h2 className="font-bold text-slate-900 mb-1">3. Passenger Responsibility &amp; Valid ID</h2>
                <p>
                  Passengers must provide accurate name, age, mobile number, email address, and passport/visa details during booking. Carrying an original government-issued photo ID (Aadhaar, PAN, Passport, or Driving License) is mandatory during boarding and hotel check-in.
                </p>
              </div>

              <div>
                <h2 className="font-bold text-slate-900 mb-1">4. Pricing &amp; Payments</h2>
                <p>
                  All fares are displayed in Indian Rupees (INR). Online payments are securely processed via Razorpay (UPI, Credit/Debit Cards, Net Banking, Wallets) or approved EMI partners. A booking is confirmed only upon successful payment verification and PNR generation.
                </p>
              </div>

              <div>
                <h2 className="font-bold text-slate-900 mb-1">5. Schedule Changes &amp; Force Majeure</h2>
                <p>
                  Departure timings, coach types, or flight schedules may occasionally be modified by operators due to weather, traffic, technical issues, or regulatory directives. Our team will assist with re-accommodation or applicable refunds per operator policy.
                </p>
              </div>

              <div>
                <h2 className="font-bold text-slate-900 mb-1">6. Governing Law &amp; Jurisdiction</h2>
                <p>
                  These terms are governed by the laws of India. Any disputes arising out of bookings or services shall be subject to the exclusive jurisdiction of the courts in Kolhapur, Maharashtra.
                </p>
              </div>
            </div>
          </>
        )}

        {section === 'privacy' && (
          <>
            <div className="border-b border-slate-100 pb-4">
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">Privacy Policy</h1>
              <p className="text-xs text-slate-500 mt-1">Last updated: December 2026 • Raju Tours & Travels (Rajarampuri, Kolhapur)</p>
            </div>

            <div className="space-y-4">
              <div>
                <h2 className="font-bold text-slate-900 mb-1">1. Information We Collect</h2>
                <p>
                  When you create an account, sign in with Google, submit an inquiry, or book a ticket, we collect only the details needed to fulfill your travel request: Full Name, Email Address, Mobile/WhatsApp Number, Age/Gender, and booking itinerary details.
                </p>
              </div>

              <div>
                <h2 className="font-bold text-slate-900 mb-1">2. How We Use Your Information</h2>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Confirming bus, flight, train, hotel, tour, visa, forex, and insurance bookings.</li>
                  <li>Delivering official E-Tickets, PNRs, password reset codes, and boarding alerts via Email and WhatsApp.</li>
                  <li>Displaying your personal past booking history in your private My Bookings section.</li>
                  <li>Providing 24x7 customer support from our Kolhapur office.</li>
                </ul>
              </div>

              <div>
                <h2 className="font-bold text-slate-900 mb-1">3. Payment &amp; Data Security</h2>
                <p>
                  All online card, UPI, and Net Banking transactions are processed directly through PCI-DSS compliant <strong>Razorpay</strong> checkout. We never store your credit/debit card numbers, CVV, or UPI PIN on our servers. Account passwords are encrypted with cryptographic scrypt hashing, and all database connections use TLS/SSL encryption.
                </p>
              </div>

              <div>
                <h2 className="font-bold text-slate-900 mb-1">4. Google Sign-In &amp; Third-Party Sharing</h2>
                <p>
                  If you choose &ldquo;Continue with Google,&rdquo; we receive only your basic profile name and verified email address to sign you in. We never sell or rent customer data to marketers. Details are shared strictly with travel suppliers (bus operators, airlines, hotels, insurers, embassies) solely to issue your confirmed tickets and itineraries.
                </p>
              </div>

              <div>
                <h2 className="font-bold text-slate-900 mb-1">5. Cookies, Session Storage &amp; Price Transparency</h2>
                <p>
                  We use essential browser storage strictly to keep you signed in and display your personal booking history. Every customized tour quote provides an itemized split of Flights, Hotels, Transfers, and Activities with zero hidden agency markups.
                </p>
              </div>

              <div>
                <h2 className="font-bold text-slate-900 mb-1">6. Data Retention, Access &amp; Deletion Requests</h2>
                <p>
                  Booking records are retained only as required for travel fulfillment, refunds, and statutory accounting under Indian law. You may request correction or deletion of your account data at any time by contacting our Grievance Officer (<strong>Rajkumar Teli</strong>) at <strong>rajutravels09@gmail.com</strong> or <strong>09422425629</strong>.
                </p>
              </div>
            </div>
          </>
        )}

        {section === 'refund' && (
          <>
            <div className="border-b border-slate-100 pb-4">
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">Cancellation &amp; Refund Policy</h1>
              <p className="text-xs text-slate-500 mt-1">Last updated: December 2026 • Raju Tours & Travels (Rajarampuri, Kolhapur)</p>
            </div>

            <div className="space-y-4">
              <div>
                <h2 className="font-bold text-slate-900 mb-1">1. Bus &amp; Private Travels Cancellations</h2>
                <ul className="list-disc pl-5 space-y-1">
                  <li><strong>More than 24 hours before departure:</strong> 85%–90% refund (after standard operator cancellation charge).</li>
                  <li><strong>12 to 24 hours before departure:</strong> 50%–75% refund as per operator tariff rules.</li>
                  <li><strong>Less than 4 hours before departure / No-show:</strong> Non-refundable.</li>
                </ul>
              </div>

              <div>
                <h2 className="font-bold text-slate-900 mb-1">2. Flights, Trains, Hotels &amp; Special Tours</h2>
                <p>
                  Cancellations for flights, IRCTC trains, hotels, and domestic/international tour packages follow the respective airline, railway, hotel, or tour operator cancellation schedule. Non-refundable promotional fares will be clearly marked before payment.
                </p>
              </div>

              <div>
                <h2 className="font-bold text-slate-900 mb-1">3. Visa, Passport &amp; Insurance Services</h2>
                <p>
                  Embassy/consulate visa fees and issued travel insurance policies (once active) are non-refundable once submitted to the respective authority. Service charges may be refunded if canceled before submission.
                </p>
              </div>

              <div>
                <h2 className="font-bold text-slate-900 mb-1">4. Refund Processing Timeline</h2>
                <p>
                  Approved refunds are initiated immediately upon cancellation and credited back to your <strong>original payment method</strong> (UPI, Credit/Debit Card, or Net Banking via Razorpay) within <strong>5–7 business days</strong>. If a service is canceled by the operator or airline, a <strong>100% full refund</strong> is processed.
                </p>
              </div>

              <div>
                <h2 className="font-bold text-slate-900 mb-1">5. How to Request a Cancellation</h2>
                <p>
                  You can cancel directly from <strong>My Bookings</strong> on the website or contact our Kolhapur desk with your PNR at <strong>09422425629</strong> / <strong>rajutravels09@gmail.com</strong>.
                </p>
              </div>
            </div>
          </>
        )}

        {section === 'deletion' && (
          <>
            <div className="border-b border-slate-100 pb-4">
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">Account &amp; Data Deletion Policy</h1>
              <p className="text-xs text-slate-500 mt-1">Last updated: December 2026 • Raju Tours & Travels (Rajarampuri, Kolhapur)</p>
            </div>

            <div className="space-y-4">
              <div>
                <h2 className="font-bold text-slate-900 mb-1">1. Your Right to Delete Account &amp; Personal Data</h2>
                <p>
                  You can permanently delete your Raju Tours & Travels account (created via Google Sign-In or Email &amp; Password) and associated personal data at any time using the self-service form below, or by emailing <strong>rajutravels09@gmail.com</strong> with the subject &ldquo;Account Deletion Request&rdquo;.
                </p>
              </div>

              <div>
                <h2 className="font-bold text-slate-900 mb-1">2. What Data Is Deleted Immediately</h2>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Your user account profile (Name, Email, Mobile Number, Google Sign-In link, and encrypted password hash).</li>
                  <li>Any active password reset verification codes.</li>
                  <li>Personal passenger contact identifiers (Name, Email, Mobile) linked to your past bookings are anonymized immediately.</li>
                </ul>
              </div>

              <div>
                <h2 className="font-bold text-slate-900 mb-1">3. Data Retained for Legal &amp; Tax Compliance</h2>
                <p>
                  Non-personal transaction reference IDs (PNR, booking date, payment amount, and GST invoice record) may be retained as required under Indian accounting and tax regulations. All deletion requests are processed immediately online or within <strong>7 business days</strong> for email requests.
                </p>
              </div>

              {/* Self-Service Account & Data Deletion Form */}
              <div className="mt-4 p-5 rounded-xl bg-rose-50/60 border border-rose-200 space-y-4">
                <div>
                  <h3 className="text-sm font-bold text-rose-900 flex items-center gap-1.5">
                    <Trash2 className="w-4 h-4 text-rose-600" />
                    Request Permanent Account &amp; Data Deletion
                  </h3>
                  <p className="text-xs text-rose-800/80 mt-0.5">
                    Enter your registered email address below to delete your account and anonymize personal booking details immediately.
                  </p>
                </div>

                {delResult && (
                  <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{delResult.message}</span>
                  </div>
                )}

                {delError && (
                  <div className="p-3 rounded-lg bg-rose-100 border border-rose-300 text-rose-800 text-xs font-medium flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                    <span>{delError}</span>
                  </div>
                )}

                <form onSubmit={handleDeleteAccount} className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="email"
                      required
                      value={delEmail}
                      onChange={(e) => setDelEmail(e.target.value)}
                      placeholder="Registered Email Address *"
                      className="px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white text-xs font-medium focus:outline-hidden focus:border-rose-500"
                    />
                    <input
                      type="tel"
                      value={delPhone}
                      onChange={(e) => setDelPhone(e.target.value)}
                      placeholder="Mobile Number (Optional)"
                      className="px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white text-xs font-medium focus:outline-hidden focus:border-rose-500"
                    />
                  </div>
                  <input
                    type="text"
                    value={delReason}
                    onChange={(e) => setDelReason(e.target.value)}
                    placeholder="Reason for deletion (Optional)"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white text-xs font-medium focus:outline-hidden focus:border-rose-500"
                  />
                  <button
                    type="submit"
                    disabled={delLoading}
                    className="px-5 py-2.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-semibold text-xs transition flex items-center gap-1.5 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{delLoading ? 'Deleting Account & Data...' : 'Permanently Delete My Account & Data'}</span>
                  </button>
                </form>
              </div>
            </div>
          </>
        )}

        {section === 'delivery' && (
          <>
            <div className="border-b border-slate-100 pb-4">
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">E-Ticket &amp; Service Delivery Policy</h1>
              <p className="text-xs text-slate-500 mt-1">Last updated: December 2026 • Raju Tours & Travels (Rajarampuri, Kolhapur)</p>
            </div>

            <div className="space-y-4">
              <div>
                <h2 className="font-bold text-slate-900 mb-1">1. Instant Digital Delivery</h2>
                <p>
                  Raju Tours & Travels provides digital travel booking services (no physical shipping required for tickets). Immediately upon successful payment confirmation, your official E-Ticket, PNR, and Boarding Pass are delivered electronically to your registered <strong>Email Address</strong> and <strong>WhatsApp</strong>, and remain accessible inside <strong>My Bookings</strong>.
                </p>
              </div>

              <div>
                <h2 className="font-bold text-slate-900 mb-1">2. Forex, Visa Documents &amp; Printed Vouchers</h2>
                <p>
                  Foreign currency notes, Forex cards, passport/visa documents, and printed tour itineraries can be collected directly at our Kolhapur head office during business hours upon presenting valid government photo ID.
                </p>
              </div>

              <div>
                <h2 className="font-bold text-slate-900 mb-1">3. Support for Non-Receipt</h2>
                <p>
                  If you do not receive your E-Ticket email within 10 minutes of payment (after checking Spam/Promotions), call <strong>09422425629</strong> or email <strong>rajutravels09@gmail.com</strong> with your payment reference for immediate re-issuance.
                </p>
              </div>
            </div>
          </>
        )}

        {/* Official Grievance & Contact Block */}
        <div className="pt-5 border-t border-slate-100 bg-slate-50 rounded-xl p-4 sm:p-5 text-xs space-y-1.5">
          <div className="font-bold text-slate-900">Grievance &amp; Support Contact — Raju Tours & Travels</div>
          <div className="flex items-start gap-2 text-slate-600">
            <MapPin className="w-3.5 h-3.5 text-[#0066cc] shrink-0 mt-0.5" />
            <span>Rajkumar Teli (M. A), Manager &amp; Director — 2019, Yashwant Park, Nr. Dattaji Park, 8th Lane, Rajarampuri, Kolhapur – 416008</span>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-slate-600 pt-0.5">
            <span className="flex items-center gap-1.5"><PhoneCall className="w-3.5 h-3.5 text-[#0066cc]" /> 09422425629, 9765720890 | Tel: 0231-2533099</span>
            <span className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-[#0066cc]" /> rajutravels09@gmail.com</span>
          </div>
        </div>
      </div>
    </div>
  );
}
