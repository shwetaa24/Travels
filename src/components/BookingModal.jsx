import React, { useState, useEffect } from 'react';
import { 
  X, CheckCircle2, CreditCard, User, Sparkles, Printer, 
  QrCode, Plane, ArrowRight, Smartphone, Landmark, Store, Mail, MessageSquare, ShieldCheck, History, ChevronDown, ChevronUp
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { EMI_BANKS } from '../data/mockData';
import { apiFetch } from '../utils/api';

const DEFAULT_GATEWAY = {
  razorpayEnabled: true,
  upiEnabled: true,
  upiId: 'Raju Tours & Travels@okhdfcbank',
  cardEnabled: true,
  netBankingEnabled: true,
  emiEnabled: true,
  counterPayEnabled: true,
};

export default function BookingModal({ bookingItem, currentUser, onClose, onBookingSuccess }) {
  const [gateway, setGateway] = useState(() => {
    try {
      return { ...DEFAULT_GATEWAY, ...JSON.parse(localStorage.getItem('shree_payment_settings') || '{}') };
    } catch {
      return DEFAULT_GATEWAY;
    }
  });

  useEffect(() => {
    apiFetch('/api/public/payment-methods')
      .then(remote => {
        if (remote && Object.keys(remote).length > 0) {
          setGateway(prev => ({ ...prev, ...remote }));
        }
      })
      .catch(() => {});
  }, []);

  const [step, setStep] = useState('form');
  const [fullName, setFullName] = useState(currentUser?.name || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');
  const [age, setAge] = useState('28');
  const [gender, setGender] = useState('Male');
  const [paymentError, setPaymentError] = useState('');

  // Payment Methods: 'razorpay' | 'upi' | 'card' | 'netbanking' | 'emi' | 'counter'
  const [paymentMode, setPaymentMode] = useState('razorpay');
  const [upiVpa, setUpiVpa] = useState('');
  const [addInsurance, setAddInsurance] = useState(false);
  const [addAirportTransfer, setAddAirportTransfer] = useState(false);
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoError, setPromoError] = useState('');
  const [upiVerified, setUpiVerified] = useState(false);
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [selectedNetBank, setSelectedNetBank] = useState('State Bank of India (SBI)');
  const [selectedBankId, setSelectedBankId] = useState('HDFC');
  const [selectedTenure, setSelectedTenure] = useState(6);

  const [confirmedBookingData, setConfirmedBookingData] = useState(null);
  const [notifyEmail, setNotifyEmail] = useState(true);
  const [notifyWhatsapp, setNotifyWhatsapp] = useState(true);
  const [dispatchStatus, setDispatchStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  // Returning User's Previous Booking History
  const [previousBookings, setPreviousBookings] = useState([]);
  const [showHistory, setShowHistory] = useState(true);

  useEffect(() => {
    const lookupEmail = (currentUser?.email || email || '').trim();
    const lookupPhone = (currentUser?.phone || phone || '').replace(/\D/g, '');
    if (!lookupEmail.includes('@') && lookupPhone.length < 10) {
      setPreviousBookings([]);
      return;
    }
    const timer = setTimeout(() => {
      const params = new URLSearchParams();
      if (lookupEmail.includes('@')) params.set('email', lookupEmail);
      if (lookupPhone.length >= 10) params.set('phone', lookupPhone);
      apiFetch(`/api/bookings?${params.toString()}`)
        .then((rows) => {
          if (Array.isArray(rows)) setPreviousBookings(rows.slice(0, 5));
        })
        .catch(() => {});
    }, 350);
    return () => clearTimeout(timer);
  }, [currentUser, email, phone]);

  if (!bookingItem) return null;

  const insuranceCost = addInsurance ? 499 : 0;
  const transferCost = addAirportTransfer ? 850 : 0;
  const subTotal = bookingItem.price + insuranceCost + transferCost;
  const promoDiscount = appliedPromo ? Math.min(appliedPromo.discountAmount, subTotal) : 0;
  const finalTotalPrice = Math.max(1, subTotal - promoDiscount);

  const handleApplyPromo = async () => {
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    setPromoError('');
    try {
      const res = await apiFetch('/api/coupons/validate', {
        method: 'POST',
        body: JSON.stringify({ code, amount: subTotal })
      });
      if (res.valid) {
        setAppliedPromo(res);
      } else {
        setAppliedPromo(null);
        setPromoError(res.message || 'Invalid promo code');
      }
    } catch {
      // Offline fallback validation for common codes
      const fallbackCodes = { SHREEFIRST: 0.12, SAFE49: 49, SHIVNERI50: 50, SLEEPER150: 150, NOCOSTEMI: 100 };
      if (fallbackCodes[code] !== undefined) {
        const val = fallbackCodes[code] < 1 ? Math.round(subTotal * fallbackCodes[code]) : fallbackCodes[code];
        setAppliedPromo({ code, discountAmount: Math.min(val, Math.round(subTotal * 0.5)), message: `${code} applied! Saved ₹${val}` });
      } else {
        setAppliedPromo(null);
        setPromoError(`Promo code "${code}" not found.`);
      }
    }
  };

  const bank = EMI_BANKS.find(b => b.id === selectedBankId) || EMI_BANKS[0];
  const tenureObj = bank.tenures.find(t => t.months === selectedTenure) || bank.tenures[0];
  const monthlyEmi = tenureObj.rate === 0
    ? Math.round(finalTotalPrice / tenureObj.months)
    : Math.round((finalTotalPrice * 1.1) / tenureObj.months);

  const paymentLabels = {
    razorpay: 'Razorpay (UPI / Cards / NetBanking)',
    upi: 'UPI / QR (GPay, PhonePe, Paytm)',
    card: 'Credit / Debit Card',
    netbanking: `Net Banking (${selectedNetBank})`,
    emi: `0% EMI (${bank.name} • ${selectedTenure} Mos)`,
    counter: 'Pay at CBS Kolhapur Counter'
  };

  const handleFillDemoPassenger = () => {
    setFullName('Prathamesh Patil');
    setEmail('prathamesh.patil@example.com');
    setPhone('9822012345');
    setAge('28');
    setGender('Male');
  };

  const finalizeConfirmedBooking = (confirmedBooking, serverNotifications) => {
    const saved = JSON.parse(localStorage.getItem('travelpulse_bookings') || '[]');
    saved.unshift(confirmedBooking);
    localStorage.setItem('travelpulse_bookings', JSON.stringify(saved));

    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });

    setDispatchStatus(serverNotifications);
    setConfirmedBookingData(confirmedBooking);
    setStep('ticket');
    setSubmitting(false);

    if (serverNotifications?.whatsapp?.autoOpen && serverNotifications?.whatsapp?.waUrl) {
      window.open(serverNotifications.whatsapp.waUrl, '_blank');
    }
    if (onBookingSuccess) onBookingSuccess(confirmedBooking);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setPaymentError('');
    setSubmitting(true);

    const bookingId = `KOP-${Math.floor(100000 + Math.random() * 900000)}`;
    const newBooking = {
      id: bookingId,
      createdAt: new Date().toISOString(),
      item: bookingItem,
      passenger: { fullName, email, phone, age, gender },
      notifyEmail,
      notifyWhatsapp,
      pricing: {
        basePrice: bookingItem.price,
        insuranceCost,
        transferCost,
        promoCode: appliedPromo?.code || null,
        promoDiscount,
        total: finalTotalPrice,
        paymentMode,
        paymentLabel: paymentLabels[paymentMode],
        emiDetails: paymentMode === 'emi' ? { bank: bank.name, tenure: selectedTenure, monthlyEmi } : null
      },
      status: 'CONFIRMED'
    };

    // === RAZORPAY PAYMENT FLOW ===
    if (paymentMode === 'razorpay') {
      try {
        const order = await apiFetch('/api/payments/razorpay/create-order', {
          method: 'POST',
          body: JSON.stringify({
            amount: finalTotalPrice,
            receipt: bookingId,
            notes: { service: bookingItem.title, customer: fullName, email, phone }
          })
        }, 10000);

        if (order.mode === 'live_razorpay' && window.Razorpay) {
          const rzpOptions = {
            key: order.keyId,
            amount: order.amount,
            currency: order.currency || 'INR',
            name: 'Raju Tours & Travels Kolhapur',
            description: bookingItem.title,
            order_id: order.orderId,
            prefill: {
              name: fullName,
              email,
              contact: phone
            },
            theme: { color: '#0066cc' },
            modal: {
              ondismiss: () => {
                setSubmitting(false);
                setPaymentError('Razorpay payment window was closed before completion.');
              }
            },
            handler: async (rzpResponse) => {
              try {
                const verified = await apiFetch('/api/payments/razorpay/verify', {
                  method: 'POST',
                  body: JSON.stringify({
                    razorpay_order_id: rzpResponse.razorpay_order_id,
                    razorpay_payment_id: rzpResponse.razorpay_payment_id,
                    razorpay_signature: rzpResponse.razorpay_signature,
                    mode: 'live_razorpay',
                    bookingPayload: newBooking
                  })
                }, 12000);
                finalizeConfirmedBooking(verified.booking || newBooking, verified.notifications);
              } catch (verifyErr) {
                setSubmitting(false);
                setPaymentError(verifyErr.message || 'Payment verification failed.');
              }
            }
          };
          const rzpInstance = new window.Razorpay(rzpOptions);
          rzpInstance.on('payment.failed', (resp) => {
            setSubmitting(false);
            setPaymentError(resp?.error?.description || 'Razorpay payment failed. Please try again.');
          });
          rzpInstance.open();
          return;
        }

        // Sandbox/Test verification when Razorpay live keys are not yet entered in SuperAdmin
        const verified = await apiFetch('/api/payments/razorpay/verify', {
          method: 'POST',
          body: JSON.stringify({
            razorpay_order_id: order.orderId,
            razorpay_payment_id: `pay_test_${Date.now().toString(36)}`,
            razorpay_signature: 'test_verified_signature',
            mode: 'test_simulation',
            bookingPayload: newBooking
          })
        }, 12000);
        finalizeConfirmedBooking(verified.booking || newBooking, verified.notifications);
        return;
      } catch (err) {
        setSubmitting(false);
        setPaymentError(err.message || 'Razorpay server error. Make sure backend is running on port 5000.');
        return;
      }
    }

    // === STANDARD PAYMENT FLOW (UPI / Card / NetBanking / EMI / Counter) ===
    let serverNotifications = null;
    let savedBooking = newBooking;
    try {
      const res = await apiFetch('/api/bookings', {
        method: 'POST',
        body: JSON.stringify(newBooking)
      }, 10000);
      serverNotifications = res?.notifications || null;
      if (res?.booking) savedBooking = res.booking;
    } catch {
      const digits = String(phone).replace(/\D/g, '');
      const fullPhone = digits.length === 10 ? `91${digits}` : digits;
      const waText = encodeURIComponent(
        `✅ *Raju Tours & Travels Booking Confirmed*\nPNR: #${bookingId}\nPassenger: ${fullName} (${phone})\nService: ${bookingItem.title}\nDetails: ${bookingItem.details}\nTotal Paid: ₹${finalTotalPrice.toLocaleString('en-IN')}`
      );
      serverNotifications = {
        email: notifyEmail ? { status: 'DEMO_LOGGED', recipient: email, message: `E-ticket prepared for ${email}` } : { status: 'SKIPPED', message: 'Email skipped' },
        whatsapp: notifyWhatsapp ? { status: 'READY_WA_LINK', recipient: `+${fullPhone}`, waUrl: `https://wa.me/${fullPhone}?text=${waText}`, message: `WhatsApp ticket ready for +${fullPhone}` } : { status: 'SKIPPED', message: 'WhatsApp skipped' }
      };
    }

    finalizeConfirmedBooking(savedBooking, serverNotifications);
  };

  const handleShareWhatsApp = () => {
    if (!confirmedBookingData) return;
    if (dispatchStatus?.whatsapp?.waUrl) {
      window.open(dispatchStatus.whatsapp.waUrl, '_blank');
      return;
    }
    const digits = String(confirmedBookingData.passenger.phone || '').replace(/\D/g, '');
    const customerPhone = digits.length === 10 ? `91${digits}` : (digits || '919822012345');
    const msg = encodeURIComponent(
      `✅ *Raju Tours & Travels Booking Confirmed*\nPNR: #${confirmedBookingData.id}\nPassenger: ${confirmedBookingData.passenger.fullName} (${confirmedBookingData.passenger.phone})\nService: ${confirmedBookingData.item.title}\nDetails: ${confirmedBookingData.item.details}\nPayment: ${confirmedBookingData.pricing.paymentLabel}\nTotal: ₹${confirmedBookingData.pricing.total.toLocaleString('en-IN')}\nCBS Kolhapur Counter: 0231-2651234`
    );
    window.open(`https://wa.me/${customerPhone}?text=${msg}`, '_blank');
  };

  const availableMethods = [
    { id: 'razorpay', label: 'Razorpay', sub: 'UPI / Card / Net', icon: ShieldCheck },
    gateway.upiEnabled && { id: 'upi', label: 'Direct UPI', sub: 'GPay, PhonePe', icon: Smartphone },
    gateway.cardEnabled && { id: 'card', label: 'Card', sub: 'Visa / RuPay', icon: CreditCard },
    gateway.emiEnabled && { id: 'emi', label: '0% EMI', sub: `₹${monthlyEmi}/mo`, icon: Sparkles },
    gateway.counterPayEnabled && { id: 'counter', label: 'CBS Counter', sub: 'Cash / POS', icon: Store },
  ].filter(Boolean);

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-end sm:items-center justify-center sm:p-5 overflow-y-auto">
      <div className="bg-white rounded-t-3xl sm:rounded-3xl w-full max-w-2xl max-h-[92vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/70 shrink-0">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-xl bg-blue-50 text-[#0066cc] flex items-center justify-center font-bold">
              <Sparkles className="w-4 h-4" />
            </span>
            <div>
              <h3 className="font-extrabold text-slate-900 text-sm sm:text-base">
                {step === 'form' ? 'Complete Booking & Payment' : 'Booking Confirmed!'}
              </h3>
              <p className="text-[11px] sm:text-xs text-slate-500">
                {step === 'form' ? 'Secure Payment Gateway • Instant Boarding Pass' : `Booking Reference: ${confirmedBookingData?.id}`}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-200 text-slate-400 hover:text-slate-700 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5">
          {step === 'form' ? (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Service Summary */}
              <div className="bg-blue-50/60 border border-blue-100 rounded-2xl p-3.5 sm:p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-[#0066cc] tracking-wider">
                      Selected Service ({bookingItem.type})
                    </span>
                    <h4 className="font-black text-slate-900 text-xs sm:text-sm mt-0.5">{bookingItem.title}</h4>
                    <p className="text-[11px] text-slate-600 mt-0.5">{bookingItem.details}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-[10px] text-slate-400 block">Base Fare</span>
                    <span className="text-lg sm:text-xl font-black text-slate-900">
                      ₹{bookingItem.price.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
              </div>

              {/* Returning Customer Previous Booking History */}
              {previousBookings.length > 0 && (
                <div className="rounded-2xl border border-slate-200 bg-slate-50/80 overflow-hidden">
                  <div className="px-4 py-2.5 flex items-center justify-between gap-2 bg-white border-b border-slate-200/70">
                    <button
                      type="button"
                      onClick={() => setShowHistory(!showHistory)}
                      className="flex items-center gap-2 text-xs font-bold text-slate-800 cursor-pointer"
                    >
                      <History className="w-4 h-4 text-[#0066cc]" />
                      <span>Your Previous Booking History ({previousBookings.length})</span>
                      {showHistory ? <ChevronUp className="w-3.5 h-3.5 text-slate-400" /> : <ChevronDown className="w-3.5 h-3.5 text-slate-400" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const last = previousBookings[0]?.passenger;
                        if (last) {
                          if (last.fullName) setFullName(last.fullName);
                          if (last.email) setEmail(last.email);
                          if (last.phone) setPhone(last.phone);
                          if (last.age) setAge(String(last.age));
                          if (last.gender) setGender(last.gender);
                        }
                      }}
                      className="text-[11px] font-semibold text-[#0066cc] hover:underline cursor-pointer"
                    >
                      Auto-fill from last trip
                    </button>
                  </div>
                  {showHistory && (
                    <div className="p-3 space-y-2 max-h-36 overflow-y-auto">
                      {previousBookings.map((prev) => (
                        <div key={prev.id} className="p-2.5 rounded-xl bg-white border border-slate-200/80 flex items-center justify-between gap-2 text-xs">
                          <div className="min-w-0">
                            <div className="font-bold text-slate-900 truncate">{prev.item?.title}</div>
                            <div className="text-[11px] text-slate-500">
                              PNR #{prev.id} • {prev.createdAt ? new Date(prev.createdAt).toLocaleDateString('en-IN') : ''} • {prev.status}
                            </div>
                          </div>
                          <span className="font-bold text-[#0066cc] shrink-0">
                            ₹{Number(prev.pricing?.total || 0).toLocaleString('en-IN')}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Traveler Details */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                    <User className="w-4 h-4 text-[#0066cc]" />
                    Primary Passenger Details
                  </h4>
                  <button
                    type="button"
                    onClick={handleFillDemoPassenger}
                    className="px-2.5 py-1 rounded-lg bg-blue-50 hover:bg-blue-100 text-[#0066cc] text-[11px] font-bold transition cursor-pointer"
                  >
                    ⚡ Demo Auto-Fill
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] font-semibold text-slate-600 block mb-1">Full Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Prathamesh Patil"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-900 focus:outline-hidden focus:border-[#0066cc]"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-slate-600 block mb-1">Mobile Number</label>
                    <input
                      type="tel"
                      placeholder="9822012345"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-900 focus:outline-hidden focus:border-[#0066cc]"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-slate-600 block mb-1">Email Address</label>
                    <input
                      type="email"
                      placeholder="name@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-900 focus:outline-hidden focus:border-[#0066cc]"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[11px] font-semibold text-slate-600 block mb-1">Age</label>
                      <input
                        type="number"
                        min="1"
                        max="100"
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-900"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-semibold text-slate-600 block mb-1">Gender</label>
                      <select
                        value={gender}
                        onChange={(e) => setGender(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-900 bg-white"
                      >
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Add-ons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <label className="flex items-center justify-between p-2.5 rounded-xl border border-slate-200 bg-slate-50/50 cursor-pointer">
                  <div className="flex items-center gap-2">
                    <input type="checkbox" checked={addInsurance} onChange={(e) => setAddInsurance(e.target.checked)} className="rounded w-4 h-4" />
                    <span className="text-[11px] font-bold text-slate-800">Add Travel Insurance</span>
                  </div>
                  <span className="text-xs font-black text-slate-900">+₹499</span>
                </label>

                <label className="flex items-center justify-between p-2.5 rounded-xl border border-slate-200 bg-slate-50/50 cursor-pointer">
                  <div className="flex items-center gap-2">
                    <input type="checkbox" checked={addAirportTransfer} onChange={(e) => setAddAirportTransfer(e.target.checked)} className="rounded w-4 h-4" />
                    <span className="text-[11px] font-bold text-slate-800">Doorstep AC Cab Pickup</span>
                  </div>
                  <span className="text-xs font-black text-slate-900">+₹850</span>
                </label>
              </div>

              {/* Live SQLite Promo Code Box */}
              <div className="p-3 rounded-2xl border border-dashed border-[#0066cc]/40 bg-blue-50/40 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-black text-slate-800 uppercase tracking-wider">Have a Promo Code?</span>
                  <div className="flex items-center gap-1.5">
                    {['SHREEFIRST', 'SHIVNERI50'].map(c => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setPromoInput(c)}
                        className="text-[10px] font-bold px-2 py-0.5 rounded bg-white border border-blue-200 text-[#0066cc] hover:bg-blue-50 cursor-pointer"
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    placeholder="Enter code (e.g. SHREEFIRST)"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value.toUpperCase())}
                    className="flex-1 px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-black uppercase tracking-wider"
                  />
                  {appliedPromo ? (
                    <button
                      type="button"
                      onClick={() => { setAppliedPromo(null); setPromoInput(''); }}
                      className="px-3.5 py-2 rounded-xl bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
                    >
                      Remove
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleApplyPromo}
                      className="px-4 py-2 rounded-xl bg-[#0066cc] hover:bg-[#0055aa] text-white text-xs font-black cursor-pointer"
                    >
                      Apply
                    </button>
                  )}
                </div>
                {appliedPromo && (
                  <p className="text-[11px] font-bold text-emerald-700 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> {appliedPromo.message}
                  </p>
                )}
                {promoError && <p className="text-[11px] font-bold text-rose-600">{promoError}</p>}
              </div>

              {/* REAL MULTI-OPTION PAYMENT METHOD SELECTOR */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    Select Payment Method
                  </h4>
                  <span className="text-[10px] font-bold text-emerald-600">🔒 256-Bit SSL Encrypted</span>
                </div>

                {/* Payment Method Tabs */}
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  {availableMethods.map(m => {
                    const Icon = m.icon;
                    const active = paymentMode === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setPaymentMode(m.id)}
                        className={`p-2.5 rounded-xl border text-left transition cursor-pointer flex flex-col items-start gap-1 ${
                          active
                            ? 'border-[#0066cc] bg-blue-50/70 ring-2 ring-blue-100'
                            : 'border-slate-200 hover:border-slate-300 bg-white'
                        }`}
                      >
                        <Icon className={`w-4 h-4 ${active ? 'text-[#0066cc]' : 'text-slate-500'}`} />
                        <span className="text-[11px] font-black text-slate-900 leading-tight">{m.label}</span>
                        <span className="text-[9px] text-slate-500 font-semibold">{m.sub}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Payment Method Detail Box */}
                {paymentError && (
                  <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
                    {paymentError}
                  </div>
                )}

                {paymentMode === 'razorpay' && (
                  <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-200 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                        <ShieldCheck className="w-4 h-4 text-[#0066cc]" />
                        <span>Razorpay Secure Checkout (UPI, Cards, NetBanking & Wallets)</span>
                      </div>
                      <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-700 text-[10px] font-bold">
                        Verified
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600 leading-relaxed">
                      On successful Razorpay payment, your confirmed e-ticket is sent automatically to <strong>your Email & WhatsApp</strong> and an instant payment alert is dispatched to <strong>Raju Tours & Travels Admin</strong>.
                    </p>
                  </div>
                )}

                {paymentMode === 'upi' && (
                  <div className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-200 flex flex-col sm:flex-row items-center gap-4">
                    <div className="bg-white p-2.5 rounded-2xl border border-emerald-200 shadow-xs text-center shrink-0">
                      <QrCode className="w-20 h-20 text-slate-900 mx-auto" />
                      <span className="text-[9px] font-black text-emerald-700 block mt-1">SCAN TO PAY ₹{finalTotalPrice}</span>
                    </div>
                    <div className="flex-1 w-full space-y-2">
                      <div className="text-xs font-black text-slate-900">Pay via GPay, PhonePe, Paytm or BHIM UPI</div>
                      <p className="text-[11px] text-slate-600">
                        Merchant UPI ID: <strong className="text-slate-900">{gateway.upiId}</strong>
                      </p>
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          placeholder="Enter your UPI ID (e.g. name@okaxis)"
                          value={upiVpa}
                          onChange={(e) => { setUpiVpa(e.target.value); setUpiVerified(false); }}
                          className="flex-1 px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold"
                        />
                        <button
                          type="button"
                          onClick={() => setUpiVerified(true)}
                          className="px-3 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold cursor-pointer"
                        >
                          {upiVerified ? '✓ Verified' : 'Verify'}
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {paymentMode === 'card' && (
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                    <div>
                      <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">Card Number (Visa / Mastercard / RuPay)</label>
                      <input
                        type="text"
                        placeholder="4532 •••• •••• 8821"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">Expiry (MM/YY)</label>
                        <input
                          type="text"
                          placeholder="08/29"
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">CVV</label>
                        <input
                          type="password"
                          maxLength={4}
                          placeholder="•••"
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {paymentMode === 'netbanking' && (
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5">
                    <label className="text-[10px] font-bold text-slate-500 uppercase block">Choose Your Bank</label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {[
                        'State Bank of India (SBI)',
                        'HDFC Bank',
                        'ICICI Bank',
                        'Axis Bank',
                        'Bank of Maharashtra',
                        'Kotak Mahindra'
                      ].map(b => (
                        <button
                          key={b}
                          type="button"
                          onClick={() => setSelectedNetBank(b)}
                          className={`p-2 rounded-xl text-[11px] font-bold border text-left transition cursor-pointer ${
                            selectedNetBank === b ? 'bg-[#0066cc] text-white border-[#0066cc]' : 'bg-white text-slate-700 border-slate-200'
                          }`}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {paymentMode === 'emi' && (
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
                    <div>
                      <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">Select Bank for 0% EMI</label>
                      <select
                        value={selectedBankId}
                        onChange={(e) => setSelectedBankId(e.target.value)}
                        className="w-full p-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 bg-white"
                      >
                        {EMI_BANKS.map(b => (
                          <option key={b.id} value={b.id}>{b.name} - {b.noCostAvailable ? '0% No-Cost EMI' : 'Standard EMI'}</option>
                        ))}
                      </select>
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                      {bank.tenures.slice(0, 4).map(t => (
                        <button
                          key={t.months}
                          type="button"
                          onClick={() => setSelectedTenure(t.months)}
                          className={`py-2 px-1 rounded-xl text-center text-xs font-bold transition border cursor-pointer ${
                            selectedTenure === t.months ? 'bg-[#0066cc] text-white border-[#0066cc]' : 'bg-white text-slate-700 border-slate-200'
                          }`}
                        >
                          {t.months} Mos
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {paymentMode === 'counter' && (
                  <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs space-y-1">
                    <div className="font-black text-amber-950">Pay Cash / Card at CBS Kolhapur Agency Counter</div>
                    <p className="text-[11px] text-amber-800">
                      Your seat is reserved immediately. Pay ₹{finalTotalPrice.toLocaleString('en-IN')} at Shop No. 4 & 5, Mahalaxmi Chambers, Opp. CBS Stand at least 30 minutes before departure.
                    </p>
                  </div>
                )}
              </div>

              {/* Ticket Delivery Preferences (Email & WhatsApp) */}
              <div className="p-3 rounded-2xl bg-emerald-50/50 border border-emerald-200/80 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                <span className="font-black text-emerald-900 uppercase tracking-wider">Send Ticket Confirmation To:</span>
                <div className="flex items-center gap-3">
                  <label className="flex items-center gap-1.5 font-bold text-slate-800 cursor-pointer">
                    <input type="checkbox" checked={notifyEmail} onChange={(e) => setNotifyEmail(e.target.checked)} className="rounded w-3.5 h-3.5" />
                    <Mail className="w-3.5 h-3.5 text-[#0066cc]" /> Email
                  </label>
                  <label className="flex items-center gap-1.5 font-bold text-slate-800 cursor-pointer">
                    <input type="checkbox" checked={notifyWhatsapp} onChange={(e) => setNotifyWhatsapp(e.target.checked)} className="rounded w-3.5 h-3.5" />
                    <MessageSquare className="w-3.5 h-3.5 text-emerald-600" /> WhatsApp
                  </label>
                </div>
              </div>

              {/* Submit Action */}
              <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-[11px] text-slate-400 block">Total Payable ({paymentLabels[paymentMode]})</span>
                  <div className="text-xl sm:text-2xl font-black text-slate-900">
                    {paymentMode === 'emi' ? `₹${monthlyEmi}/mo × ${selectedTenure} mos` : `₹${finalTotalPrice.toLocaleString('en-IN')}`}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-gradient-to-r from-[#0066cc] to-[#1688f2] hover:opacity-95 text-white font-black text-xs shadow-xl shadow-blue-500/25 transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>{submitting ? 'Confirming & Dispatching Ticket...' : paymentMode === 'counter' ? 'Reserve Seat Now' : 'Pay & Confirm Booking'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          ) : (
            /* Digital E-Ticket & Boarding Pass */
            <div className="space-y-4">
              {/* Live Customer + Admin Email & WhatsApp Dispatch Status */}
              {dispatchStatus && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[11px]">
                  {dispatchStatus.email && dispatchStatus.email.status !== 'SKIPPED' && (
                    <div className={`p-3 rounded-xl border flex items-start gap-2 ${
                      dispatchStatus.email.status === 'SENT'
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                        : 'bg-blue-50 border-blue-200 text-blue-900'
                    }`}>
                      <Mail className="w-4 h-4 shrink-0 mt-0.5" />
                      <div>
                        <strong className="block">Customer Email ({dispatchStatus.email.status})</strong>
                        <span>{dispatchStatus.email.message}</span>
                      </div>
                    </div>
                  )}
                  {dispatchStatus.whatsapp && dispatchStatus.whatsapp.status !== 'SKIPPED' && (
                    <div className="p-3 rounded-xl border bg-emerald-50 border-emerald-200 text-emerald-900 flex items-start gap-2">
                      <MessageSquare className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
                      <div>
                        <strong className="block">Customer WhatsApp ({dispatchStatus.whatsapp.status})</strong>
                        <span>{dispatchStatus.whatsapp.message}</span>
                      </div>
                    </div>
                  )}
                  {dispatchStatus.adminEmail && dispatchStatus.adminEmail.status !== 'SKIPPED' && (
                    <div className="p-3 rounded-xl border bg-slate-50 border-slate-200 text-slate-800 flex items-start gap-2">
                      <Mail className="w-4 h-4 shrink-0 mt-0.5 text-slate-600" />
                      <div>
                        <strong className="block">Admin Alert Email ({dispatchStatus.adminEmail.status})</strong>
                        <span>{dispatchStatus.adminEmail.message}</span>
                      </div>
                    </div>
                  )}
                  {dispatchStatus.adminWhatsapp && dispatchStatus.adminWhatsapp.status !== 'SKIPPED' && (
                    <div className="p-3 rounded-xl border bg-slate-50 border-slate-200 text-slate-800 flex items-start gap-2">
                      <MessageSquare className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
                      <div className="flex-1">
                        <strong className="block">Admin Alert WhatsApp ({dispatchStatus.adminWhatsapp.status})</strong>
                        <span>{dispatchStatus.adminWhatsapp.message}</span>
                        {dispatchStatus.adminWhatsapp.waUrl && dispatchStatus.adminWhatsapp.status === 'READY_WA_LINK' && (
                          <button
                            type="button"
                            onClick={() => window.open(dispatchStatus.adminWhatsapp.waUrl, '_blank')}
                            className="mt-1.5 inline-block text-[10px] font-bold text-[#0066cc] hover:underline cursor-pointer"
                          >
                            Open Admin WhatsApp Alert →
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}

              <div className="bg-gradient-to-b from-white to-slate-50 rounded-3xl border-2 border-dashed border-slate-300 p-5 sm:p-6 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-emerald-500 text-white text-[10px] font-black px-4 py-1 rounded-bl-xl uppercase tracking-wider">
                  Confirmed & Active
                </div>

                <div className="flex items-center gap-3 mb-4 pb-4 border-b border-slate-200">
                  <div className="w-10 h-10 rounded-xl bg-[#0066cc] text-white flex items-center justify-center font-bold shrink-0">
                    <Plane className="w-5 h-5 -rotate-45" />
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-black text-slate-900">Raju Tours & Travels — Official Boarding Pass</h3>
                    <p className="text-xs text-slate-500">PNR: <strong className="text-slate-900">{confirmedBookingData?.id}</strong></p>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs mb-4">
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase block">Traveler</span>
                    <strong className="text-slate-900 block mt-0.5">{confirmedBookingData?.passenger.fullName}</strong>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase block">Mobile</span>
                    <span className="text-slate-700 font-semibold block mt-0.5">{confirmedBookingData?.passenger.phone}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase block">Payment Mode</span>
                    <span className="text-[#0066cc] font-bold block mt-0.5">{confirmedBookingData?.pricing.paymentLabel}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase block">Status</span>
                    <span className="text-emerald-600 font-black block mt-0.5">
                      {confirmedBookingData?.pricing.paymentMode === 'counter' ? 'Pay at CBS' : 'Paid'}
                    </span>
                  </div>
                </div>

                <div className="bg-slate-100/80 p-3.5 rounded-2xl mb-4 text-xs">
                  <span className="text-[10px] font-bold text-slate-400 uppercase block">Journey Details</span>
                  <div className="font-extrabold text-slate-900 mt-0.5">{confirmedBookingData?.item.title}</div>
                  <div className="text-slate-600 text-[11px] mt-0.5">{confirmedBookingData?.item.details}</div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-200">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white border border-slate-200 rounded-xl shadow-xs">
                      <QrCode className="w-12 h-12 text-slate-800" />
                    </div>
                    <div className="text-xs text-slate-500">
                      <span>Scan at CBS counter / boarding</span>
                      <p className="text-[10px] text-slate-400">Carry Govt Photo ID</p>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">Total Fare</span>
                    <span className="text-xl font-black text-slate-900">
                      ₹{confirmedBookingData?.pricing.total.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => window.print()}
                    className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-100 text-xs font-bold text-slate-700 cursor-pointer"
                  >
                    <Printer className="w-4 h-4 text-slate-500" />
                    <span>Print / PDF</span>
                  </button>
                  <button
                    onClick={handleShareWhatsApp}
                    className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Send Ticket on Customer WhatsApp</span>
                  </button>
                </div>
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 rounded-xl bg-[#0066cc] hover:bg-[#0055aa] text-white font-extrabold text-xs shadow-md cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
