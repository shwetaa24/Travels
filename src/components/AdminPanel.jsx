import React, { useState, useEffect } from 'react';
import {
  Bus, BedDouble, Plane, Building2, Train, ShieldCheck,
  Palmtree, Lightbulb, FileText, CreditCard, Search,
  Printer, Plus, Lock, Menu, X, Globe, MessageSquare,
  CheckCircle2, Sliders, Ticket, Trash2
} from 'lucide-react';
import { ADMIN_DEPARTMENTS, ADMIN_DEPT_LIST } from '../data/adminDepartments';
import { apiFetch } from '../utils/api';

const DEPT_ICONS = {
  bus: Bus,
  travels: BedDouble,
  flights: Plane,
  hotels: Building2,
  trains: Train,
  insurance: ShieldCheck,
  holidays: Palmtree,
  activities: Lightbulb,
  visa: FileText,
  emi: CreditCard,
};

export default function AdminPanel({
  department = 'bus',
  onSelectDepartment,
  onSwitchToSuperAdmin,
  onExitToSite
}) {
  const dept = ADMIN_DEPARTMENTS[department] || ADMIN_DEPARTMENTS.bus;
  const DeptIcon = DEPT_ICONS[dept.id] || Bus;

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeSubTab, setActiveSubTab] = useState('inventory'); // inventory | bookings | inquiries
  const [search, setSearch] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [showQuickBook, setShowQuickBook] = useState(false);
  const [toast, setToast] = useState('');
  const [dbOnline, setDbOnline] = useState(false);

  // Department-specific Inventory (persisted per department in localStorage)
  const [inventory, setInventory] = useState([]);
  const [newItem, setNewItem] = useState({ name: '', meta: '', price: '', capacity: 'Available' });

  // Department-specific Bookings
  const [bookings, setBookings] = useState([]);
  const [quickBook, setQuickBook] = useState({ fullName: '', phone: '', itemTitle: '', amount: '' });

  // Contact Inquiries
  const [inquiries, setInquiries] = useState([]);

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2400);
  };

  useEffect(() => {
    setShowAddForm(false);
    setShowQuickBook(false);
    setSearch('');

    const loadAllFromDb = async () => {
      try {
        const [invData, bookData, inqData] = await Promise.all([
          apiFetch(`/api/admin/${dept.id}/inventory`),
          apiFetch(`/api/bookings?department=${dept.id}`),
          apiFetch('/api/inquiries')
        ]);
        setInventory(invData.length > 0 ? invData : dept.initialInventory);
        setBookings(bookData.length > 0 ? bookData : dept.seedBookings);
        setInquiries(inqData);
        setDbOnline(true);
      } catch {
        setDbOnline(false);
        const invKey = `shree_inv_${dept.id}`;
        try {
          const savedInv = JSON.parse(localStorage.getItem(invKey) || 'null');
          setInventory(savedInv || dept.initialInventory);
        } catch {
          setInventory(dept.initialInventory);
        }

        try {
          const allLive = JSON.parse(localStorage.getItem('travelpulse_bookings') || '[]');
          const deptLive = allLive.filter(b =>
            dept.bookingTypes.includes((b.item?.type || '').toLowerCase())
          );
          const deptSaved = JSON.parse(localStorage.getItem(`shree_dept_bookings_${dept.id}`) || '[]');
          const merged = new Map();
          [...deptSaved, ...deptLive, ...dept.seedBookings].forEach(b => {
            if (b && b.id && !merged.has(b.id)) merged.set(b.id, b);
          });
          setBookings(Array.from(merged.values()));
        } catch {
          setBookings(dept.seedBookings);
        }

        try {
          setInquiries(JSON.parse(localStorage.getItem('shree_inquiries') || '[]'));
        } catch {
          setInquiries([]);
        }
      }
    };

    loadAllFromDb();

    const first = dept.initialInventory[0];
    setQuickBook({
      fullName: '',
      phone: '',
      itemTitle: first?.name || dept.label,
      amount: first?.price || 500
    });
  }, [dept.id]);

  const persistInventory = (nextList) => {
    setInventory(nextList);
    localStorage.setItem(`shree_inv_${dept.id}`, JSON.stringify(nextList));
  };

  const handleAddInventoryItem = async (e) => {
    e.preventDefault();
    if (!newItem.name.trim()) return;
    const entry = {
      id: `${dept.id.toUpperCase()}-${Math.floor(10 + Math.random() * 89)}`,
      name: newItem.name.trim(),
      meta: newItem.meta.trim() || 'Direct Raju Tours & Travels Service',
      price: Number(newItem.price) || 0,
      capacity: newItem.capacity || 'Available',
      status: 'ACTIVE'
    };
    try {
      const saved = await apiFetch(`/api/admin/${dept.id}/inventory`, {
        method: 'POST',
        body: JSON.stringify(entry)
      });
      persistInventory([saved, ...inventory]);
    } catch {
      persistInventory([entry, ...inventory]);
    }
    setNewItem({ name: '', meta: '', price: '', capacity: 'Available' });
    setShowAddForm(false);
    notify(`Saved "${entry.name}" to SQLite DB`);
  };

  const handleToggleItemStatus = async (id) => {
    const target = inventory.find(i => i.id === id);
    const nextStatus = target?.status === 'ACTIVE' ? 'PAUSED' : 'ACTIVE';
    const updated = inventory.map(i => (i.id === id ? { ...i, status: nextStatus } : i));
    persistInventory(updated);
    apiFetch(`/api/admin/${dept.id}/inventory/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status: nextStatus })
    }).catch(() => {});
    notify('Listing status saved');
  };

  const handlePriceUpdate = (id, val) => {
    const nextPrice = Math.max(0, Number(val) || 0);
    const updated = inventory.map(i => (i.id === id ? { ...i, price: nextPrice } : i));
    persistInventory(updated);
    apiFetch(`/api/admin/${dept.id}/inventory/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ price: nextPrice })
    }).catch(() => {});
  };

  const handleDeleteItem = (id) => {
    persistInventory(inventory.filter(i => i.id !== id));
    apiFetch(`/api/admin/${dept.id}/inventory/${id}`, { method: 'DELETE' }).catch(() => {});
    notify('Item deleted from database');
  };

  const handleAddQuickBooking = async (e) => {
    e.preventDefault();
    if (!quickBook.fullName.trim()) return;
    const newBooking = {
      id: `${dept.id.slice(0, 3).toUpperCase()}-${Math.floor(100000 + Math.random() * 900000)}`,
      department: dept.id,
      createdAt: new Date().toISOString(),
      passenger: { fullName: quickBook.fullName, phone: quickBook.phone },
      item: {
        type: dept.bookingTypes[0],
        title: quickBook.itemTitle || dept.label,
        details: `Issued via ${dept.domain} Counter`
      },
      pricing: { total: Number(quickBook.amount) || 0, paymentLabel: 'Counter / UPI' },
      status: 'CONFIRMED'
    };
    try {
      const res = await apiFetch('/api/bookings', {
        method: 'POST',
        body: JSON.stringify(newBooking)
      });
      const saved = res.booking || newBooking;
      const next = [saved, ...bookings];
      setBookings(next);
      localStorage.setItem(`shree_dept_bookings_${dept.id}`, JSON.stringify(next));
    } catch {
      const next = [newBooking, ...bookings];
      setBookings(next);
      localStorage.setItem(`shree_dept_bookings_${dept.id}`, JSON.stringify(next));
    }
    setQuickBook({ ...quickBook, fullName: '', phone: '' });
    setShowQuickBook(false);
    setActiveSubTab('bookings');
    notify(`Ticket #${newBooking.id} saved to DB!`);
  };

  const handleToggleBookingStatus = (id) => {
    const target = bookings.find(b => b.id === id);
    const nextStatus = target?.status === 'CONFIRMED' ? 'CANCELLED' : 'CONFIRMED';
    const updated = bookings.map(b => (b.id === id ? { ...b, status: nextStatus } : b));
    setBookings(updated);
    localStorage.setItem(`shree_dept_bookings_${dept.id}`, JSON.stringify(updated));
    apiFetch(`/api/bookings/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status: nextStatus })
    }).catch(() => {});
    notify(`Updated booking #${id}`);
  };

  const filteredBookings = bookings.filter(b => {
    const q = search.toLowerCase();
    return (
      !q ||
      b.id?.toLowerCase().includes(q) ||
      b.passenger?.fullName?.toLowerCase().includes(q) ||
      b.item?.title?.toLowerCase().includes(q)
    );
  });

  return (
    <div className="min-h-screen bg-slate-100 flex font-sans text-slate-800">
      
      {/* LEFT DEPARTMENT SIDEBAR (Every Navigation Section Has Its Own Admin Panel!) */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 flex flex-col justify-between transform transition-transform duration-200 lg:static lg:translate-x-0 ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="flex flex-col min-h-0 flex-1">
          {/* Sidebar Brand */}
          <div className="h-16 px-4 border-b border-slate-200 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2">
              <div className={`w-9 h-9 rounded-xl text-white flex items-center justify-center shadow-sm ${dept.accentBg}`}>
                <DeptIcon className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-black text-slate-900 truncate">Raju Tours & Travels Admin</div>
                <div className="text-[10px] font-bold text-[#0066cc] truncate">{dept.domain}</div>
              </div>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* All 10 Department Admin Panels */}
          <div className="p-3 overflow-y-auto flex-1 space-y-1">
            <div className="px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-slate-400">
              Department Admin Panels (10)
            </div>
            {ADMIN_DEPT_LIST.map(d => {
              const Icon = DEPT_ICONS[d.id] || Bus;
              const isActive = d.id === dept.id;
              return (
                <button
                  key={d.id}
                  onClick={() => {
                    onSelectDepartment && onSelectDepartment(d.id);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                    isActive
                      ? `${d.accentBg} text-white shadow-sm`
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                    <span className="truncate">{d.label}</span>
                  </div>
                  <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded ${
                    isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-400'
                  }`}>
                    /{d.id}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Links */}
        <div className="p-3 border-t border-slate-200 space-y-2 shrink-0">
          <button
            onClick={onSwitchToSuperAdmin}
            className="w-full py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-amber-300 text-xs font-black flex items-center justify-center gap-1.5 cursor-pointer transition"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>SuperAdmin Vault</span>
          </button>
          <button
            onClick={onExitToSite}
            className="w-full py-2 px-3 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>Open Public Website</span>
          </button>
        </div>
      </aside>

      {/* Mobile Backdrop */}
      {sidebarOpen && (
        <div onClick={() => setSidebarOpen(false)} className="fixed inset-0 z-40 bg-black/50 lg:hidden" />
      )}

      {/* RIGHT DEPARTMENT WORKSPACE */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Top Department Bar */}
        <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl bg-slate-100 text-slate-700 cursor-pointer"
            >
              <Menu className="w-4 h-4" />
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-sm sm:text-base font-black text-slate-900 truncate">{dept.label}</span>
                <span className={`hidden sm:inline-block text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border ${dept.accentSoft}`}>
                  {dept.domain}
                </span>
                <span className={`hidden md:inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${
                  dbOnline ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'
                }`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${dbOnline ? 'bg-emerald-500 animate-pulse' : 'bg-slate-400'}`} />
                  {dbOnline ? 'SQLite DB Live' : 'Offline Demo'}
                </span>
              </div>
              <span className="text-[11px] text-slate-500 hidden sm:block">
                Dedicated {dept.shortLabel} operations, pricing & live bookings
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {toast && (
              <span className="hidden md:inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                <CheckCircle2 className="w-3.5 h-3.5" /> {toast}
              </span>
            )}
            <button
              onClick={() => setShowQuickBook(true)}
              className={`px-3 sm:px-4 py-2 rounded-xl text-white text-xs font-black flex items-center gap-1.5 shadow-sm cursor-pointer transition ${dept.accentBg}`}
            >
              <Plus className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Issue {dept.shortLabel} Ticket</span>
              <span className="sm:hidden">New</span>
            </button>
          </div>
        </header>

        {/* Workspace Main Content */}
        <main className="flex-1 p-4 sm:p-6 max-w-7xl w-full mx-auto space-y-5">
          
          {/* Department Color Banner */}
          <div className={`bg-gradient-to-r ${dept.theme} text-white rounded-3xl p-5 sm:p-6 shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4`}>
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/15 text-[10px] font-black uppercase tracking-wider mb-1.5">
                <DeptIcon className="w-3.5 h-3.5" />
                {dept.domain}
              </div>
              <h1 className="text-lg sm:text-2xl font-black tracking-tight">{dept.title}</h1>
              <p className="text-xs text-white/85 mt-0.5 max-w-2xl">{dept.subtitle}</p>
            </div>
            <button
              onClick={() => { setActiveSubTab('inventory'); setShowAddForm(true); }}
              className="px-4 py-2.5 rounded-xl bg-white text-slate-900 font-black text-xs shadow-sm hover:bg-slate-100 transition shrink-0 cursor-pointer"
            >
              {dept.addLabel}
            </button>
          </div>

          {/* 4 Department KPI Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
            {dept.kpis.map((kpi, idx) => (
              <div key={idx} className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
                <span className="text-[11px] font-bold text-slate-400 uppercase block">{kpi.label}</span>
                <div className="text-xl sm:text-2xl font-black text-slate-900 mt-1">{kpi.value}</div>
                <span className="text-[11px] font-semibold text-emerald-600">{kpi.note}</span>
              </div>
            ))}
          </div>

          {/* Sub-Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {[
              { id: 'inventory', label: `${dept.shortLabel} Inventory (${inventory.length})`, icon: Sliders },
              { id: 'bookings', label: `${dept.shortLabel} Bookings (${bookings.length})`, icon: Ticket },
              { id: 'inquiries', label: `Customer Inquiries (${inquiries.length})`, icon: MessageSquare },
            ].map(t => {
              const Icon = t.icon;
              const active = activeSubTab === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setActiveSubTab(t.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition ${
                    active ? `${dept.accentBg} text-white shadow-sm` : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {t.label}
                </button>
              );
            })}
          </div>

          {/* ADD NEW INVENTORY MODAL/FORM */}
          {showAddForm && (
            <form onSubmit={handleAddInventoryItem} className="bg-white p-5 rounded-3xl border-2 border-slate-300 shadow-md space-y-3.5">
              <div className="flex items-center justify-between">
                <h3 className="font-black text-sm text-slate-900">{dept.addLabel}</h3>
                <button type="button" onClick={() => setShowAddForm(false)} className="text-slate-400 hover:text-slate-700 cursor-pointer">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <input
                  type="text"
                  required
                  placeholder={dept.itemNameLabel}
                  value={newItem.name}
                  onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                  className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold"
                />
                <input
                  type="text"
                  required
                  placeholder={dept.itemMetaLabel}
                  value={newItem.meta}
                  onChange={(e) => setNewItem({ ...newItem, meta: e.target.value })}
                  className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold"
                />
                <input
                  type="number"
                  required
                  placeholder={dept.priceLabel}
                  value={newItem.price}
                  onChange={(e) => setNewItem({ ...newItem, price: e.target.value })}
                  className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold"
                />
                <input
                  type="text"
                  placeholder="Seats / Quota (e.g. 20 left)"
                  value={newItem.capacity}
                  onChange={(e) => setNewItem({ ...newItem, capacity: e.target.value })}
                  className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold"
                />
              </div>
              <button
                type="submit"
                className={`px-5 py-2.5 rounded-xl text-white text-xs font-black cursor-pointer ${dept.accentBg}`}
              >
                Save to {dept.label}
              </button>
            </form>
          )}

          {/* QUICK ISSUE BOOKING FORM */}
          {showQuickBook && (
            <form onSubmit={handleAddQuickBooking} className="bg-white p-5 rounded-3xl border-2 border-[#0066cc]/40 shadow-md space-y-3.5">
              <div className="flex items-center justify-between">
                <h3 className="font-black text-sm text-slate-900">Issue Walk-In {dept.shortLabel} Booking</h3>
                <button type="button" onClick={() => setShowQuickBook(false)} className="text-slate-400 hover:text-slate-700 cursor-pointer">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <input
                  type="text"
                  required
                  placeholder="Passenger / Guest Name"
                  value={quickBook.fullName}
                  onChange={(e) => setQuickBook({ ...quickBook, fullName: e.target.value })}
                  className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold"
                />
                <input
                  type="tel"
                  required
                  placeholder="Mobile Number"
                  value={quickBook.phone}
                  onChange={(e) => setQuickBook({ ...quickBook, phone: e.target.value })}
                  className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold"
                />
                <select
                  value={quickBook.itemTitle}
                  onChange={(e) => {
                    const matched = inventory.find(i => i.name === e.target.value);
                    setQuickBook({ ...quickBook, itemTitle: e.target.value, amount: matched ? matched.price : quickBook.amount });
                  }}
                  className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold bg-white"
                >
                  {inventory.map(i => (
                    <option key={i.id} value={i.name}>{i.name}</option>
                  ))}
                </select>
                <input
                  type="number"
                  required
                  placeholder="Amount (₹)"
                  value={quickBook.amount}
                  onChange={(e) => setQuickBook({ ...quickBook, amount: e.target.value })}
                  className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold"
                />
              </div>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-[#ef6614] hover:bg-[#d9550b] text-white text-xs font-black cursor-pointer"
              >
                Confirm & Issue Ticket
              </button>
            </form>
          )}

          {/* TAB 1: DEPARTMENT INVENTORY & LIVE PRICING */}
          {activeSubTab === 'inventory' && (
            <div className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
              <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between">
                <h3 className="font-black text-sm text-slate-900">{dept.inventoryTitle}</h3>
                <span className="text-[11px] font-semibold text-slate-400">Edit prices live inline</span>
              </div>
              <div className="divide-y divide-slate-100">
                {inventory.map(item => (
                  <div key={item.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/80">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[10px] font-mono font-bold text-slate-400">{item.id}</span>
                        <span className="font-black text-xs sm:text-sm text-slate-900">{item.name}</span>
                        <span className={`text-[9px] font-black px-2 py-0.5 rounded-full ${
                          item.status === 'ACTIVE' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'
                        }`}>
                          {item.status}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5">{item.meta} • <strong className="text-slate-700">{item.capacity}</strong></p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <div className="flex items-center gap-1 bg-slate-100 px-2.5 py-1.5 rounded-xl border border-slate-200">
                        <span className="text-[11px] font-bold text-slate-500">₹</span>
                        <input
                          type="number"
                          value={item.price}
                          onChange={(e) => handlePriceUpdate(item.id, e.target.value)}
                          className="w-16 bg-transparent font-black text-xs text-slate-900 focus:outline-hidden"
                        />
                      </div>
                      <button
                        onClick={() => handleToggleItemStatus(item.id)}
                        className="px-3 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-100 text-[11px] font-bold text-slate-700 cursor-pointer"
                      >
                        {item.status === 'ACTIVE' ? 'Pause' : 'Enable'}
                      </button>
                      <button
                        onClick={() => handleDeleteItem(item.id)}
                        className="p-1.5 rounded-xl text-rose-500 hover:bg-rose-50 cursor-pointer"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: DEPARTMENT BOOKINGS */}
          {activeSubTab === 'bookings' && (
            <div className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
              <div className="p-4 border-b border-slate-100 flex items-center justify-between gap-3">
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder={`Search ${dept.shortLabel} PNRs, passenger or route...`}
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold focus:outline-hidden focus:border-[#0066cc]"
                  />
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] font-black border-b border-slate-200">
                    <tr>
                      <th className="px-4 py-3">Ref / PNR</th>
                      <th className="px-4 py-3">Customer</th>
                      <th className="px-4 py-3">{dept.shortLabel} Details</th>
                      <th className="px-4 py-3">Amount & Payment</th>
                      <th className="px-4 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredBookings.map(b => (
                      <tr key={b.id} className="hover:bg-slate-50">
                        <td className="px-4 py-3 whitespace-nowrap">
                          <div className="font-black text-slate-900">#{b.id}</div>
                          <span className={`inline-block mt-0.5 px-2 py-0.5 rounded-full text-[9px] font-black ${
                            b.status === 'CONFIRMED' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-700'
                          }`}>
                            {b.status}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="font-bold text-slate-900">{b.passenger?.fullName}</div>
                          <div className="text-[11px] text-slate-500">{b.passenger?.phone}</div>
                        </td>
                        <td className="px-4 py-3 max-w-xs">
                          <div className="font-bold text-slate-800 truncate">{b.item?.title}</div>
                          <div className="text-[11px] text-slate-500 truncate">{b.item?.details}</div>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <div className="font-black text-slate-900">₹{b.pricing?.total?.toLocaleString('en-IN')}</div>
                          <div className="text-[10px] font-bold text-[#0066cc]">{b.pricing?.paymentLabel || 'Online'}</div>
                        </td>
                        <td className="px-4 py-3 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-1.5">
                            <button onClick={() => window.print()} className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer">
                              <Printer className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleToggleBookingStatus(b.id)}
                              className="px-2.5 py-1 rounded-lg border border-slate-200 hover:bg-slate-100 font-bold text-[11px] cursor-pointer"
                            >
                              {b.status === 'CONFIRMED' ? 'Cancel' : 'Restore'}
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: INQUIRIES */}
          {activeSubTab === 'inquiries' && (
            <div className="space-y-3">
              {inquiries.length === 0 ? (
                <div className="bg-white p-8 rounded-3xl border border-slate-200 text-center text-xs text-slate-500 font-semibold">
                  No new inquiries submitted yet. Messages submitted from the Contact page will appear here live!
                </div>
              ) : (
                inquiries.map(inq => (
                  <div key={inq.id} className="bg-white p-4 rounded-2xl border border-slate-200 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="font-black text-xs text-slate-900">{inq.name} • <span className="text-[#0066cc]">{inq.phone}</span></div>
                      <p className="text-xs text-slate-600 mt-1">{inq.message}</p>
                    </div>
                    <a
                      href={`https://wa.me/91${(inq.phone || '').replace(/\D/g, '')}`}
                      target="_blank"
                      rel="noreferrer"
                      className="px-3.5 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold"
                    >
                      WhatsApp Reply
                    </a>
                  </div>
                ))
              )}
            </div>
          )}

        </main>
      </div>
    </div>
  );
}
