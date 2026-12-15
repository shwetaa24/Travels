import React, { useState, useEffect } from 'react';
import {
  X, BookmarkCheck, Printer, Search, RotateCcw, User, Calendar, History
} from 'lucide-react';
import { apiFetch } from '../utils/api';

export default function MyBookingsModal({ isOpen, currentUser, onOpenAuth, onBookAgain, onClose, onBookingChanged }) {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [hasSearched, setHasSearched] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setSearchQuery('');
    setHasSearched(false);
    if (currentUser?.email || currentUser?.phone) {
      loadBookings('');
    } else {
      setBookings([]);
      setLoading(false);
    }
  }, [isOpen, currentUser]);

  const loadBookings = async (q = searchQuery) => {
    const cleanQ = String(q || '').trim();
    const userEmail = currentUser?.email || '';
    const userPhone = currentUser?.phone || '';

    // Guests must enter PNR, email, or phone (never expose other users' private history)
    if (!userEmail && !userPhone && !cleanQ) {
      setBookings([]);
      setHasSearched(false);
      return;
    }

    setLoading(true);
    setHasSearched(true);
    try {
      const params = new URLSearchParams();
      if (userEmail) params.set('email', userEmail);
      if (userPhone) params.set('phone', userPhone);
      if (cleanQ) params.set('q', cleanQ);

      const data = await apiFetch(`/api/bookings?${params.toString()}`);
      setBookings(Array.isArray(data) ? data : []);
    } catch {
      const local = JSON.parse(localStorage.getItem('travelpulse_bookings') || '[]');
      const filtered = local.filter((b) => {
        const matchesUser =
          (userEmail && b.passenger?.email?.toLowerCase() === userEmail.toLowerCase()) ||
          (userPhone && b.passenger?.phone?.includes(userPhone.slice(-10)));
        const matchesQuery =
          !cleanQ ||
          b.id?.toLowerCase().includes(cleanQ.toLowerCase()) ||
          b.passenger?.phone?.includes(cleanQ) ||
          b.passenger?.email?.toLowerCase().includes(cleanQ.toLowerCase()) ||
          b.passenger?.fullName?.toLowerCase().includes(cleanQ.toLowerCase());
        return (userEmail || userPhone) ? (matchesUser && matchesQuery) : matchesQuery;
      });
      setBookings(filtered);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = async (bookingId) => {
    if (window.confirm(`Cancel booking #${bookingId}? Refund will be processed and seats released immediately.`)) {
      try {
        await apiFetch(`/api/bookings/${bookingId}`, { method: 'DELETE' });
      } catch {
        // Offline fallback
      }
      const updated = bookings.filter((b) => b.id !== bookingId);
      setBookings(updated);
      if (onBookingChanged) onBookingChanged();
    }
  };

  if (!isOpen) return null;

  const totalSpent = bookings.reduce((sum, b) => sum + Number(b.pricing?.total || 0), 0);

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-end sm:items-center justify-center sm:p-5 overflow-y-auto">
      <div className="bg-white rounded-t-3xl sm:rounded-2xl w-full max-w-3xl max-h-[92vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">

        {/* Header */}
        <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0066cc] flex items-center justify-center font-bold">
              <History className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base">
                {currentUser ? `${currentUser.name}'s Booking History` : 'My Bookings & Ticket Lookup'}
              </h3>
              <p className="text-xs text-slate-500">
                {currentUser
                  ? `Showing all past & active bookings for ${currentUser.email}`
                  : 'Sign in to view your full history or track by PNR / Email / Mobile'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-slate-200 text-slate-400 hover:text-slate-700 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Summary Strip for Logged-In User */}
        {currentUser && bookings.length > 0 && (
          <div className="px-5 py-2.5 bg-blue-50/60 border-b border-blue-100 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-slate-700">
              Total Trips: <strong className="text-[#0066cc]">{bookings.length}</strong>
            </span>
            <span className="font-semibold text-slate-700">
              Total Spent: <strong className="text-slate-900">₹{totalSpent.toLocaleString('en-IN')}</strong>
            </span>
          </div>
        )}

        {/* Search / Filter Bar */}
        <form
          onSubmit={(e) => { e.preventDefault(); loadBookings(searchQuery); }}
          className="px-5 py-3 bg-white border-b border-slate-100 flex items-center gap-2 shrink-0"
        >
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder={
                currentUser
                  ? 'Filter your history by PNR, route, or service...'
                  : 'Enter your PNR, Email address, or Mobile number...'
              }
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 text-xs font-medium focus:outline-hidden focus:border-[#0066cc]"
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2 rounded-lg bg-[#0066cc] hover:bg-[#0052a3] text-white text-xs font-semibold cursor-pointer"
          >
            {currentUser ? 'Filter' : 'Find My Tickets'}
          </button>
          {searchQuery && (
            <button
              type="button"
              onClick={() => { setSearchQuery(''); loadBookings(''); }}
              className="px-3 py-2 rounded-lg bg-slate-100 text-slate-600 text-xs font-semibold cursor-pointer"
            >
              Reset
            </button>
          )}
        </form>

        {/* Content */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-4">
          {loading ? (
            <div className="py-12 text-center">
              <div className="w-8 h-8 border-4 border-[#0066cc] border-t-transparent rounded-full animate-spin mx-auto mb-2" />
              <p className="text-xs text-slate-500 font-semibold">Loading booking history...</p>
            </div>
          ) : !currentUser && !hasSearched ? (
            <div className="text-center py-10 space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-blue-50 text-[#0066cc] flex items-center justify-center mx-auto">
                <User className="w-7 h-7" />
              </div>
              <h4 className="font-bold text-slate-900 text-base">Sign in to View Your Booking History</h4>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Each user sees their own private ticket history automatically after signing in with Google or Email. You can also search a ticket above using your PNR, Email, or Mobile number.
              </p>
              {onOpenAuth && (
                <button
                  type="button"
                  onClick={onOpenAuth}
                  className="px-5 py-2.5 bg-[#0066cc] hover:bg-[#0052a3] text-white rounded-lg text-xs font-semibold transition cursor-pointer"
                >
                  Sign In / Continue with Google
                </button>
              )}
            </div>
          ) : bookings.length === 0 ? (
            <div className="text-center py-10">
              <div className="w-14 h-14 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
                <BookmarkCheck className="w-7 h-7" />
              </div>
              <h4 className="font-bold text-slate-800 text-base">No Previous Bookings Found</h4>
              <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1 mb-4">
                {currentUser
                  ? `You haven't booked any tickets with ${currentUser.email} yet. Your bookings will appear here automatically!`
                  : 'No bookings matched that PNR, email, or mobile number.'}
              </p>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2 bg-[#0066cc] text-white rounded-lg text-xs font-semibold hover:bg-[#0052a3] transition cursor-pointer"
              >
                Explore Services
              </button>
            </div>
          ) : (
            bookings.map((booking) => (
              <div
                key={booking.id}
                className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 shadow-2xs hover:shadow-sm transition flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                      booking.status === 'CONFIRMED' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600'
                    }`}>
                      {booking.status}
                    </span>
                    <span className="text-xs font-bold text-slate-700">PNR: #{booking.id}</span>
                    {booking.createdAt && (
                      <span className="text-[11px] text-slate-400 flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {new Date(booking.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                      </span>
                    )}
                  </div>

                  <h4 className="font-bold text-slate-900 text-sm">
                    {booking.item?.title}
                  </h4>
                  <p className="text-xs text-slate-500">
                    {booking.item?.details}
                  </p>
                  <div className="text-xs text-slate-600 pt-0.5">
                    Passenger: <strong className="text-slate-800">{booking.passenger?.fullName}</strong> ({booking.passenger?.phone})
                  </div>
                </div>

                <div className="w-full sm:w-auto flex sm:flex-col items-center sm:items-end justify-between border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-100 shrink-0">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-semibold block sm:text-right">
                      {booking.pricing?.paymentLabel || 'Paid'}
                    </span>
                    <div className="text-lg font-extrabold text-slate-900 sm:text-right">
                      ₹{Number(booking.pricing?.total || 0).toLocaleString('en-IN')}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mt-2">
                    {onBookAgain && booking.item && (
                      <button
                        type="button"
                        onClick={() => onBookAgain({
                          type: booking.item.type || 'travels',
                          title: booking.item.title,
                          details: booking.item.details,
                          price: Number(booking.pricing?.basePrice || booking.pricing?.total || 500)
                        })}
                        className="px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-[#0066cc] text-xs font-semibold flex items-center gap-1 transition cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Book Again</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs transition cursor-pointer"
                      title="Print E-Ticket"
                    >
                      <Printer className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleCancelBooking(booking.id)}
                      className="px-2.5 py-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 text-xs font-semibold transition cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-50/70 flex items-center justify-between">
          <span className="text-xs text-slate-500">
            Private per-user history synced with SQLite database
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 bg-slate-900 text-white rounded-lg text-xs font-semibold hover:bg-slate-800 transition cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
