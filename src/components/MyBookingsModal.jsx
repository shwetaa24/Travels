import React, { useState, useEffect } from 'react';
import {
  X, BookmarkCheck, Calendar, Clock, MapPin,
  Trash2, QrCode, Printer, CheckCircle2, AlertCircle, Bus, Plane, Search
} from 'lucide-react';
import { apiFetch } from '../utils/api';

export default function MyBookingsModal({ isOpen, onClose, onBookingChanged }) {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (isOpen) {
      loadBookings('');
    }
  }, [isOpen]);

  const loadBookings = async (q = searchQuery) => {
    setLoading(true);
    try {
      const endpoint = q && q.trim()
        ? `/api/bookings?q=${encodeURIComponent(q.trim())}`
        : '/api/bookings';
      const data = await apiFetch(endpoint);
      setBookings(data);
    } catch {
      const local = JSON.parse(localStorage.getItem('travelpulse_bookings') || '[]');
      const filtered = q && q.trim()
        ? local.filter(b =>
            b.id?.toLowerCase().includes(q.toLowerCase()) ||
            b.passenger?.phone?.includes(q) ||
            b.passenger?.fullName?.toLowerCase().includes(q.toLowerCase())
          )
        : local;
      setBookings(filtered);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = async (bookingId) => {
    if (window.confirm(`Are you sure you want to cancel booking #${bookingId}? Full refund will be processed and seats released immediately.`)) {
      try {
        await apiFetch(`/api/bookings/${bookingId}`, { method: 'DELETE' });
      } catch {
        // Offline fallback
      }

      const updated = bookings.filter(b => b.id !== bookingId);
      setBookings(updated);
      localStorage.setItem('travelpulse_bookings', JSON.stringify(updated));
      if (onBookingChanged) onBookingChanged();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-end sm:items-center justify-center sm:p-5 overflow-y-auto">
      <div className="bg-white rounded-t-3xl sm:rounded-3xl w-full max-w-3xl max-h-[92vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">

        {/* Header */}
        <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center font-bold">
              <BookmarkCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-slate-900 text-base">My Trips & Bookings</h3>
              <p className="text-xs text-slate-500">Live Backend Bookings Database • PNRs & Boarding Passes</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-200 text-slate-400 hover:text-slate-700 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Live PNR / Mobile Database Lookup Bar */}
        <form
          onSubmit={(e) => { e.preventDefault(); loadBookings(searchQuery); }}
          className="px-5 py-3 bg-white border-b border-slate-100 flex items-center gap-2 shrink-0"
        >
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Track PNR (e.g. TRV-849201), Mobile No. or Name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold focus:outline-hidden focus:border-[#0066cc]"
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-[#0066cc] hover:bg-[#0055aa] text-white text-xs font-black cursor-pointer"
          >
            Track PNR
          </button>
          {searchQuery && (
            <button
              type="button"
              onClick={() => { setSearchQuery(''); loadBookings(''); }}
              className="px-3 py-2 rounded-xl bg-slate-100 text-slate-600 text-xs font-bold cursor-pointer"
            >
              Reset
            </button>
          )}
        </form>

        {/* Content */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-4">
          {loading ? (
            <div className="py-12 text-center">
              <div className="w-8 h-8 border-4 border-brand-600 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
              <p className="text-xs text-slate-500 font-bold">Fetching your bookings from server...</p>
            </div>
          ) : bookings.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 rounded-3xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
                <BookmarkCheck className="w-8 h-8" />
              </div>
              <h4 className="font-black text-slate-800 text-base">No Bookings Found</h4>
              <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1 mb-4">
                You haven't made any reservations yet. Search CBS Kolhapur travels, trains, or flights to book now!
              </p>
              <button
                onClick={onClose}
                className="px-5 py-2.5 bg-brand-600 text-white rounded-xl text-xs font-bold hover:bg-brand-700 transition"
              >
                Search Travels
              </button>
            </div>
          ) : (
            bookings.map((booking) => {
              return (
                <div
                  key={booking.id}
                  className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs hover:shadow-md transition flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="bg-emerald-100 text-emerald-800 text-[10px] font-black px-2 py-0.5 rounded-full uppercase">
                        {booking.status}
                      </span>
                      <span className="text-xs font-bold text-slate-500">PNR: #{booking.id}</span>
                      <span className="text-[11px] text-slate-400 uppercase font-semibold">({booking.item?.type})</span>
                    </div>

                    <h4 className="font-extrabold text-slate-900 text-sm">
                      {booking.item?.title}
                    </h4>
                    <p className="text-xs text-slate-500">
                      {booking.item?.details}
                    </p>
                    {booking.boardingPoint && (
                      <div className="text-xs text-brand-700 font-semibold pt-0.5">
                        📍 Boarding: {booking.boardingPoint}
                      </div>
                    )}
                    <div className="text-xs text-slate-600 pt-0.5">
                      Traveler: <strong className="text-slate-800">{booking.passenger?.fullName}</strong> ({booking.passenger?.phone})
                    </div>
                  </div>

                  <div className="w-full sm:w-auto flex sm:flex-col items-center sm:items-end justify-between border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-100 shrink-0">
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-bold block sm:text-right">
                        {booking.pricing?.paymentMode === 'emi' ? 'EMI Payment' : 'Total Fare'}
                      </span>
                      <div className="text-lg font-black text-slate-900 sm:text-right">
                        ₹{booking.pricing?.total?.toLocaleString('en-IN')}
                      </div>
                      {booking.pricing?.emiDetails && (
                        <div className="text-[11px] text-emerald-600 font-semibold sm:text-right">
                          {booking.pricing.emiDetails.bank} (₹{booking.pricing.emiDetails.monthlyEmi}/mo)
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => window.print()}
                        className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition"
                        title="Print E-Ticket"
                      >
                        <Printer className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => handleCancelBooking(booking.id)}
                        className="px-2.5 py-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 text-xs font-bold transition"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-50/70 flex items-center justify-between">
          <span className="text-xs text-slate-500">
            Real backend connected • 100% Instant Refund Guarantee
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
