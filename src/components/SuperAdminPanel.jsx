import React, { useState, useEffect } from 'react';
import {
  ShieldCheck, Activity, Users, CreditCard, Building2,
  Tag, FileText, Download, LogOut, LayoutDashboard,
  Menu, X, Lock, Unlock, Plus, CheckCircle2, Eye, EyeOff,
  ToggleLeft, ToggleRight, Save, Trash2, Server,
  TrendingUp, Wallet, Globe, Sliders, Database, Mail, MessageSquare, Send
} from 'lucide-react';
import { apiFetch } from '../utils/api';

const DEFAULT_GATEWAY = {
  upiEnabled: true,
  upiId: 'Raju Tours & Travels@okhdfcbank',
  cardEnabled: true,
  netBankingEnabled: true,
  emiEnabled: true,
  counterPayEnabled: true,
  agencyCommissionPct: 8,
  settlementBank: 'HDFC Bank — Kolhapur Station Rd (•••• 4829)',
};

const DEFAULT_ADMINS = [
  { id: 'ADM-01', name: 'Rajesh Shinde', role: 'Branch Manager', branch: 'CBS Main Counter', phone: '9822012345', status: 'ACTIVE', sales: 148500, canRefund: true },
  { id: 'ADM-02', name: 'Pallavi Kulkarni', role: 'Senior Ticketing Admin', branch: 'CBS Main Counter', phone: '9765098765', status: 'ACTIVE', sales: 92400, canRefund: true },
  { id: 'ADM-03', name: 'Sagar More', role: 'Highway Desk Admin', branch: 'Kawala Naka Hub', phone: '9850445566', status: 'ACTIVE', sales: 67200, canRefund: false },
  { id: 'ADM-04', name: 'Nikhil Pawar', role: 'Night Boarding Staff', branch: 'Tawade Hotel NH4', phone: '9890778899', status: 'PAUSED', sales: 31800, canRefund: false },
];

const DEFAULT_OPERATORS = [
  { id: 'OP-1', name: 'Konduskar Travels', type: 'Private AC Sleeper', commission: 10, active: true, bookings: 184 },
  { id: 'OP-2', name: 'VRL Travels', type: 'Private Multi-Axle', commission: 9, active: true, bookings: 142 },
  { id: 'OP-3', name: 'Sanjay Travels', type: 'Private AC Sleeper', commission: 11, active: true, bookings: 96 },
  { id: 'OP-4', name: 'MSRTC Shivneri / Shivshahi', type: 'State Transport (ST)', commission: 5, active: true, bookings: 215 },
  { id: 'OP-5', name: 'Paulo Travels', type: 'Goa & Mumbai Sleeper', commission: 10, active: true, bookings: 78 },
  { id: 'OP-6', name: 'SRS Travels', type: 'Scania AC Sleeper', commission: 9, active: true, bookings: 54 },
];

const DEFAULT_COUPONS = [
  { code: 'SHREEFIRST', discount: '12% OFF', category: 'Private Travels', active: true, uses: 142 },
  { code: 'SAFE49', discount: 'Flat ₹49 Cover', category: 'Travel Insurance', active: true, uses: 89 },
  { code: 'SHIVNERI50', discount: '₹50 Cashback', category: 'ST / MSRTC Bus', active: true, uses: 114 },
  { code: 'NOCOSTEMI', discount: '0% Interest EMI', category: 'All Services', active: true, uses: 63 },
];

const WEEKLY_REVENUE = [
  { day: 'Mon', amount: 42500, pct: 56 },
  { day: 'Tue', amount: 38200, pct: 50 },
  { day: 'Wed', amount: 51900, pct: 68 },
  { day: 'Thu', amount: 47800, pct: 62 },
  { day: 'Fri', amount: 69400, pct: 91 },
  { day: 'Sat', amount: 76200, pct: 100 },
  { day: 'Sun', amount: 64100, pct: 84 },
];

export default function SuperAdminPanel({ onBackToAdmin, onExitToSite }) {
  const [activeNav, setActiveNav] = useState('dashboard'); // dashboard | admins | operators | gateways | audit
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isLocked, setIsLocked] = useState(() => !sessionStorage.getItem('shree_superadmin_token'));
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [showAdminPass, setShowAdminPass] = useState(false);
  const [pinError, setPinError] = useState('');
  const [unlocking, setUnlocking] = useState(false);
  const [toast, setToast] = useState('');

  const [settings, setSettings] = useState(() => {
    try {
      return { ...DEFAULT_GATEWAY, ...JSON.parse(localStorage.getItem('shree_payment_settings') || '{}') };
    } catch {
      return DEFAULT_GATEWAY;
    }
  });

  const [admins, setAdmins] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('shree_admins') || 'null') || DEFAULT_ADMINS;
    } catch {
      return DEFAULT_ADMINS;
    }
  });

  const [operators, setOperators] = useState(DEFAULT_OPERATORS);
  const [coupons, setCoupons] = useState(DEFAULT_COUPONS);
  const [newCoupon, setNewCoupon] = useState({ code: '', discount: '', category: 'All Services' });
  const [newAdmin, setNewAdmin] = useState({ name: '', role: 'Ticketing Executive', branch: 'CBS Main Counter', phone: '' });
  const [dbStats, setDbStats] = useState(null);
  const [liveBookings, setLiveBookings] = useState([]);
  const [notifConfig, setNotifConfig] = useState({
    emailEnabled: true,
    smtpHost: 'smtp.gmail.com',
    smtpPort: 587,
    smtpSecure: false,
    smtpUser: '',
    smtpPass: '',
    fromName: 'Raju Tours & Travels Kolhapur',
    whatsappEnabled: true,
    whatsappProvider: 'wa_link',
    agencyWhatsappNumber: '919822012345',
    whatsappPhoneId: '',
    whatsappToken: '',
    twilioAccountSid: '',
    twilioAuthToken: '',
    twilioWhatsappFrom: 'whatsapp:+14155238886',
    autoOpenWhatsapp: false
  });
  const [notifLogs, setNotifLogs] = useState([]);
  const [testEmailTo, setTestEmailTo] = useState('');
  const [testEmailStatus, setTestEmailStatus] = useState(null);
  const [sendingTest, setSendingTest] = useState(false);
  const [verifyingSmtp, setVerifyingSmtp] = useState(false);
  const [smtpVerifyStatus, setSmtpVerifyStatus] = useState(null);
  const [testWaPhone, setTestWaPhone] = useState('');
  const [testWaStatus, setTestWaStatus] = useState(null);
  const [sendingWaTest, setSendingWaTest] = useState(false);

  useEffect(() => {
    Promise.all([
      apiFetch('/api/superadmin/admins'),
      apiFetch('/api/superadmin/payment-settings'),
      apiFetch('/api/superadmin/coupons'),
      apiFetch('/api/superadmin/audit-logs'),
      apiFetch('/api/superadmin/db-overview'),
      apiFetch('/api/bookings'),
      apiFetch('/api/superadmin/notification-settings'),
      apiFetch('/api/superadmin/notification-logs')
    ])
      .then(([adm, pay, cpn, logs, overview, bks, nCfg, nLogs]) => {
        if (Array.isArray(adm)) setAdmins(adm);
        if (pay && Object.keys(pay).length > 0) setSettings(prev => ({ ...prev, ...pay }));
        if (Array.isArray(cpn)) setCoupons(cpn);
        if (Array.isArray(logs)) {
          setAuditLogs(logs.map(l => ({
            id: l.id,
            time: new Date(l.created_at).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
            actor: l.actor,
            action: l.action,
            level: l.level
          })));
        }
        if (overview) setDbStats(overview);
        if (Array.isArray(bks)) setLiveBookings(bks);
        if (nCfg && Object.keys(nCfg).length > 0) setNotifConfig(prev => ({ ...prev, ...nCfg }));
        if (Array.isArray(nLogs)) setNotifLogs(nLogs);
      })
      .catch(() => {});
  }, [isLocked]);

  const handleSaveNotifConfig = async () => {
    localStorage.setItem('shree_notif_settings', JSON.stringify(notifConfig));
    try {
      await apiFetch('/api/superadmin/notification-settings', {
        method: 'PUT',
        body: JSON.stringify(notifConfig)
      });
      showToast('Email SMTP & WhatsApp config saved to SQLite DB!');
    } catch {
      showToast('Notification settings saved locally');
    }
  };

  const handleVerifySmtp = async () => {
    setVerifyingSmtp(true);
    setSmtpVerifyStatus(null);
    try {
      const res = await apiFetch('/api/superadmin/notifications/verify-smtp', {
        method: 'POST',
        body: JSON.stringify({ config: notifConfig })
      }, 12000);
      setSmtpVerifyStatus(res);
    } catch {
      setSmtpVerifyStatus({ ok: false, message: 'Could not reach backend server on port 5000.' });
    } finally {
      setVerifyingSmtp(false);
    }
  };

  const handleSendTestEmail = async (e) => {
    e.preventDefault();
    if (!testEmailTo.trim()) return;
    setSendingTest(true);
    setTestEmailStatus(null);
    try {
      const res = await apiFetch('/api/superadmin/notifications/test-email', {
        method: 'POST',
        body: JSON.stringify({ toEmail: testEmailTo.trim(), config: notifConfig })
      }, 15000);
      setTestEmailStatus(res);
      const freshLogs = await apiFetch('/api/superadmin/notification-logs').catch(() => null);
      if (Array.isArray(freshLogs)) setNotifLogs(freshLogs);
    } catch {
      setTestEmailStatus({ status: 'FAILED', message: 'Backend unreachable or SMTP timeout.' });
    } finally {
      setSendingTest(false);
    }
  };

  const handleSendTestWhatsApp = async (e) => {
    e.preventDefault();
    if (!testWaPhone.trim()) return;
    setSendingWaTest(true);
    setTestWaStatus(null);
    try {
      const res = await apiFetch('/api/superadmin/notifications/test-whatsapp', {
        method: 'POST',
        body: JSON.stringify({ toPhone: testWaPhone.trim(), config: notifConfig })
      }, 12000);
      setTestWaStatus(res);
      if (res.status === 'READY_WA_LINK' && res.waUrl) {
        window.open(res.waUrl, '_blank');
      }
      const freshLogs = await apiFetch('/api/superadmin/notification-logs').catch(() => null);
      if (Array.isArray(freshLogs)) setNotifLogs(freshLogs);
    } catch {
      setTestWaStatus({ status: 'FAILED', message: 'Backend unreachable.' });
    } finally {
      setSendingWaTest(false);
    }
  };

  const [auditLogs, setAuditLogs] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('shree_audit_logs') || 'null');
      return saved || [
        { id: 'LOG-104', time: 'Just now', actor: 'SuperAdmin (Master)', action: 'Opened SuperAdmin Enterprise Console', level: 'info' },
        { id: 'LOG-103', time: '14 mins ago', actor: 'Rajesh Shinde (CBS)', action: 'Issued 3 Konduskar AC Sleeper tickets (₹2,550)', level: 'success' },
        { id: 'LOG-102', time: '1 hr ago', actor: 'SuperAdmin (Master)', action: 'Verified UPI Merchant ID Raju Tours & Travels@okhdfcbank', level: 'success' },
        { id: 'LOG-101', time: '3 hrs ago', actor: 'SuperAdmin (Master)', action: 'Paused Tawade Bypass night staff account (ADM-04)', level: 'warn' },
      ];
    } catch {
      return [];
    }
  });

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2600);
  };

  const addLog = (action, level = 'info') => {
    const entry = {
      id: `LOG-${Math.floor(200 + Math.random() * 800)}`,
      time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
      actor: 'SuperAdmin (Master)',
      action,
      level
    };
    const updated = [entry, ...auditLogs].slice(0, 25);
    setAuditLogs(updated);
    localStorage.setItem('shree_audit_logs', JSON.stringify(updated));
  };

  const bookings = liveBookings.length > 0 ? liveBookings : JSON.parse(localStorage.getItem('travelpulse_bookings') || '[]');
  const liveBookingsRevenue = bookings.reduce((s, b) => s + (b.pricing?.total || 0), 0);
  const grossGmv = 390100 + liveBookingsRevenue;
  const netProfit = Math.round((grossGmv * settings.agencyCommissionPct) / 100);

  const handleSaveGateway = async () => {
    localStorage.setItem('shree_payment_settings', JSON.stringify(settings));
    apiFetch('/api/superadmin/payment-settings', {
      method: 'PUT',
      body: JSON.stringify(settings)
    }).catch(() => {});
    addLog(`Updated Payment Gateway settings (UPI: ${settings.upiId}, Commission: ${settings.agencyCommissionPct}%)`, 'success');
    showToast('Payment Gateway saved to SQLite DB & synced live!');
  };

  const handleToggleAdmin = (id) => {
    const target = admins.find(a => a.id === id);
    const nextStatus = target?.status === 'ACTIVE' ? 'PAUSED' : 'ACTIVE';
    const updated = admins.map(a => (a.id === id ? { ...a, status: nextStatus } : a));
    setAdmins(updated);
    localStorage.setItem('shree_admins', JSON.stringify(updated));
    apiFetch(`/api/superadmin/admins/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status: nextStatus })
    }).catch(() => {});
    addLog(`${nextStatus === 'ACTIVE' ? 'Activated' : 'Suspended'} admin ${target?.name} (${id})`, nextStatus === 'ACTIVE' ? 'success' : 'warn');
    showToast(`${target?.name} is now ${nextStatus}`);
  };

  const handleToggleRefundPermission = (id) => {
    const target = admins.find(a => a.id === id);
    const nextRefund = !target?.canRefund;
    const updated = admins.map(a => (a.id === id ? { ...a, canRefund: nextRefund } : a));
    setAdmins(updated);
    localStorage.setItem('shree_admins', JSON.stringify(updated));
    apiFetch(`/api/superadmin/admins/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ canRefund: nextRefund })
    }).catch(() => {});
    addLog(`Updated refund permission for admin ${id}`, 'info');
  };

  const handleDeleteAdmin = (id) => {
    const target = admins.find(a => a.id === id);
    const updated = admins.filter(a => a.id !== id);
    setAdmins(updated);
    localStorage.setItem('shree_admins', JSON.stringify(updated));
    apiFetch(`/api/superadmin/admins/${id}`, { method: 'DELETE' }).catch(() => {});
    addLog(`Removed admin account ${target?.name} (${id})`, 'warn');
    showToast('Admin account deleted from DB');
  };

  const handleAddAdmin = async (e) => {
    e.preventDefault();
    if (!newAdmin.name.trim()) return;
    const fallbackEntry = {
      id: `ADM-0${admins.length + 1}`,
      ...newAdmin,
      status: 'ACTIVE',
      sales: 0,
      canRefund: false
    };
    try {
      const saved = await apiFetch('/api/superadmin/admins', {
        method: 'POST',
        body: JSON.stringify(newAdmin)
      });
      const updated = [saved, ...admins];
      setAdmins(updated);
      localStorage.setItem('shree_admins', JSON.stringify(updated));
    } catch {
      const updated = [fallbackEntry, ...admins];
      setAdmins(updated);
      localStorage.setItem('shree_admins', JSON.stringify(updated));
    }
    addLog(`Created new branch admin ${newAdmin.name} (${newAdmin.branch})`, 'success');
    setNewAdmin({ name: '', role: 'Ticketing Executive', branch: 'CBS Main Counter', phone: '' });
    showToast(`Saved ${newAdmin.name} to SQLite DB`);
  };

  const handleAddCoupon = async (e) => {
    e.preventDefault();
    if (!newCoupon.code.trim()) return;
    const entry = {
      code: newCoupon.code.toUpperCase().trim(),
      discount: newCoupon.discount || '10% OFF',
      category: newCoupon.category,
      active: true,
      uses: 0
    };
    apiFetch('/api/superadmin/coupons', {
      method: 'POST',
      body: JSON.stringify(entry)
    }).catch(() => {});
    setCoupons([entry, ...coupons]);
    addLog(`Launched new promo code ${entry.code} (${entry.discount})`, 'success');
    setNewCoupon({ code: '', discount: '', category: 'All Services' });
    showToast(`Promo code ${entry.code} saved to DB!`);
  };

  const handleExportSystem = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      platform: 'Raju Tours & Travels Kolhapur — SuperAdmin Snapshot',
      settings,
      admins,
      operators,
      coupons,
      bookings,
      auditLogs
    };
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(payload, null, 2));
    const dl = document.createElement('a');
    dl.setAttribute('href', dataStr);
    dl.setAttribute('download', 'shree-travels-master-backup.json');
    document.body.appendChild(dl);
    dl.click();
    dl.remove();
    addLog('Exported full system JSON snapshot backup', 'info');
    showToast('Master JSON backup downloaded');
  };

  const handleUnlock = async (e) => {
    e.preventDefault();
    setPinError('');
    setUnlocking(true);
    try {
      const res = await apiFetch('/api/superadmin/unlock', {
        method: 'POST',
        body: JSON.stringify({ email: adminEmail.trim(), password: adminPassword })
      }, 15000);
      if (res?.token) {
        sessionStorage.setItem('shree_superadmin_token', res.token);
        setIsLocked(false);
        setAdminPassword('');
      } else {
        setPinError('Invalid SuperAdmin email or password.');
      }
    } catch {
      setPinError('Invalid email/password, or backend is waking up (try again in 10s).');
    } finally {
      setUnlocking(false);
    }
  };

  const navItems = [
    { id: 'dashboard', label: 'Command Center', icon: Activity },
    { id: 'admins', label: 'Branches & Admins', icon: Users },
    { id: 'operators', label: 'Operators & Coupons', icon: Tag },
    { id: 'gateways', label: 'Payment Gateways', icon: CreditCard },
    { id: 'notifications', label: 'Email & WhatsApp', icon: Mail },
    { id: 'audit', label: 'Audit Logs & Backup', icon: FileText },
  ];

  // Optional Master Lock Screen for realistic SuperAdmin security demo
  if (isLocked) {
    return (
      <div className="min-h-screen bg-[#070b14] text-white flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-[#111827] border border-amber-500/30 rounded-3xl p-7 shadow-2xl text-center space-y-5">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-600 text-slate-950 flex items-center justify-center mx-auto shadow-lg shadow-amber-500/20">
            <Lock className="w-8 h-8" />
          </div>
          <div>
            <span className="text-[10px] font-black uppercase tracking-widest text-amber-400">Raju Tours & Travels Enterprise</span>
            <h1 className="text-2xl font-black mt-1">SuperAdmin Sign In</h1>
            <p className="text-xs text-slate-400 mt-1">Authorized administrator email &amp; password required</p>
          </div>
          <form onSubmit={handleUnlock} className="space-y-3 text-left">
            <div>
              <label className="text-[11px] font-bold text-slate-400 uppercase block mb-1">Admin Email</label>
              <input
                type="email"
                required
                value={adminEmail}
                onChange={(e) => { setAdminEmail(e.target.value); setPinError(''); }}
                placeholder="admin@example.com"
                className="w-full text-sm font-semibold py-3 px-4 rounded-xl bg-slate-900 border border-slate-700 text-white focus:outline-hidden focus:border-amber-400"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-slate-400 uppercase block mb-1">Password</label>
              <div className="relative">
                <input
                  type={showAdminPass ? 'text' : 'password'}
                  required
                  value={adminPassword}
                  onChange={(e) => { setAdminPassword(e.target.value); setPinError(''); }}
                  placeholder="Enter SuperAdmin password"
                  className="w-full text-sm font-semibold py-3 pl-4 pr-11 rounded-xl bg-slate-900 border border-slate-700 text-white focus:outline-hidden focus:border-amber-400"
                />
                <button
                  type="button"
                  onClick={() => setShowAdminPass(!showAdminPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                >
                  {showAdminPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            {pinError && <p className="text-xs text-rose-400 font-bold text-center">{pinError}</p>}
            <button
              type="submit"
              disabled={unlocking}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 font-black text-xs uppercase tracking-wider cursor-pointer disabled:opacity-60"
            >
              {unlocking ? 'Verifying Credentials...' : 'Sign In to SuperAdmin Console'}
            </button>
          </form>
          <button onClick={onExitToSite} className="text-xs text-slate-400 hover:text-white cursor-pointer">
            ← Return to Customer Website
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#070b14] text-slate-100 flex font-sans selection:bg-amber-400 selection:text-slate-950">
      
      {/* LEFT EXECUTIVE SIDEBAR (Desktop Fixed, Mobile Drawer) */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#0d1322] border-r border-slate-800/90 flex flex-col justify-between transform transition-transform duration-200 lg:static lg:translate-x-0 ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div>
          {/* Brand Vault Header */}
          <div className="h-16 px-5 border-b border-slate-800/90 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 to-orange-600 text-slate-950 flex items-center justify-center shadow-lg shadow-amber-500/20">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-black tracking-tight text-white">
                  superadmin.<span className="text-amber-400">Raju Tours & Travels</span>
                </div>
                <div className="text-[9px] font-bold uppercase tracking-widest text-amber-400/80">
                  superadmin.rajutoursandtravels.com
                </div>
              </div>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Sidebar Nav Links */}
          <div className="p-3 space-y-1">
            <div className="px-3 py-1.5 text-[10px] font-black uppercase tracking-widest text-slate-500">
              Master Controls
            </div>
            {navItems.map(item => {
              const Icon = item.icon;
              const active = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => { setActiveNav(item.id); setSidebarOpen(false); }}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                    active
                      ? 'bg-gradient-to-r from-amber-400/20 to-orange-500/10 text-amber-300 border border-amber-400/30 shadow-xs'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/60 border border-transparent'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${active ? 'text-amber-400' : 'text-slate-500'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Portal Switcher */}
        <div className="p-3 border-t border-slate-800/90 space-y-2">
          <button
            onClick={onBackToAdmin}
            className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-slate-800/70 hover:bg-slate-800 text-xs font-bold text-slate-200 transition cursor-pointer"
          >
            <LayoutDashboard className="w-4 h-4 text-sky-400" />
            <span>Switch to Counter Admin</span>
          </button>
          <button
            onClick={onExitToSite}
            className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/20 text-xs font-bold text-rose-300 transition cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Exit to Live Website</span>
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/70 lg:hidden"
        />
      )}

      {/* MAIN COMMAND WORKSPACE */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Top Dark Command Bar */}
        <header className="h-16 bg-[#0d1322]/90 backdrop-blur-md border-b border-slate-800/90 px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl bg-slate-800 text-slate-200 cursor-pointer"
            >
              <Menu className="w-4 h-4" />
            </button>
            <div>
              <h2 className="text-sm sm:text-base font-black text-white leading-tight">
                {navItems.find(n => n.id === activeNav)?.label}
              </h2>
              <div className="flex items-center gap-2 text-[10px] text-emerald-400 font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>
                  {dbStats
                    ? `SQLite DB Live (${dbStats.sizeKb} KB • ${dbStats.tables.bookings} Bookings, ${dbStats.tables.department_inventory} Listings)`
                    : 'All Kolhapur Nodes Operational • 99.98% Uptime'}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {toast && (
              <span className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-bold">
                <CheckCircle2 className="w-3.5 h-3.5" /> {toast}
              </span>
            )}
            <button
              onClick={() => {
                sessionStorage.removeItem('shree_superadmin_token');
                setIsLocked(true);
              }}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 text-xs font-bold flex items-center gap-1.5 cursor-pointer transition"
              title="Lock SuperAdmin Console"
            >
              <Lock className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Lock Vault</span>
            </button>
            <button
              onClick={onExitToSite}
              className="px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black flex items-center gap-1.5 cursor-pointer transition"
            >
              <Globe className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Live Site</span>
            </button>
          </div>
        </header>

        {/* Mobile Toast */}
        {toast && (
          <div className="md:hidden mx-4 mt-3 px-3 py-2 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" /> {toast}
          </div>
        )}

        {/* Workspace Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6">

          {/* === 1. COMMAND CENTER OVERVIEW === */}
          {activeNav === 'dashboard' && (
            <>
              {/* Top Executive KPI Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                <div className="bg-[#111827] border border-slate-800 rounded-2xl p-5 relative overflow-hidden">
                  <div className="flex items-center justify-between text-slate-400 text-xs font-bold">
                    <span>GROSS AGENCY GMV</span>
                    <TrendingUp className="w-4 h-4 text-amber-400" />
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-white mt-2">
                    ₹{grossGmv.toLocaleString('en-IN')}
                  </div>
                  <span className="text-[11px] font-bold text-emerald-400 mt-1 block">↑ 22.4% vs previous month</span>
                </div>

                <div className="bg-[#111827] border border-amber-500/25 rounded-2xl p-5">
                  <div className="flex items-center justify-between text-slate-400 text-xs font-bold">
                    <span>NET PROFIT ({settings.agencyCommissionPct}%)</span>
                    <Wallet className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-amber-400 mt-2">
                    ₹{netProfit.toLocaleString('en-IN')}
                  </div>
                  <span className="text-[11px] font-semibold text-slate-400 mt-1 block">Auto-settled to HDFC Bank</span>
                </div>

                <div className="bg-[#111827] border border-slate-800 rounded-2xl p-5">
                  <div className="flex items-center justify-between text-slate-400 text-xs font-bold">
                    <span>ACTIVE ADMINS & DESKS</span>
                    <Building2 className="w-4 h-4 text-sky-400" />
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-white mt-2">
                    {admins.filter(a => a.status === 'ACTIVE').length} <span className="text-sm text-slate-500 font-bold">/ {admins.length} Staff</span>
                  </div>
                  <span className="text-[11px] font-bold text-sky-400 mt-1 block">CBS • Kawala Naka • Tawade</span>
                </div>

                <div className="bg-[#111827] border border-slate-800 rounded-2xl p-5">
                  <div className="flex items-center justify-between text-slate-400 text-xs font-bold">
                    <span>PAYMENT GATEWAYS</span>
                    <Server className="w-4 h-4 text-purple-400" />
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-white mt-2">
                    {[settings.upiEnabled, settings.cardEnabled, settings.netBankingEnabled, settings.emiEnabled, settings.counterPayEnabled].filter(Boolean).length} / 5
                  </div>
                  <span className="text-[11px] font-bold text-emerald-400 mt-1 block">● Live Synced to Checkout</span>
                </div>
              </div>

              {/* 7-Day Revenue Bar Chart + Live Node Status */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-8 bg-[#111827] border border-slate-800 rounded-3xl p-5 sm:p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="text-base font-black text-white">7-Day Kolhapur Sales Volume</h3>
                      <p className="text-xs text-slate-400">Combined Private Travels, ST Bus, Flights, Hotels & Insurance</p>
                    </div>
                    <span className="px-2.5 py-1 rounded-lg bg-amber-400/10 border border-amber-400/20 text-amber-300 text-[11px] font-bold">
                      Peak: Sat ₹76.2k
                    </span>
                  </div>

                  <div className="grid grid-cols-7 gap-2 sm:gap-4 items-end h-48 pt-4">
                    {WEEKLY_REVENUE.map(bar => (
                      <div key={bar.day} className="flex flex-col items-center h-full justify-end group">
                        <span className="text-[10px] font-bold text-amber-300 opacity-0 group-hover:opacity-100 transition mb-1">
                          ₹{(bar.amount / 1000).toFixed(1)}k
                        </span>
                        <div className="w-full max-w-[42px] bg-slate-800/80 rounded-t-xl h-full flex items-end overflow-hidden">
                          <div
                            className="w-full rounded-t-xl bg-gradient-to-t from-orange-600 via-amber-500 to-amber-300 transition-all duration-500 group-hover:brightness-110"
                            style={{ height: `${bar.pct}%` }}
                          />
                        </div>
                        <span className="text-[11px] font-bold text-slate-400 mt-2">{bar.day}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* System Services Monitor */}
                <div className="lg:col-span-4 bg-[#111827] border border-slate-800 rounded-3xl p-5 sm:p-6 space-y-4">
                  <h3 className="text-base font-black text-white">Live API & Partner Health</h3>
                  <div className="space-y-2.5 text-xs">
                    {[
                      { name: 'CBS Bus & Travels Engine', ping: '24ms', ok: true },
                      { name: 'UPI QR Merchant Gateway', ping: '41ms', ok: settings.upiEnabled },
                      { name: 'IRCTC Rail Partner API', ping: '68ms', ok: true },
                      { name: 'Travel Insurance Desk', ping: '33ms', ok: true },
                      { name: 'WhatsApp Ticket Dispatch', ping: '19ms', ok: true },
                    ].map((svc, idx) => (
                      <div key={idx} className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className={`w-2 h-2 rounded-full ${svc.ok ? 'bg-emerald-400' : 'bg-rose-500'}`} />
                          <span className="font-bold text-slate-200">{svc.name}</span>
                        </div>
                        <span className="text-[10px] font-mono text-slate-400">{svc.ok ? svc.ping : 'OFF'}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {/* === 2. BRANCHES & ADMINS GOVERNANCE === */}
          {activeNav === 'admins' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-8 bg-[#111827] border border-slate-800 rounded-3xl overflow-hidden">
                <div className="p-5 border-b border-slate-800 flex items-center justify-between">
                  <h3 className="font-black text-base text-white">Branch Admin Accounts & Permissions</h3>
                  <span className="text-xs text-amber-300 font-bold">{admins.length} Total Accounts</span>
                </div>
                <div className="divide-y divide-slate-800/80">
                  {admins.map(a => (
                    <div key={a.id} className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-900/50">
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-black text-sm text-white">{a.name}</span>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-300 border border-sky-500/30">
                            {a.role}
                          </span>
                          <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${
                            a.status === 'ACTIVE' ? 'bg-emerald-500/15 text-emerald-300' : 'bg-rose-500/15 text-rose-300'
                          }`}>
                            {a.status}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 mt-1">
                          {a.branch} • 📞 {a.phone} • Monthly Sales: <strong className="text-amber-300">₹{a.sales.toLocaleString('en-IN')}</strong>
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          onClick={() => handleToggleRefundPermission(a.id)}
                          className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border cursor-pointer transition ${
                            a.canRefund
                              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                              : 'bg-slate-900 border-slate-700 text-slate-400'
                          }`}
                        >
                          {a.canRefund ? '✓ Can Refund' : 'No Refund'}
                        </button>
                        <button
                          onClick={() => handleToggleAdmin(a.id)}
                          className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white cursor-pointer"
                        >
                          {a.status === 'ACTIVE' ? 'Suspend' : 'Activate'}
                        </button>
                        <button
                          onClick={() => handleDeleteAdmin(a.id)}
                          className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/25 text-rose-400 cursor-pointer"
                          title="Remove Admin"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <form onSubmit={handleAddAdmin} className="lg:col-span-4 bg-[#111827] border border-slate-800 rounded-3xl p-5 space-y-3.5 h-fit">
                <h4 className="font-black text-sm text-white flex items-center gap-2">
                  <Plus className="w-4 h-4 text-amber-400" /> Provision New Branch Admin
                </h4>
                <input
                  type="text"
                  required
                  placeholder="Admin Full Name"
                  value={newAdmin.name}
                  onChange={(e) => setNewAdmin({ ...newAdmin, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-semibold text-white"
                />
                <input
                  type="tel"
                  required
                  placeholder="Mobile Number"
                  value={newAdmin.phone}
                  onChange={(e) => setNewAdmin({ ...newAdmin, phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-semibold text-white"
                />
                <select
                  value={newAdmin.role}
                  onChange={(e) => setNewAdmin({ ...newAdmin, role: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-semibold text-white"
                >
                  <option>Branch Manager</option>
                  <option>Ticketing Executive</option>
                  <option>Highway Desk Admin</option>
                  <option>Accounts Auditor</option>
                </select>
                <select
                  value={newAdmin.branch}
                  onChange={(e) => setNewAdmin({ ...newAdmin, branch: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-semibold text-white"
                >
                  <option>CBS Main Counter</option>
                  <option>Dabholkar Corner Desk</option>
                  <option>Kawala Naka Hub</option>
                  <option>Tawade Hotel NH4</option>
                </select>
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 font-black text-xs uppercase tracking-wider cursor-pointer"
                >
                  Create Admin Credentials
                </button>
              </form>
            </div>
          )}

          {/* === 3. OPERATORS & COUPONS MASTER === */}
          {activeNav === 'operators' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 bg-[#111827] border border-slate-800 rounded-3xl p-5 sm:p-6 space-y-4">
                <h3 className="font-black text-base text-white flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-amber-400" /> Partner Operator Commissions
                </h3>
                <div className="space-y-2.5">
                  {operators.map(op => (
                    <div key={op.id} className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <div className="font-black text-xs text-white">{op.name}</div>
                        <div className="text-[11px] text-slate-400">{op.type} • {op.bookings} tickets/mo</div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1 bg-slate-800 px-2.5 py-1 rounded-lg">
                          <span className="text-[10px] text-slate-400 font-bold">Comm:</span>
                          <input
                            type="number"
                            min={1}
                            max={25}
                            value={op.commission}
                            onChange={(e) => setOperators(operators.map(o => o.id === op.id ? { ...o, commission: Number(e.target.value) } : o))}
                            className="w-10 bg-transparent text-amber-300 font-black text-xs text-center focus:outline-hidden"
                          />
                          <span className="text-[10px] text-amber-300 font-bold">%</span>
                        </div>
                        <button
                          onClick={() => {
                            setOperators(operators.map(o => o.id === op.id ? { ...o, active: !o.active } : o));
                            addLog(`Toggled partner operator ${op.name}`, 'info');
                          }}
                          className={`px-2.5 py-1 rounded-full text-[10px] font-black cursor-pointer ${
                            op.active ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'
                          }`}
                        >
                          {op.active ? 'ACTIVE' : 'PAUSED'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#111827] border border-slate-800 rounded-3xl p-5 sm:p-6 space-y-4">
                <h3 className="font-black text-base text-white flex items-center gap-2">
                  <Tag className="w-4 h-4 text-amber-400" /> Global Promo Codes
                </h3>
                <form onSubmit={handleAddCoupon} className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    required
                    placeholder="CODE (e.g. FEST20)"
                    value={newCoupon.code}
                    onChange={(e) => setNewCoupon({ ...newCoupon, code: e.target.value })}
                    className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-bold uppercase text-white"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Offer (e.g. ₹200 Off)"
                    value={newCoupon.discount}
                    onChange={(e) => setNewCoupon({ ...newCoupon, discount: e.target.value })}
                    className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-semibold text-white"
                  />
                  <button
                    type="submit"
                    className="col-span-2 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs cursor-pointer"
                  >
                    + Launch New Promo Code
                  </button>
                </form>

                <div className="space-y-2">
                  {coupons.map((c, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-between">
                      <div>
                        <span className="font-black text-xs text-amber-300 tracking-wider">{c.code}</span>
                        <span className="text-[11px] text-slate-300 ml-2">{c.discount}</span>
                        <div className="text-[10px] text-slate-500">{c.category} • {c.uses} redemptions</div>
                      </div>
                      <button
                        onClick={() => setCoupons(coupons.map((item, i) => i === idx ? { ...item, active: !item.active } : item))}
                        className={`px-2.5 py-1 rounded-lg text-[10px] font-black cursor-pointer ${
                          c.active ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-800 text-slate-400'
                        }`}
                      >
                        {c.active ? 'LIVE' : 'OFF'}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* === 4. PAYMENT GATEWAY MASTER CONTROL === */}
          {activeNav === 'gateways' && (
            <div className="bg-[#111827] border border-slate-800 rounded-3xl p-5 sm:p-7 max-w-4xl space-y-5">
              <div>
                <h3 className="text-lg font-black text-white">Live Payment Gateway & UPI Settlement Control</h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Any toggle or UPI ID saved here updates the live customer Booking Checkout Modal immediately.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {[
                  { key: 'upiEnabled', title: 'UPI & QR Code Scanner', sub: 'GPay, PhonePe, Paytm, BHIM' },
                  { key: 'cardEnabled', title: 'Credit & Debit Cards', sub: 'Visa, Mastercard, RuPay' },
                  { key: 'netBankingEnabled', title: 'Net Banking Gateway', sub: 'SBI, HDFC, ICICI, BOM' },
                  { key: 'emiEnabled', title: '0% No-Cost EMI Plans', sub: '3–12 Mos Bank & Bajaj Finserv' },
                  { key: 'counterPayEnabled', title: 'Pay at CBS Counter', sub: 'Cash / POS Desk Reservation' },
                ].map(item => {
                  const on = settings[item.key];
                  return (
                    <div key={item.key} className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center justify-between gap-3">
                      <div>
                        <div className="text-xs font-black text-white">{item.title}</div>
                        <div className="text-[11px] text-slate-400">{item.sub}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSettings({ ...settings, [item.key]: !on })}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-black cursor-pointer transition ${
                          on ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-400'
                        }`}
                      >
                        {on ? <ToggleRight className="w-4 h-4" /> : <ToggleLeft className="w-4 h-4" />}
                        {on ? 'ON' : 'OFF'}
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div>
                  <label className="text-[11px] font-bold text-slate-400 uppercase block mb-1">Merchant UPI ID</label>
                  <input
                    type="text"
                    value={settings.upiId}
                    onChange={(e) => setSettings({ ...settings, upiId: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-bold text-amber-300"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-slate-400 uppercase block mb-1">Base Commission (%)</label>
                  <input
                    type="number"
                    min={1}
                    max={25}
                    value={settings.agencyCommissionPct}
                    onChange={(e) => setSettings({ ...settings, agencyCommissionPct: Number(e.target.value) })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-bold text-white"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-slate-400 uppercase block mb-1">Settlement Account</label>
                  <input
                    type="text"
                    value={settings.settlementBank}
                    onChange={(e) => setSettings({ ...settings, settlementBank: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-semibold text-slate-200"
                  />
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-blue-500/10 border border-blue-500/30 space-y-3">
                <div>
                  <div className="text-xs font-black text-sky-300 uppercase tracking-wider">Razorpay Payment Gateway & Google Sign-In Keys</div>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    Enter your Razorpay Test/Live API keys to open real Razorpay Checkout & trigger automatic User + Admin Email/WhatsApp alerts on payment success.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Razorpay Key ID</label>
                    <input
                      type="text"
                      value={settings.razorpayKeyId || ''}
                      onChange={(e) => setSettings({ ...settings, razorpayKeyId: e.target.value })}
                      placeholder="rzp_test_xxxxxxxxxxxx"
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-semibold text-amber-300"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Razorpay Key Secret</label>
                    <input
                      type="password"
                      value={settings.razorpayKeySecret || ''}
                      onChange={(e) => setSettings({ ...settings, razorpayKeySecret: e.target.value })}
                      placeholder="Razorpay API Secret"
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-semibold text-white"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Google OAuth Client ID</label>
                    <input
                      type="text"
                      value={settings.googleClientId || ''}
                      onChange={(e) => setSettings({ ...settings, googleClientId: e.target.value })}
                      placeholder="xxxx.apps.googleusercontent.com"
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-semibold text-sky-300"
                    />
                  </div>
                </div>
              </div>

              <button
                onClick={handleSaveGateway}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 hover:brightness-105 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-amber-500/20 flex items-center gap-2 cursor-pointer"
              >
                <Save className="w-4 h-4" />
                Save & Push Live to Checkout
              </button>
            </div>
          )}

          {/* === 5. EMAIL (SMTP) & WHATSAPP CONFIGURATION === */}
          {activeNav === 'notifications' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Email SMTP Config */}
                <div className="lg:col-span-7 bg-[#111827] border border-slate-800 rounded-3xl p-5 sm:p-6 space-y-4">
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-800">
                    <div>
                      <h3 className="text-base font-black text-white flex items-center gap-2">
                        <Mail className="w-4 h-4 text-amber-400" /> Email SMTP Configuration (Auto E-Ticket)
                      </h3>
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        Automatically sends HTML Boarding Pass to customer email when a ticket is booked.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setNotifConfig({ ...notifConfig, emailEnabled: !notifConfig.emailEnabled })}
                      className={`px-3 py-1 rounded-full text-xs font-black cursor-pointer ${
                        notifConfig.emailEnabled ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {notifConfig.emailEnabled ? 'EMAIL ON' : 'EMAIL OFF'}
                    </button>
                  </div>

                  {/* 1-Click SMTP Provider Presets */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[10px] font-bold text-slate-400 uppercase mr-1">Quick Preset:</span>
                    {[
                      { label: 'Gmail', host: 'smtp.gmail.com', port: 587, secure: false },
                      { label: 'Gmail SSL (465)', host: 'smtp.gmail.com', port: 465, secure: true },
                      { label: 'Outlook / Hotmail', host: 'smtp.office365.com', port: 587, secure: false },
                      { label: 'Brevo (Free 300/day)', host: 'smtp-relay.brevo.com', port: 587, secure: false, fromEmail: 'rajutravels09@gmail.com' },
                    ].map(p => (
                      <button
                        key={p.label}
                        type="button"
                        onClick={() => setNotifConfig({
                          ...notifConfig,
                          smtpHost: p.host,
                          smtpPort: p.port,
                          smtpSecure: p.secure,
                          ...(p.fromEmail ? { fromEmail: p.fromEmail } : {})
                        })}
                        className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-[10px] font-bold text-amber-300 cursor-pointer"
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">SMTP Host</label>
                      <input
                        type="text"
                        value={notifConfig.smtpHost}
                        onChange={(e) => setNotifConfig({ ...notifConfig, smtpHost: e.target.value })}
                        placeholder="smtp.gmail.com"
                        className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-semibold text-white"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">SMTP Port</label>
                      <input
                        type="number"
                        value={notifConfig.smtpPort}
                        onChange={(e) => setNotifConfig({ ...notifConfig, smtpPort: Number(e.target.value) })}
                        placeholder="587"
                        className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-semibold text-white"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">SMTP Login (Brevo Login / Gmail)</label>
                      <input
                        type="text"
                        value={notifConfig.smtpUser}
                        onChange={(e) => setNotifConfig({ ...notifConfig, smtpUser: e.target.value })}
                        placeholder="e.g. xxxxx@smtp-brevo.com"
                        className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-semibold text-amber-300"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">SMTP Key / Password</label>
                      <input
                        type="password"
                        value={notifConfig.smtpPass}
                        onChange={(e) => setNotifConfig({ ...notifConfig, smtpPass: e.target.value })}
                        placeholder="xsmtpsib-... (Brevo SMTP Key)"
                        className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-semibold text-white"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-sky-300 uppercase block mb-1">Verified Sender Email (From)</label>
                      <input
                        type="email"
                        value={notifConfig.fromEmail || 'rajutravels09@gmail.com'}
                        onChange={(e) => setNotifConfig({ ...notifConfig, fromEmail: e.target.value })}
                        placeholder="rajutravels09@gmail.com"
                        className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-sky-500/40 text-xs font-semibold text-sky-200"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Sender Display Name</label>
                      <input
                        type="text"
                        value={notifConfig.fromName}
                        onChange={(e) => setNotifConfig({ ...notifConfig, fromName: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-semibold text-white"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-amber-300 uppercase block mb-1">Admin Alert Email (On Payment Success)</label>
                      <input
                        type="email"
                        value={notifConfig.adminEmail || ''}
                        onChange={(e) => setNotifConfig({ ...notifConfig, adminEmail: e.target.value })}
                        placeholder="admin@rajutoursandtravels.com"
                        className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-amber-500/40 text-xs font-semibold text-amber-200"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-emerald-300 uppercase block mb-1">Admin Alert WhatsApp (With 91)</label>
                      <input
                        type="text"
                        value={notifConfig.adminWhatsappNumber || ''}
                        onChange={(e) => setNotifConfig({ ...notifConfig, adminWhatsappNumber: e.target.value })}
                        placeholder="919822012345"
                        className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-emerald-500/40 text-xs font-semibold text-emerald-200"
                      />
                    </div>
                  </div>

                  {/* Verify SMTP Connection Button */}
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handleVerifySmtp}
                      disabled={verifyingSmtp}
                      className="px-4 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 font-black text-xs cursor-pointer"
                    >
                      {verifyingSmtp ? 'Testing SMTP Login...' : '✓ Verify Real SMTP Login'}
                    </button>
                    <button
                      type="button"
                      onClick={handleSaveNotifConfig}
                      className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs cursor-pointer"
                    >
                      Save SMTP Credentials
                    </button>
                  </div>

                  {smtpVerifyStatus && (
                    <div className={`text-xs font-bold p-2.5 rounded-xl border ${
                      smtpVerifyStatus.ok
                        ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300'
                        : 'bg-rose-500/15 border-rose-500/30 text-rose-300'
                    }`}>
                      {smtpVerifyStatus.message}
                    </div>
                  )}

                  <div className="text-[11px] text-slate-300 bg-slate-900/90 border border-slate-800 p-3 rounded-xl space-y-1">
                    <strong className="text-amber-300 block">How to get your real 16-digit Gmail App Password (1 min):</strong>
                    <div>1. Open <a href="https://myaccount.google.com/apppasswords" target="_blank" rel="noreferrer" className="text-sky-400 underline">myaccount.google.com/apppasswords</a> (2-Step Verification must be ON).</div>
                    <div>2. Type App Name <strong>Raju Tours & Travels</strong> ➔ click <strong>Create</strong> ➔ copy the 16-letter code.</div>
                    <div>3. Paste your real Gmail & 16-letter code above ➔ click <strong>Verify Real SMTP Login</strong> ➔ <strong>Save</strong>!</div>
                  </div>

                  {/* Send Test Email */}
                  <form onSubmit={handleSendTestEmail} className="pt-2 border-t border-slate-800 space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase block">Verify SMTP by Sending Test Ticket Email</label>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="email"
                        required
                        placeholder="Enter your email to receive a test ticket..."
                        value={testEmailTo}
                        onChange={(e) => setTestEmailTo(e.target.value)}
                        className="flex-1 px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-semibold text-white"
                      />
                      <button
                        type="submit"
                        disabled={sendingTest}
                        className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-black text-xs flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Send className="w-3.5 h-3.5" />
                        {sendingTest ? 'Sending...' : 'Send Test Email'}
                      </button>
                    </div>
                    {testEmailStatus && (
                      <div className={`text-xs font-bold p-2.5 rounded-xl border ${
                        testEmailStatus.status === 'SENT'
                          ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300'
                          : testEmailStatus.status === 'DEMO_LOGGED'
                          ? 'bg-amber-500/15 border-amber-500/30 text-amber-300'
                          : 'bg-rose-500/15 border-rose-500/30 text-rose-300'
                      }`}>
                        [{testEmailStatus.status}] {testEmailStatus.message}
                      </div>
                    )}
                  </form>
                </div>

                {/* WhatsApp Ticket Config */}
                <div className="lg:col-span-5 bg-[#111827] border border-slate-800 rounded-3xl p-5 sm:p-6 space-y-4 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-800">
                      <div>
                        <h3 className="text-base font-black text-white flex items-center gap-2">
                          <MessageSquare className="w-4 h-4 text-emerald-400" /> WhatsApp Ticket Dispatch
                        </h3>
                        <p className="text-[11px] text-slate-400 mt-0.5">Send boarding pass to customer mobile</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setNotifConfig({ ...notifConfig, whatsappEnabled: !notifConfig.whatsappEnabled })}
                        className={`px-3 py-1 rounded-full text-xs font-black cursor-pointer ${
                          notifConfig.whatsappEnabled ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-400'
                        }`}
                      >
                        {notifConfig.whatsappEnabled ? 'WA ON' : 'WA OFF'}
                      </button>
                    </div>

                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Delivery Mode</label>
                      <select
                        value={notifConfig.whatsappProvider}
                        onChange={(e) => setNotifConfig({ ...notifConfig, whatsappProvider: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-bold text-white"
                      >
                        <option value="wa_link">Direct WhatsApp App/Web Link (Free & Instant)</option>
                        <option value="cloud_api">Meta WhatsApp Business Cloud API (Auto Background)</option>
                        <option value="twilio">Twilio WhatsApp API (Auto Background / Free Sandbox)</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Agency WhatsApp Helpline (with 91)</label>
                      <input
                        type="text"
                        value={notifConfig.agencyWhatsappNumber}
                        onChange={(e) => setNotifConfig({ ...notifConfig, agencyWhatsappNumber: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-semibold text-white"
                      />
                    </div>

                    {notifConfig.whatsappProvider === 'cloud_api' && (
                      <div className="space-y-3 p-3 rounded-2xl bg-slate-900/90 border border-slate-800">
                        <div>
                          <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Meta Phone Number ID</label>
                          <input
                            type="text"
                            placeholder="e.g. 104928172635412"
                            value={notifConfig.whatsappPhoneId}
                            onChange={(e) => setNotifConfig({ ...notifConfig, whatsappPhoneId: e.target.value })}
                            className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs font-semibold text-white"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Meta Permanent Access Token</label>
                          <input
                            type="password"
                            placeholder="EAAG..."
                            value={notifConfig.whatsappToken}
                            onChange={(e) => setNotifConfig({ ...notifConfig, whatsappToken: e.target.value })}
                            className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs font-semibold text-white"
                          />
                        </div>
                      </div>
                    )}

                    {notifConfig.whatsappProvider === 'twilio' && (
                      <div className="space-y-2.5 p-3 rounded-2xl bg-slate-900/90 border border-slate-800">
                        <div>
                          <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Twilio Account SID</label>
                          <input
                            type="text"
                            placeholder="ACxxxxxxxxxxxxxxxx"
                            value={notifConfig.twilioAccountSid || ''}
                            onChange={(e) => setNotifConfig({ ...notifConfig, twilioAccountSid: e.target.value })}
                            className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs font-semibold text-white"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Twilio Auth Token</label>
                          <input
                            type="password"
                            placeholder="Your Twilio Auth Token"
                            value={notifConfig.twilioAuthToken || ''}
                            onChange={(e) => setNotifConfig({ ...notifConfig, twilioAuthToken: e.target.value })}
                            className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs font-semibold text-white"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Twilio WhatsApp From Number</label>
                          <input
                            type="text"
                            placeholder="whatsapp:+14155238886"
                            value={notifConfig.twilioWhatsappFrom || 'whatsapp:+14155238886'}
                            onChange={(e) => setNotifConfig({ ...notifConfig, twilioWhatsappFrom: e.target.value })}
                            className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs font-semibold text-white"
                          />
                        </div>
                      </div>
                    )}

                    <label className="flex items-center justify-between p-3 rounded-xl bg-slate-900/80 border border-slate-800 cursor-pointer">
                      <span className="text-xs font-bold text-slate-200">Auto-open WhatsApp chat after booking</span>
                      <input
                        type="checkbox"
                        checked={Boolean(notifConfig.autoOpenWhatsapp)}
                        onChange={(e) => setNotifConfig({ ...notifConfig, autoOpenWhatsapp: e.target.checked })}
                        className="w-4 h-4 rounded"
                      />
                    </label>

                    {/* Live Test WhatsApp Form */}
                    <form onSubmit={handleSendTestWhatsApp} className="pt-2 border-t border-slate-800 space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase block">Send Real Test WhatsApp Message</label>
                      <div className="flex gap-2">
                        <input
                          type="tel"
                          required
                          placeholder="10-digit WhatsApp No."
                          value={testWaPhone}
                          onChange={(e) => setTestWaPhone(e.target.value)}
                          className="flex-1 px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-semibold text-white"
                        />
                        <button
                          type="submit"
                          disabled={sendingWaTest}
                          className="px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs cursor-pointer shrink-0"
                        >
                          {sendingWaTest ? '...' : 'Test WA'}
                        </button>
                      </div>
                      {testWaStatus && (
                        <div className={`text-[11px] font-bold p-2 rounded-xl border ${
                          testWaStatus.status === 'SENT' || testWaStatus.status === 'READY_WA_LINK'
                            ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300'
                            : 'bg-rose-500/15 border-rose-500/30 text-rose-300'
                        }`}>
                          [{testWaStatus.status}] {testWaStatus.message}
                        </div>
                      )}
                    </form>
                  </div>

                  <button
                    onClick={handleSaveNotifConfig}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Save className="w-4 h-4" />
                    Save Email & WhatsApp Config
                  </button>
                </div>
              </div>

              {/* Notification Dispatch Logs Table from SQLite */}
              <div className="bg-[#111827] border border-slate-800 rounded-3xl overflow-hidden">
                <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between">
                  <h4 className="font-black text-sm text-white">Live Email & WhatsApp Dispatch Log (SQLite)</h4>
                  <span className="text-xs font-bold text-amber-300">{notifLogs.length} Recent Dispatches</span>
                </div>
                {notifLogs.length === 0 ? (
                  <div className="p-6 text-center text-xs text-slate-400">
                    Book a ticket or send a test email above to see live Email & WhatsApp dispatch records here.
                  </div>
                ) : (
                  <div className="divide-y divide-slate-800/80">
                    {notifLogs.map(log => (
                      <div key={log.id} className="p-4 flex flex-wrap items-center justify-between gap-2 text-xs">
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                              log.channel === 'EMAIL' ? 'bg-sky-500/20 text-sky-300' : 'bg-emerald-500/20 text-emerald-300'
                            }`}>
                              {log.channel}
                            </span>
                            <span className="font-black text-white">{log.recipient}</span>
                            <span className="text-slate-400">PNR #{log.booking_id}</span>
                          </div>
                          <p className="text-[11px] text-slate-400 truncate max-w-xl">{log.subject || log.message_preview}</p>
                        </div>
                        <span className={`px-2.5 py-1 rounded-lg text-[10px] font-black ${
                          log.status === 'SENT'
                            ? 'bg-emerald-500/20 text-emerald-300'
                            : log.status === 'FAILED'
                            ? 'bg-rose-500/20 text-rose-300'
                            : 'bg-amber-500/20 text-amber-300'
                        }`}>
                          {log.status}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* === 6. SECURITY AUDIT LOGS & BACKUP === */}
          {activeNav === 'audit' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 bg-[#111827] border border-slate-800 rounded-2xl p-4 sm:p-5">
                <div>
                  <h3 className="text-base font-black text-white">Enterprise Audit Trail & Master Backup</h3>
                  <p className="text-xs text-slate-400">Tracks every payment config edit, admin change & export action</p>
                </div>
                <button
                  onClick={handleExportSystem}
                  className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-4 h-4" /> Download Master JSON Backup
                </button>
              </div>

              <div className="bg-[#111827] border border-slate-800 rounded-3xl divide-y divide-slate-800/80 overflow-hidden">
                {auditLogs.map(log => (
                  <div key={log.id} className="p-4 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-3">
                      <span className={`w-2 h-2 rounded-full shrink-0 ${
                        log.level === 'success' ? 'bg-emerald-400' : log.level === 'warn' ? 'bg-amber-400' : 'bg-sky-400'
                      }`} />
                      <div>
                        <span className="font-bold text-white">{log.action}</span>
                        <span className="text-slate-400 ml-2">by {log.actor}</span>
                      </div>
                    </div>
                    <span className="text-[11px] font-mono text-slate-500">{log.time} • {log.id}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
}
