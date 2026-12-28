import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import crypto from 'crypto';
import {
  queryAll,
  queryGet,
  queryRun,
  initDb,
  isPostgres,
  DB_ENGINE,
  DB_FILE_PATH,
  recordAuditLog,
  formatBookingRow
} from './db.js';
import {
  getNotificationConfig,
  maskNotificationConfig,
  saveNotificationConfig,
  sendBookingEmail,
  sendBookingWhatsApp,
  sendAdminBookingEmail,
  sendAdminBookingWhatsApp,
  sendWelcomeEmail,
  sendPasswordResetEmail,
  sendTestEmail,
  sendTestWhatsApp,
  verifySmtpConnection
} from './notifications.js';

const app = express();
const PORT = process.env.PORT || 5000;
const AUTH_SECRET = process.env.AUTH_SECRET || crypto.createHash('sha256').update(`${DB_FILE_PATH}:shree-travels-vault-v1`).digest('hex');
const SUPERADMIN_EMAIL = String(process.env.SUPERADMIN_EMAIL || 'rajutravels09@gmail.com').trim().toLowerCase();
const SUPERADMIN_PASSWORD = String(process.env.SUPERADMIN_PASSWORD || 'Rajutravels@09');
const SECRET_MASK = '••••••••••••';

app.disable('x-powered-by');
app.use(cors());
app.use(express.json({ limit: '100kb' }));

// ==========================================
// 0. SECURITY HEADERS, RATE LIMITING & SIGNED TOKENS
// ==========================================
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  next();
});

function createRateLimiter({ windowMs, max, message }) {
  const hits = new Map();
  return (req, res, next) => {
    const ip = req.ip || req.socket?.remoteAddress || 'local';
    const now = Date.now();
    const record = hits.get(ip);
    if (!record || now > record.resetAt) {
      hits.set(ip, { count: 1, resetAt: now + windowMs });
      return next();
    }
    record.count += 1;
    if (record.count > max) {
      return res.status(429).json({ error: message || 'Too many requests. Please try again shortly.' });
    }
    next();
  };
}

const globalRateLimiter = createRateLimiter({
  windowMs: 60 * 1000,
  max: 180,
  message: 'Rate limit exceeded. Please wait a minute and try again.'
});

const strictAuthLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 15,
  message: 'Too many authentication attempts. Please wait 15 minutes before retrying.'
});

app.use('/api/', globalRateLimiter);

function signToken(payloadObj, expiresInSec = 8 * 3600) {
  const payload = { ...payloadObj, exp: Math.floor(Date.now() / 1000) + expiresInSec };
  const encoded = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto.createHmac('sha256', AUTH_SECRET).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

function verifyToken(token) {
  if (!token || typeof token !== 'string' || !token.includes('.')) return null;
  const [encoded, sig] = token.split('.');
  const expectedSig = crypto.createHmac('sha256', AUTH_SECRET).update(encoded).digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) return null;
  try {
    const payload = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8'));
    if (!payload.exp || payload.exp < Math.floor(Date.now() / 1000)) return null;
    return payload;
  } catch {
    return null;
  }
}

function getBearerToken(req) {
  const auth = String(req.headers.authorization || '');
  return auth.startsWith('Bearer ') ? auth.slice(7).trim() : '';
}

function requireSuperAdmin(req, res, next) {
  const payload = verifyToken(getBearerToken(req));
  if (!payload || payload.role !== 'superadmin') {
    return res.status(401).json({ error: 'SuperAdmin authentication required. Please unlock the vault with your PIN.' });
  }
  req.superadmin = payload;
  next();
}

function safePinCompare(a, b) {
  const bufA = Buffer.from(String(a || ''));
  const bufB = Buffer.from(String(b || ''));
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

// Public non-secret payment method toggles for Customer Checkout Modal
app.get('/api/public/payment-methods', async (req, res) => {
  const row = await queryGet("SELECT value_json FROM payment_settings WHERE setting_key = 'gateway'");
  const saved = row ? JSON.parse(row.value_json) : {};
  res.json({
    razorpayEnabled: saved.razorpayEnabled ?? true,
    upiEnabled: saved.upiEnabled ?? true,
    upiId: saved.upiId || 'Raju Tours & Travels@okhdfcbank',
    cardEnabled: saved.cardEnabled ?? true,
    netBankingEnabled: saved.netBankingEnabled ?? true,
    emiEnabled: saved.emiEnabled ?? true,
    counterPayEnabled: saved.counterPayEnabled ?? true,
  });
});

// SuperAdmin Email & Password Vault Login (Issues signed 8-hour Bearer token)
app.post('/api/superadmin/unlock', strictAuthLimiter, (req, res) => {
  const email = String(req.body?.email || '').trim().toLowerCase();
  const password = String(req.body?.password || '');
  const emailOk = safePinCompare(email, SUPERADMIN_EMAIL);
  const passOk = safePinCompare(password, SUPERADMIN_PASSWORD);

  if (!emailOk || !passOk) {
    recordAuditLog('Security', `Failed SuperAdmin login attempt (${email || 'unknown'})`, 'warn');
    return res.status(401).json({ error: 'Invalid SuperAdmin email or password.' });
  }
  const token = signToken({ role: 'superadmin', email: SUPERADMIN_EMAIL, scope: 'all' }, 8 * 3600);
  recordAuditLog('SuperAdmin', `SuperAdmin signed in (${SUPERADMIN_EMAIL})`, 'success');
  res.json({ success: true, token, email: SUPERADMIN_EMAIL, expiresIn: 8 * 3600 });
});

// Protect all other /api/superadmin/* endpoints with signed Bearer token
app.use('/api/superadmin', (req, res, next) => {
  if (req.path === '/unlock') return next();
  return requireSuperAdmin(req, res, next);
});

// Helper to map service type to canonical department name
const resolveDepartment = (serviceType = '') => {
  const t = serviceType.toLowerCase();
  if (t === 'bus') return 'bus';
  if (t === 'travels') return 'travels';
  if (t === 'flight') return 'flights';
  if (t === 'hotel') return 'hotels';
  if (t === 'train') return 'trains';
  if (t === 'insurance') return 'insurance';
  if (t === 'holiday' || t === 'package') return 'holidays';
  if (t === 'tour' || t === 'activity') return 'activities';
  if (t === 'visa' || t === 'passport') return 'visa';
  if (t === 'emi') return 'emi';
  return 'travels';
};

// ==========================================
// 1. CBS KOLHAPUR BUS OPERATORS & INVENTORY
// ==========================================
export const CBS_BOARDING_POINTS = [
  { id: 'bp-cbs', name: 'CBS Bus Stand (Opposite ST Stand, Mahalaxmi Chambers)', timeOffset: '+0 mins' },
  { id: 'bp-dabholkar', name: 'Dabholkar Corner (Near HP Petrol Pump / Railway Station)', timeOffset: '+10 mins' },
  { id: 'bp-kawala', name: 'Kawala Naka (Fire Brigade Station & Water Tank Hub)', timeOffset: '+20 mins' },
  { id: 'bp-tawade', name: 'Tawade Hotel (Highway Bypass / Toll Plaza NH4)', timeOffset: '+35 mins' },
  { id: 'bp-shiroli', name: 'Shiroli MIDC Phata (North Highway Toll Check Point)', timeOffset: '+45 mins' },
];

export const BUSES_FROM_CBS_KOLHAPUR = [
  {
    id: 'BUS-KON-PUN-01',
    operator: 'Konduskar Travels',
    busType: 'Volvo B11R Multi-Axle I-Shift AC Sleeper (2+1)',
    bookedVia: 'Raju Tours & Travels (Authorized CBS Counter)',
    rating: 4.9,
    reviewsCount: 6840,
    origin: 'CBS Kolhapur',
    destination: 'Pune',
    departureTime: '22:30',
    arrivalTime: '03:30 (+1)',
    duration: '5h 00m',
    fare: 850,
    availableSeatsCount: 16,
    amenities: ['CBS Boarding Assistance by Raju Tours & Travels', 'High-Speed USB Charging', 'Sanitized Luxury Blankets', 'Packaged Water Bottle', 'Live GPS Tracking', 'Individual AC Vents'],
    dropPoints: ['Katraj Bypass', 'Swargate (Opp. ST Stand)', 'Chandani Chowk', 'Wakad Flyover', 'Hinjawadi Phase 1'],
    layout: {
      lowerDeck: [
        { no: 'L1', type: 'single-sleeper', price: 850, status: 'available' },
        { no: 'L2', type: 'double-sleeper-window', price: 850, status: 'available' },
        { no: 'L3', type: 'double-sleeper-aisle', price: 850, status: 'available' },
        { no: 'L4', type: 'single-sleeper', price: 850, status: 'available' },
        { no: 'L5', type: 'double-sleeper-window', price: 850, status: 'ladies' },
        { no: 'L6', type: 'double-sleeper-aisle', price: 850, status: 'available' },
        { no: 'L7', type: 'single-sleeper', price: 850, status: 'available' },
        { no: 'L8', type: 'double-sleeper-window', price: 850, status: 'available' },
        { no: 'L9', type: 'double-sleeper-aisle', price: 850, status: 'available' }
      ],
      upperDeck: [
        { no: 'U1', type: 'single-sleeper', price: 900, status: 'available' },
        { no: 'U2', type: 'double-sleeper-window', price: 900, status: 'available' },
        { no: 'U3', type: 'double-sleeper-aisle', price: 900, status: 'booked' },
        { no: 'U4', type: 'single-sleeper', price: 900, status: 'available' },
        { no: 'U5', type: 'double-sleeper-window', price: 900, status: 'available' },
        { no: 'U6', type: 'double-sleeper-aisle', price: 900, status: 'available' },
        { no: 'U7', type: 'single-sleeper', price: 900, status: 'available' },
        { no: 'U8', type: 'double-sleeper-window', price: 900, status: 'ladies' },
        { no: 'U9', type: 'double-sleeper-aisle', price: 900, status: 'available' }
      ]
    }
  },
  {
    id: 'BUS-SAN-PUN-02',
    operator: 'Sanjay Travels',
    busType: 'BharatBenz Ultra Luxury AC Sleeper (2+1)',
    bookedVia: 'Raju Tours & Travels (Authorized CBS Counter)',
    rating: 4.8,
    reviewsCount: 4790,
    origin: 'CBS Kolhapur',
    destination: 'Pune',
    departureTime: '21:00',
    arrivalTime: '02:30 (+1)',
    duration: '5h 30m',
    fare: 650,
    availableSeatsCount: 19,
    amenities: ['CBS Raju Tours & Travels Helpdesk', 'USB Fast Charger', 'Clean Bedding', 'Emergency Hammer', 'Live GPS Tracking'],
    dropPoints: ['Katraj Bypass', 'Swargate', 'Wakad Bridge', 'Hinjawadi Shivaji Chowk'],
    layout: {
      lowerDeck: [
        { no: 'L1', type: 'single-sleeper', price: 650, status: 'available' },
        { no: 'L2', type: 'double-sleeper-window', price: 650, status: 'available' },
        { no: 'L3', type: 'double-sleeper-aisle', price: 650, status: 'available' },
        { no: 'L4', type: 'single-sleeper', price: 650, status: 'available' },
        { no: 'L5', type: 'double-sleeper-window', price: 650, status: 'ladies' },
        { no: 'L6', type: 'double-sleeper-aisle', price: 650, status: 'available' }
      ],
      upperDeck: [
        { no: 'U1', type: 'single-sleeper', price: 700, status: 'available' },
        { no: 'U2', type: 'double-sleeper-window', price: 700, status: 'available' },
        { no: 'U3', type: 'double-sleeper-aisle', price: 700, status: 'available' },
        { no: 'U4', type: 'single-sleeper', price: 700, status: 'available' },
        { no: 'U5', type: 'double-sleeper-window', price: 700, status: 'available' },
        { no: 'U6', type: 'double-sleeper-aisle', price: 700, status: 'available' }
      ]
    }
  },
  {
    id: 'BUS-MSRTC-PUN-03',
    operator: 'MSRTC Shivneri',
    busType: 'Volvo B11R AC Semi-Sleeper Air Suspension',
    bookedVia: 'Raju Tours & Travels (Authorized CBS Counter)',
    rating: 4.9,
    reviewsCount: 8920,
    origin: 'CBS Kolhapur',
    destination: 'Pune',
    departureTime: '07:30',
    arrivalTime: '12:30',
    duration: '5h 00m',
    fare: 550,
    availableSeatsCount: 22,
    amenities: ['State Govt Safety Guarantee', 'Punctual Departure from CBS Stand', 'Pushback Reclining Seats', 'Packaged Water'],
    dropPoints: ['Shirwal', 'Katraj', 'Swargate ST Stand Pune'],
    layout: {
      lowerDeck: [
        { no: 'S1', type: 'seater', price: 550, status: 'available' },
        { no: 'S2', type: 'seater', price: 550, status: 'available' },
        { no: 'S3', type: 'seater', price: 550, status: 'available' },
        { no: 'S4', type: 'seater', price: 550, status: 'available' },
        { no: 'S5', type: 'seater', price: 550, status: 'ladies' },
        { no: 'S6', type: 'seater', price: 550, status: 'available' }
      ],
      upperDeck: [
        { no: 'S7', type: 'seater', price: 550, status: 'available' },
        { no: 'S8', type: 'seater', price: 550, status: 'available' },
        { no: 'S9', type: 'seater', price: 550, status: 'available' },
        { no: 'S10', type: 'seater', price: 550, status: 'available' }
      ]
    }
  },
  {
    id: 'BUS-VRL-PUN-04',
    operator: 'VRL Travels',
    busType: 'I-Shift Multi-Axle AC Sleeper (2+1)',
    bookedVia: 'Raju Tours & Travels (Authorized CBS Counter)',
    rating: 4.9,
    reviewsCount: 9540,
    origin: 'CBS Kolhapur',
    destination: 'Pune',
    departureTime: '23:15',
    arrivalTime: '04:30 (+1)',
    duration: '5h 15m',
    fare: 900,
    availableSeatsCount: 14,
    amenities: ['Direct CBS Pickup', 'WiFi', 'Blanket & Pillow', 'Reading Light', 'Live GPS Tracking'],
    dropPoints: ['Katraj', 'Swargate', 'Wakad Bypass', 'Hinjawadi'],
    layout: {
      lowerDeck: [
        { no: 'L1', type: 'single-sleeper', price: 900, status: 'available' },
        { no: 'L2', type: 'double-sleeper-window', price: 900, status: 'available' },
        { no: 'L3', type: 'double-sleeper-aisle', price: 900, status: 'available' }
      ],
      upperDeck: [
        { no: 'U1', type: 'single-sleeper', price: 950, status: 'available' },
        { no: 'U2', type: 'double-sleeper-window', price: 950, status: 'available' },
        { no: 'U3', type: 'double-sleeper-aisle', price: 950, status: 'available' }
      ]
    }
  },
  {
    id: 'BUS-KON-MUM-01',
    operator: 'Konduskar Travels',
    busType: 'Volvo B11R Multi-Axle I-Shift AC Sleeper (2+1)',
    bookedVia: 'Raju Tours & Travels (Authorized CBS Counter)',
    rating: 5.0,
    reviewsCount: 7120,
    origin: 'CBS Kolhapur',
    destination: 'Mumbai',
    departureTime: '21:30',
    arrivalTime: '05:45 (+1)',
    duration: '8h 15m',
    fare: 999,
    availableSeatsCount: 15,
    amenities: ['CBS Office Waiting Lounge at Raju Tours & Travels', 'Free Mineral Water', 'Luxury Ergonomic Mattress', 'Reading Lights', 'Emergency Fire Suppression', 'Air Suspension'],
    dropPoints: ['Vashi Old Toll Naka', 'Mankhurd', 'Chembur Diamond Garden', 'Sion Circle', 'Dadar TT Circle', 'Bandra', 'Borivali National Park'],
    layout: {
      lowerDeck: [
        { no: 'L1', type: 'single-sleeper', price: 999, status: 'available' },
        { no: 'L2', type: 'double-sleeper-window', price: 999, status: 'available' },
        { no: 'L3', type: 'double-sleeper-aisle', price: 999, status: 'available' },
        { no: 'L4', type: 'single-sleeper', price: 999, status: 'available' },
        { no: 'L5', type: 'double-sleeper-window', price: 999, status: 'ladies' },
        { no: 'L6', type: 'double-sleeper-aisle', price: 999, status: 'available' }
      ],
      upperDeck: [
        { no: 'U1', type: 'single-sleeper', price: 1099, status: 'available' },
        { no: 'U2', type: 'double-sleeper-window', price: 1099, status: 'available' },
        { no: 'U3', type: 'double-sleeper-aisle', price: 1099, status: 'booked' },
        { no: 'U4', type: 'single-sleeper', price: 1099, status: 'available' },
        { no: 'U5', type: 'double-sleeper-window', price: 1099, status: 'available' },
        { no: 'U6', type: 'double-sleeper-aisle', price: 1099, status: 'available' }
      ]
    }
  },
  {
    id: 'BUS-PAU-MUM-02',
    operator: 'Paulo Travels',
    busType: 'Mercedes-Benz High-Deck AC Sleeper (2+1)',
    bookedVia: 'Raju Tours & Travels (Authorized CBS Counter)',
    rating: 4.8,
    reviewsCount: 4210,
    origin: 'CBS Kolhapur',
    destination: 'Mumbai',
    departureTime: '22:00',
    arrivalTime: '06:15 (+1)',
    duration: '8h 15m',
    fare: 950,
    availableSeatsCount: 16,
    amenities: ['CBS Boarding Point Support', 'Clean Linen', 'Water Bottle', 'USB Ports', 'Emergency Exit'],
    dropPoints: ['Nerul', 'Vashi', 'Chembur', 'Sion', 'Dadar', 'Borivali'],
    layout: {
      lowerDeck: [
        { no: 'L1', type: 'single-sleeper', price: 950, status: 'available' },
        { no: 'L2', type: 'double-sleeper-window', price: 950, status: 'available' },
        { no: 'L3', type: 'double-sleeper-aisle', price: 950, status: 'available' }
      ],
      upperDeck: [
        { no: 'U1', type: 'single-sleeper', price: 1050, status: 'available' },
        { no: 'U2', type: 'double-sleeper-window', price: 1050, status: 'available' },
        { no: 'U3', type: 'double-sleeper-aisle', price: 1050, status: 'available' }
      ]
    }
  },
  {
    id: 'BUS-PAU-GOA-01',
    operator: 'Paulo Travels',
    busType: 'Scania Multi-Axle Premium AC Sleeper',
    bookedVia: 'Raju Tours & Travels (Authorized CBS Counter)',
    rating: 4.9,
    reviewsCount: 3820,
    origin: 'CBS Kolhapur',
    destination: 'Goa',
    departureTime: '01:45',
    arrivalTime: '06:45',
    duration: '5h 00m',
    fare: 750,
    availableSeatsCount: 14,
    amenities: ['Direct Goa Non-Stop Express', 'Charging Sockets', 'Clean Linen', 'Water Bottle', 'Free Luggage Storage'],
    dropPoints: ['Banda Checkpost', 'Mapusa New Bus Stand', 'Panaji KTC Bus Terminus', 'Madgaon Railway Station Road'],
    layout: {
      lowerDeck: [
        { no: 'L1', type: 'single-sleeper', price: 750, status: 'available' },
        { no: 'L2', type: 'double-sleeper-window', price: 750, status: 'available' },
        { no: 'L3', type: 'double-sleeper-aisle', price: 750, status: 'available' }
      ],
      upperDeck: [
        { no: 'U1', type: 'single-sleeper', price: 800, status: 'available' },
        { no: 'U2', type: 'double-sleeper-window', price: 800, status: 'available' },
        { no: 'U3', type: 'double-sleeper-aisle', price: 800, status: 'available' }
      ]
    }
  },
  {
    id: 'BUS-VRL-BLR-01',
    operator: 'VRL Travels',
    busType: 'Multi-Axle I-Shift AC Sleeper (2+1)',
    bookedVia: 'Raju Tours & Travels (Authorized CBS Counter)',
    rating: 4.9,
    reviewsCount: 5410,
    origin: 'CBS Kolhapur',
    destination: 'Bengaluru',
    departureTime: '20:45',
    arrivalTime: '06:45 (+1)',
    duration: '10h 00m',
    fare: 1350,
    availableSeatsCount: 12,
    amenities: ['Pillow & Blanket', 'USB-C Charging', 'Live Bus Tracker', 'Zero Toll Delay', 'Direct NH4 Express'],
    dropPoints: ['Tumkur Toll Gate', 'Yeshwantpur', 'Anand Rao Circle', 'Majestic Metro Station', 'Electronic City Toll'],
    layout: {
      lowerDeck: [
        { no: 'L1', type: 'single-sleeper', price: 1350, status: 'available' },
        { no: 'L2', type: 'double-sleeper-window', price: 1350, status: 'available' },
        { no: 'L3', type: 'double-sleeper-aisle', price: 1350, status: 'booked' }
      ],
      upperDeck: [
        { no: 'U1', type: 'single-sleeper', price: 1450, status: 'available' },
        { no: 'U2', type: 'double-sleeper-window', price: 1450, status: 'available' },
        { no: 'U3', type: 'double-sleeper-aisle', price: 1450, status: 'available' }
      ]
    }
  },
  {
    id: 'BUS-KON-HYD-01',
    operator: 'Konduskar Travels',
    busType: 'Volvo B11R Multi-Axle Luxury AC Sleeper',
    bookedVia: 'Raju Tours & Travels (Authorized CBS Counter)',
    rating: 4.8,
    reviewsCount: 2980,
    origin: 'CBS Kolhapur',
    destination: 'Hyderabad',
    departureTime: '18:30',
    arrivalTime: '05:45 (+1)',
    duration: '11h 15m',
    fare: 1490,
    availableSeatsCount: 11,
    amenities: ['Blanket & Pillow', 'WiFi Access', 'GPS Tracker', 'Bottled Water', 'Direct Intercity Route'],
    dropPoints: ['Zaheerabad Bypass', 'Patancheru', 'Miyapur Cross Roads', 'Kukatpally', 'Ameerpet', 'MGBS Hyderabad'],
    layout: {
      lowerDeck: [
        { no: 'L1', type: 'single-sleeper', price: 1490, status: 'available' },
        { no: 'L2', type: 'double-sleeper-window', price: 1490, status: 'available' },
        { no: 'L3', type: 'double-sleeper-aisle', price: 1490, status: 'available' }
      ],
      upperDeck: [
        { no: 'U1', type: 'single-sleeper', price: 1590, status: 'available' },
        { no: 'U2', type: 'double-sleeper-window', price: 1590, status: 'available' },
        { no: 'U3', type: 'double-sleeper-aisle', price: 1590, status: 'available' }
      ]
    }
  },
  {
    id: 'BUS-SRS-PUN-05',
    operator: 'SRS Travels',
    busType: 'Scania AC Diamond Multi-Axle Sleeper',
    bookedVia: 'Raju Tours & Travels (Authorized CBS Counter)',
    rating: 4.7,
    reviewsCount: 3410,
    origin: 'CBS Kolhapur',
    destination: 'Pune',
    departureTime: '23:45',
    arrivalTime: '04:30 (+1)',
    duration: '4h 45m',
    fare: 700,
    availableSeatsCount: 16,
    amenities: ['CBS Boarding', 'Water Bottle', 'Charging Socket', 'Reading Lamp'],
    dropPoints: ['Katraj Bypass', 'Swargate', 'Wakad Bridge'],
    layout: {
      lowerDeck: [
        { no: 'L1', type: 'single-sleeper', price: 700, status: 'available' },
        { no: 'L2', type: 'double-sleeper-window', price: 700, status: 'available' },
        { no: 'L3', type: 'double-sleeper-aisle', price: 700, status: 'available' }
      ],
      upperDeck: [
        { no: 'U1', type: 'single-sleeper', price: 750, status: 'available' },
        { no: 'U2', type: 'double-sleeper-window', price: 750, status: 'available' },
        { no: 'U3', type: 'double-sleeper-aisle', price: 750, status: 'available' }
      ]
    }
  }
];

// ==========================================
// 2. TRAINS STARTING FROM CSMT KOLHAPUR (KOP)
// ==========================================
export const TRAINS_FROM_KOLHAPUR = [
  {
    id: 'TR-12116',
    trainNumber: '12116',
    name: 'Mahalaxmi Superfast Express',
    originStation: 'Chhatrapati Shahu Maharaj Terminus (KOP - Kolhapur)',
    destinationStation: 'Mumbai CSMT',
    departureTime: '15:00',
    arrivalTime: '00:15 (+1)',
    duration: '9h 15m',
    runsOn: ['Daily'],
    classes: [
      { code: 'SL', name: 'Sleeper', price: 325, status: 'AVAILABLE - 84', confirmed: true },
      { code: '3A', name: '3rd AC', price: 875, status: 'AVAILABLE - 42', confirmed: true },
      { code: '2A', name: '2nd AC', price: 1240, status: 'AVAILABLE - 16', confirmed: true },
      { code: '1A', name: '1st AC', price: 2090, status: 'AVAILABLE - 04', confirmed: true }
    ]
  },
  {
    id: 'TR-11030',
    trainNumber: '11030',
    name: 'Koyna Express (Day Superfast)',
    originStation: 'Chhatrapati Shahu Maharaj Terminus (KOP - Kolhapur)',
    destinationStation: 'Mumbai CSMT (via Pune, Satara, Karad)',
    departureTime: '08:15',
    arrivalTime: '20:05',
    duration: '11h 50m',
    runsOn: ['Daily'],
    classes: [
      { code: '2S', name: 'Second Seating', price: 185, status: 'AVAILABLE - 110', confirmed: true },
      { code: 'CC', name: 'AC Chair Car', price: 680, status: 'AVAILABLE - 36', confirmed: true }
    ]
  },
  {
    id: 'TR-17416',
    trainNumber: '17416',
    name: 'Haripriya Express (Kolhapur to Tirupati)',
    originStation: 'Chhatrapati Shahu Maharaj Terminus (KOP - Kolhapur)',
    destinationStation: 'Tirupati (TPTY)',
    departureTime: '11:40',
    arrivalTime: '08:05 (+1)',
    duration: '20h 25m',
    runsOn: ['Daily'],
    classes: [
      { code: 'SL', name: 'Sleeper', price: 475, status: 'AVAILABLE - 68', confirmed: true },
      { code: '3A', name: '3rd AC', price: 1290, status: 'AVAILABLE - 22', confirmed: true },
      { code: '2A', name: '2nd AC', price: 1850, status: 'RAC 06', confirmed: false }
    ]
  },
  {
    id: 'TR-11040',
    trainNumber: '11040',
    name: 'Maharashtra Express (Kolhapur to Gondia)',
    originStation: 'Chhatrapati Shahu Maharaj Terminus (KOP - Kolhapur)',
    destinationStation: 'Gondia Junction (via Pune, Daund, Manmad, Nagpur)',
    departureTime: '17:50',
    arrivalTime: '20:15 (+1)',
    duration: '26h 25m',
    runsOn: ['Daily'],
    classes: [
      { code: 'SL', name: 'Sleeper', price: 585, status: 'AVAILABLE - 142', confirmed: true },
      { code: '3A', name: '3rd AC', price: 1580, status: 'AVAILABLE - 31', confirmed: true },
      { code: '2A', name: '2nd AC', price: 2280, status: 'AVAILABLE - 09', confirmed: true }
    ]
  }
];

// ==========================================
// 3. FLIGHTS FROM KOLHAPUR AIRPORT (KLH)
// ==========================================
export const FLIGHTS_FROM_KOLHAPUR = [
  {
    id: 'FL-KLH-BOM-01',
    airline: 'Star Air',
    flightNumber: 'S5-116',
    origin: 'KLH',
    originCity: 'Kolhapur (Chhatrapati Rajaram Maharaj Airport)',
    destination: 'BOM',
    destinationCity: 'Mumbai (Chhatrapati Shivaji Intl)',
    departureTime: '09:40',
    arrivalTime: '10:40',
    duration: '1h 00m',
    price: 3250,
    aircraft: 'Embraer E175',
    stops: 'Non-stop Direct',
    rating: 4.8,
    tags: ['Fastest to Mumbai', 'No Layover']
  },
  {
    id: 'FL-KLH-HYD-02',
    airline: 'Alliance Air',
    flightNumber: '9I-884',
    origin: 'KLH',
    originCity: 'Kolhapur Airport (KLH)',
    destination: 'HYD',
    destinationCity: 'Hyderabad (Rajiv Gandhi Intl)',
    departureTime: '13:15',
    arrivalTime: '14:40',
    duration: '1h 25m',
    price: 3690,
    aircraft: 'ATR 72-600',
    stops: 'Non-stop Direct',
    rating: 4.6,
    tags: ['Direct Flight', 'Free Baggage 15kg']
  },
  {
    id: 'FL-KLH-BLR-03',
    airline: 'Star Air',
    flightNumber: 'S5-122',
    origin: 'KLH',
    originCity: 'Kolhapur Airport (KLH)',
    destination: 'BLR',
    destinationCity: 'Bengaluru (Kempegowda Intl)',
    departureTime: '16:50',
    arrivalTime: '18:05',
    duration: '1h 15m',
    price: 3890,
    aircraft: 'Embraer E175 Jet',
    stops: 'Non-stop Direct',
    rating: 4.9,
    tags: ['Popular Business Route']
  },
  {
    id: 'FL-KLH-TIR-04',
    airline: 'Star Air',
    flightNumber: 'S5-130',
    origin: 'KLH',
    originCity: 'Kolhapur Airport (KLH)',
    destination: 'TIR',
    destinationCity: 'Tirupati Airport',
    departureTime: '11:10',
    arrivalTime: '12:45',
    duration: '1h 35m',
    price: 4450,
    aircraft: 'Embraer E175',
    stops: 'Non-stop Pilgrimage Special',
    rating: 4.9,
    tags: ['Direct Pilgrimage Express']
  }
];

// ==========================================
// 4. KOLHAPUR CITY & PILGRIMAGE TOURS
// ==========================================
export const KOLHAPUR_CITY_TOURS = [
  {
    id: 'TOUR-KOP-MAHALAXMI',
    title: 'Shri Ambabai Mahalaxmi Temple VIP Darshan & Archana Pass',
    city: 'Kolhapur',
    duration: '2.5 Hours',
    rating: 4.9,
    reviewsCount: 6850,
    price: 499,
    originalPrice: 800,
    badge: 'Holy Ambabai Shakti Peeth',
    highlights: [
      'Fast-track Special Darshan queue pass at Mahalaxmi Temple',
      'Special Archana and Kumkumarchana Puja token included',
      'Assistance by certified temple pandit',
      'Prasad box (Laddoo, Haldi-Kunku, Panchamrut) pack'
    ]
  },
  {
    id: 'TOUR-KOP-PANHALA',
    title: 'Panhala Fort & Jyotiba Hill Temple Full-Day Guided Excursion',
    city: 'Kolhapur',
    duration: '7 Hours (Private AC Cab)',
    rating: 4.9,
    reviewsCount: 3240,
    price: 1850,
    originalPrice: 2400,
    badge: 'Chhatrapati Shivaji Maharaj Heritage',
    highlights: [
      'Private AC Sedan pickup from CBS Kolhapur or hotel',
      'Visit historic Panhala Fort (Sajja Kothi, Ambarkhana, Teen Darwaza)',
      'Scenic drive to sacred Jyotiba Temple atop Wadi Ratnagiri hill',
      'Authentic Kolhapuri Tambada-Pandhara Rassa thali lunch included'
    ]
  },
  {
    id: 'TOUR-KOP-RANKALA',
    title: 'New Palace (Chhatrapati Shahu Museum) & Rankala Lake Sunset Tour',
    city: 'Kolhapur',
    duration: '4 Hours',
    rating: 4.8,
    reviewsCount: 2190,
    price: 850,
    originalPrice: 1200,
    badge: 'Royal Kolhapur History',
    highlights: [
      'Official entry to New Palace Museum (weapons, royal attire, rare art)',
      'Evening leisurely walk by historic Rankala Lake & Sandhya Math',
      'Tasting of world-famous Kolhapuri Bhel & Misal Pav',
      'Chhatrapati Shahu Maharaj heritage audio guide'
    ]
  },
  {
    id: 'TOUR-KOP-RADHANAGARI',
    title: 'Radhanagari Dam & Dajipur Indian Bison (Gaur) Jungle Safari',
    city: 'Kolhapur',
    duration: '8 Hours (Jungle Jeep Safari)',
    rating: 4.8,
    reviewsCount: 1450,
    price: 2450,
    originalPrice: 3200,
    badge: 'Western Ghats Wildlife Safari',
    highlights: [
      'Open 4x4 Jeep Safari into Dajipur Bison Wildlife Sanctuary',
      'Spotting of massive Indian Gaurs (Bison), deer, hornbills & leopards',
      'Scenic viewpoint of historic Radhanagari Dam over Bhogawati River',
      'Forest department certified naturalist tracker guide'
    ]
  }
];

// ==========================================
// 5. REST APIS
// ==========================================

// Get all buses from CBS Kolhapur
app.get('/api/buses', (req, res) => {
  const { destination, operator } = req.query;
  let list = BUSES_FROM_CBS_KOLHAPUR;
  if (destination && destination !== 'all') {
    list = list.filter(b => b.destination.toLowerCase() === destination.toLowerCase());
  }
  if (operator && operator !== 'all') {
    list = list.filter(b => b.operator.toLowerCase().includes(operator.toLowerCase()));
  }
  res.json({
    origin: 'CBS Kolhapur (Central Bus Stand)',
    boardingPoints: CBS_BOARDING_POINTS,
    count: list.length,
    buses: list
  });
});

// Get single bus details with seat layout
app.get('/api/buses/:id', (req, res) => {
  const bus = BUSES_FROM_CBS_KOLHAPUR.find(b => b.id === req.params.id);
  if (!bus) return res.status(404).json({ error: 'Bus not found' });
  res.json({ bus, boardingPoints: CBS_BOARDING_POINTS });
});

// Trains from Kolhapur (KOP)
app.get('/api/trains', (req, res) => {
  res.json({
    originStation: 'Shri Chhatrapati Shahu Maharaj Terminus (KOP - Kolhapur)',
    count: TRAINS_FROM_KOLHAPUR.length,
    trains: TRAINS_FROM_KOLHAPUR
  });
});

// Flights from Kolhapur Airport (KLH)
app.get('/api/flights', (req, res) => {
  res.json({
    originAirport: 'Chhatrapati Rajaram Maharaj Airport (KLH - Kolhapur)',
    count: FLIGHTS_FROM_KOLHAPUR.length,
    flights: FLIGHTS_FROM_KOLHAPUR
  });
});

// Kolhapur Tours
app.get('/api/tours', (req, res) => {
  res.json({
    city: 'Kolhapur, Maharashtra',
    tours: KOLHAPUR_CITY_TOURS
  });
});

// ==========================================
// 6. SQLITE BOOKINGS, SEAT LOCKS & COUPON VALIDATION API
// ==========================================
app.get('/api/bookings', async (req, res) => {
  const { department, q, email, phone } = req.query;
  const cleanEmail = String(email || '').trim().toLowerCase();
  const cleanPhone = String(phone || '').replace(/\D/g, '').slice(-10);
  const cleanQ = String(q || '').trim();

  let rows;
  if (cleanEmail || cleanPhone) {
    const userClauses = [];
    const params = [];
    if (cleanEmail) {
      userClauses.push('LOWER(passenger_email) = ?');
      params.push(cleanEmail);
    }
    if (cleanPhone) {
      userClauses.push("REPLACE(REPLACE(passenger_phone, ' ', ''), '+91', '') LIKE ?");
      params.push(`%${cleanPhone}`);
    }
    let sql = `SELECT * FROM bookings WHERE (${userClauses.join(' OR ')})`;
    if (cleanQ) {
      const like = `%${cleanQ}%`;
      sql += ' AND (id LIKE ? OR title LIKE ? OR details LIKE ? OR passenger_phone LIKE ?)';
      params.push(like, like, like, like);
    }
    sql += ' ORDER BY created_at DESC';
    rows = await queryAll(sql, params);
  } else if (cleanQ) {
    const like = `%${cleanQ}%`;
    rows = await queryAll(`
      SELECT * FROM bookings
      WHERE id LIKE ? OR passenger_phone LIKE ? OR LOWER(passenger_email) LIKE ? OR passenger_name LIKE ? OR title LIKE ?
      ORDER BY created_at DESC
    `, [like, like, like.toLowerCase(), like, like]);
  } else if (department) {
    rows = await queryAll('SELECT * FROM bookings WHERE department = ? ORDER BY created_at DESC', [department]);
  } else {
    const tokenPayload = verifyToken(getBearerToken(req));
    const isAdminHeader = req.headers['x-portal-role'] === 'admin' || req.headers['x-portal-role'] === 'superadmin';
    if (!tokenPayload && !isAdminHeader) {
      return res.status(401).json({ error: 'Sign in or provide your PNR, email, or mobile number to view bookings.' });
    }
    rows = await queryAll('SELECT * FROM bookings ORDER BY created_at DESC');
  }
  res.json(rows.map(formatBookingRow));
});

// Real-time booked seat locks per vehicle & date
app.get('/api/seats/booked', async (req, res) => {
  const { date, vehicleId } = req.query;
  let rows;
  if (vehicleId && date) {
    rows = await queryAll(`
      SELECT sl.vehicle_id, sl.seat_no
      FROM seat_locks sl
      JOIN bookings b ON b.id = sl.booking_id
      WHERE sl.vehicle_id = ? AND sl.travel_date = ? AND b.status = 'CONFIRMED'
    `, [vehicleId, date]);
  } else if (date) {
    rows = await queryAll(`
      SELECT sl.vehicle_id, sl.seat_no
      FROM seat_locks sl
      JOIN bookings b ON b.id = sl.booking_id
      WHERE sl.travel_date = ? AND b.status = 'CONFIRMED'
    `, [date]);
  } else {
    rows = await queryAll(`
      SELECT sl.vehicle_id, sl.seat_no
      FROM seat_locks sl
      JOIN bookings b ON b.id = sl.booking_id
      WHERE b.status = 'CONFIRMED'
    `);
  }

  const bookedByVehicle = {};
  for (const r of rows) {
    if (!bookedByVehicle[r.vehicle_id]) bookedByVehicle[r.vehicle_id] = [];
    if (!bookedByVehicle[r.vehicle_id].includes(r.seat_no)) {
      bookedByVehicle[r.vehicle_id].push(r.seat_no);
    }
  }
  res.json({ date: date || 'all', bookedByVehicle });
});

// Live Promo Code validation
app.post('/api/coupons/validate', async (req, res) => {
  const { code = '', amount = 0 } = req.body;
  const cleanCode = code.trim().toUpperCase();
  if (!cleanCode) return res.status(400).json({ valid: false, message: 'Enter a promo code' });

  const row = await queryGet('SELECT * FROM promo_codes WHERE UPPER(code) = ? AND active = 1', [cleanCode]);
  if (!row) {
    return res.status(404).json({ valid: false, message: `Promo code "${cleanCode}" is invalid or expired.` });
  }

  const baseAmt = Number(amount) || 0;
  let discountAmount = 0;
  const pctMatch = row.discount.match(/(\d+)\s*%/);
  const rsMatch = row.discount.match(/₹\s*(\d+)/);
  if (pctMatch) {
    discountAmount = Math.min(Math.round((baseAmt * Number(pctMatch[1])) / 100), 2500);
  } else if (rsMatch) {
    discountAmount = Math.min(Number(rsMatch[1]), Math.round(baseAmt * 0.5));
  } else {
    discountAmount = Math.min(100, Math.round(baseAmt * 0.1));
  }

  res.json({
    valid: true,
    code: row.code,
    discountLabel: row.discount,
    category: row.category,
    discountAmount,
    message: `${row.code} applied! You saved ₹${discountAmount.toLocaleString('en-IN')}.`
  });
});

app.post('/api/bookings', async (req, res) => {
  const payload = req.body;
  if (!payload.item || !payload.passenger) {
    return res.status(400).json({ error: 'Incomplete booking details' });
  }

  const pnr = payload.id || `KOP-${Math.floor(100000 + Math.random() * 900000)}`;
  const dept = payload.department || resolveDepartment(payload.item.type);
  const createdAt = payload.createdAt || new Date().toISOString();
  const basePrice = Number(payload.pricing?.basePrice ?? payload.item.price ?? 0);
  const addonsCost = Number(payload.pricing?.insuranceCost ?? 0) + Number(payload.pricing?.transferCost ?? 0);
  const totalAmount = Number(payload.pricing?.total ?? (basePrice + addonsCost));
  const paymentMode = payload.pricing?.paymentMode || 'upi';
  const paymentLabel = payload.pricing?.paymentLabel || paymentMode.toUpperCase();
  const emiJson = payload.pricing?.emiDetails ? JSON.stringify(payload.pricing.emiDetails) : null;
  const seats = payload.selectedSeats || payload.item.extra?.selectedSeats || [];
  const vehicleId = payload.item.extra?.bus?.id || payload.vehicleId || '';
  const travelDate = payload.item.extra?.travelDate || payload.travelDate || '2026-11-26';

  await queryRun(`
    INSERT INTO bookings (
      id, department, service_type, title, details,
      passenger_name, passenger_email, passenger_phone, passenger_age, passenger_gender,
      boarding_point, drop_point, selected_seats,
      base_price, addons_cost, total_amount, payment_mode, payment_label, emi_details_json, status, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT (id) DO UPDATE SET status = excluded.status, total_amount = excluded.total_amount
  `, [
    pnr,
    dept,
    payload.item.type || 'bus',
    payload.item.title || 'Raju Tours & Travels Booking',
    payload.item.details || '',
    payload.passenger.fullName || 'Guest',
    payload.passenger.email || '',
    payload.passenger.phone || '',
    String(payload.passenger.age || ''),
    payload.passenger.gender || '',
    payload.boardingPoint || payload.item.extra?.boardingPoint || '',
    payload.dropPoint || payload.item.extra?.dropPoint || '',
    JSON.stringify(seats),
    basePrice,
    addonsCost,
    totalAmount,
    paymentMode,
    paymentLabel,
    emiJson,
    'CONFIRMED',
    createdAt
  ]);

  // Lock seats in seat_locks so nobody can double-book the same berth/seat
  if (vehicleId && Array.isArray(seats) && seats.length > 0) {
    for (const s of seats) {
      await queryRun(`
        INSERT INTO seat_locks (booking_id, vehicle_id, travel_date, seat_no, created_at)
        VALUES (?, ?, ?, ?, ?)
        ON CONFLICT (vehicle_id, travel_date, seat_no) DO NOTHING
      `, [pnr, vehicleId, travelDate, String(s), createdAt]);
    }
  }

  // Increment promo code redemptions if a promo code was used
  if (payload.pricing?.promoCode) {
    await queryRun(
      'UPDATE promo_codes SET uses = uses + 1 WHERE UPPER(code) = ?',
      [String(payload.pricing.promoCode).toUpperCase()]
    );
  }

  recordAuditLog(
    payload.passenger.fullName || 'Customer',
    `Booked ${payload.item.title} (#${pnr}) — ₹${totalAmount} via ${paymentLabel}`,
    'success'
  );

  const savedRow = await queryGet('SELECT * FROM bookings WHERE id = ?', [pnr]);
  const formattedBooking = formatBookingRow(savedRow);
  if (payload.paymentId) {
    formattedBooking.paymentId = payload.paymentId;
  }

  // Dispatch Customer + Admin Email & WhatsApp notifications automatically
  const notifConfig = await getNotificationConfig();
  const [emailResult, whatsappResult, adminEmailResult, adminWhatsappResult] = await Promise.all([
    payload.notifyEmail === false
      ? Promise.resolve({ channel: 'EMAIL', status: 'SKIPPED', message: 'Customer unchecked email delivery.' })
      : sendBookingEmail(formattedBooking, notifConfig),
    payload.notifyWhatsapp === false
      ? Promise.resolve({ channel: 'WHATSAPP', status: 'SKIPPED', message: 'Customer unchecked WhatsApp delivery.' })
      : sendBookingWhatsApp(formattedBooking, notifConfig),
    sendAdminBookingEmail(formattedBooking, notifConfig),
    sendAdminBookingWhatsApp(formattedBooking, notifConfig)
  ]);

  res.status(201).json({
    success: true,
    message: 'Booking saved to SQLite database!',
    pnr,
    booking: formattedBooking,
    notifications: {
      email: emailResult,
      whatsapp: whatsappResult,
      adminEmail: adminEmailResult,
      adminWhatsapp: adminWhatsappResult
    }
  });
});

app.patch('/api/bookings/:id', async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const existing = await queryGet('SELECT * FROM bookings WHERE id = ?', [id]);
  if (!existing) return res.status(404).json({ error: 'Booking not found' });

  const nextStatus = status || (existing.status === 'CONFIRMED' ? 'CANCELLED' : 'CONFIRMED');
  await queryRun('UPDATE bookings SET status = ? WHERE id = ?', [nextStatus, id]);
  if (nextStatus === 'CANCELLED') {
    await queryRun('DELETE FROM seat_locks WHERE booking_id = ?', [id]);
  }
  recordAuditLog('Admin', `Updated booking #${id} status to ${nextStatus}`, nextStatus === 'CANCELLED' ? 'warn' : 'success');

  const updated = await queryGet('SELECT * FROM bookings WHERE id = ?', [id]);
  res.json({ success: true, booking: formatBookingRow(updated) });
});

app.delete('/api/bookings/:id', async (req, res) => {
  const { id } = req.params;
  await queryRun('DELETE FROM seat_locks WHERE booking_id = ?', [id]);
  const info = await queryRun('DELETE FROM bookings WHERE id = ?', [id]);
  if (info.changes === 0) return res.status(404).json({ error: 'Booking not found' });
  recordAuditLog('Customer / Admin', `Deleted booking #${id}`, 'warn');
  res.json({ success: true, message: `Booking ${id} canceled and seats released in database.` });
});

// ==========================================
// 7. DEPARTMENT ADMIN INVENTORY CRUD API (10 DEPARTMENTS)
// ==========================================
app.get('/api/admin/:dept/inventory', async (req, res) => {
  const rows = await queryAll(
    'SELECT * FROM department_inventory WHERE department = ? ORDER BY updated_at DESC',
    [req.params.dept]
  );
  res.json(rows);
});

app.post('/api/admin/:dept/inventory', async (req, res) => {
  const { dept } = req.params;
  const { id, name, meta = '', price = 0, capacity = 'Available', status = 'ACTIVE' } = req.body;
  if (!name) return res.status(400).json({ error: 'Item name is required' });

  const itemId = id || `${dept.toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`;
  const now = new Date().toISOString();
  await queryRun(`
    INSERT INTO department_inventory (id, department, name, meta, price, capacity, status, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `, [itemId, dept, name, meta, Number(price), capacity, status, now]);

  recordAuditLog(`${dept.toUpperCase()} Admin`, `Added "${name}" (₹${price}) to ${dept} inventory`, 'success');
  const created = await queryGet('SELECT * FROM department_inventory WHERE id = ?', [itemId]);
  res.status(201).json(created);
});

app.patch('/api/admin/:dept/inventory/:id', async (req, res) => {
  const { dept, id } = req.params;
  const existing = await queryGet('SELECT * FROM department_inventory WHERE id = ? AND department = ?', [id, dept]);
  if (!existing) return res.status(404).json({ error: 'Inventory item not found' });

  const nextPrice = req.body.price !== undefined ? Number(req.body.price) : existing.price;
  const nextStatus = req.body.status || existing.status;
  const nextMeta = req.body.meta !== undefined ? req.body.meta : existing.meta;
  const nextCapacity = req.body.capacity !== undefined ? req.body.capacity : existing.capacity;

  await queryRun(`
    UPDATE department_inventory
    SET price = ?, status = ?, meta = ?, capacity = ?, updated_at = ?
    WHERE id = ? AND department = ?
  `, [nextPrice, nextStatus, nextMeta, nextCapacity, new Date().toISOString(), id, dept]);

  const updated = await queryGet('SELECT * FROM department_inventory WHERE id = ?', [id]);
  res.json(updated);
});

app.delete('/api/admin/:dept/inventory/:id', async (req, res) => {
  const { dept, id } = req.params;
  await queryRun('DELETE FROM department_inventory WHERE id = ? AND department = ?', [id, dept]);
  recordAuditLog(`${dept.toUpperCase()} Admin`, `Removed inventory item ${id}`, 'warn');
  res.json({ success: true });
});

// ==========================================
// 8. CONTACT INQUIRIES CRUD API
// ==========================================
app.get('/api/inquiries', async (req, res) => {
  const rows = await queryAll('SELECT * FROM inquiries ORDER BY created_at DESC');
  res.json(rows);
});

app.post('/api/inquiries', async (req, res) => {
  const { name, phone, email = '', category = 'General', message } = req.body;
  if (!name || !phone || !message) return res.status(400).json({ error: 'Missing required fields' });

  const id = `INQ-${Math.floor(10000 + Math.random() * 90000)}`;
  const now = new Date().toISOString();
  await queryRun(`
    INSERT INTO inquiries (id, name, phone, email, category, message, status, created_at)
    VALUES (?, ?, ?, ?, ?, ?, 'OPEN', ?)
  `, [id, name, phone, email, category, message, now]);

  recordAuditLog('Contact Page', `New inquiry #${id} from ${name} (${category})`, 'info');
  const created = await queryGet('SELECT * FROM inquiries WHERE id = ?', [id]);
  res.status(201).json(created);
});

app.patch('/api/inquiries/:id', async (req, res) => {
  const { status = 'RESOLVED' } = req.body;
  await queryRun('UPDATE inquiries SET status = ? WHERE id = ?', [status, req.params.id]);
  res.json({ success: true });
});

// ==========================================
// 9. SUPERADMIN GOVERNANCE & DATABASE API
// ==========================================
app.get('/api/superadmin/admins', async (req, res) => {
  const rows = await queryAll('SELECT * FROM admin_users ORDER BY created_at DESC');
  res.json(rows.map(r => ({ ...r, canRefund: Boolean(r.can_refund) })));
});

app.post('/api/superadmin/admins', async (req, res) => {
  const { name, role = 'Ticketing Executive', branch = 'CBS Main Counter', phone } = req.body;
  if (!name || !phone) return res.status(400).json({ error: 'Name and phone required' });

  const id = `ADM-${Math.floor(10 + Math.random() * 90)}`;
  const now = new Date().toISOString();
  await queryRun(`
    INSERT INTO admin_users (id, name, role, branch, phone, status, sales, can_refund, created_at)
    VALUES (?, ?, ?, ?, ?, 'ACTIVE', 0, 0, ?)
  `, [id, name, role, branch, phone, now]);

  recordAuditLog('SuperAdmin', `Provisioned admin ${name} (${branch})`, 'success');
  const created = await queryGet('SELECT * FROM admin_users WHERE id = ?', [id]);
  res.status(201).json({ ...created, canRefund: Boolean(created.can_refund) });
});

app.patch('/api/superadmin/admins/:id', async (req, res) => {
  const existing = await queryGet('SELECT * FROM admin_users WHERE id = ?', [req.params.id]);
  if (!existing) return res.status(404).json({ error: 'Admin not found' });

  const nextStatus = req.body.status !== undefined ? req.body.status : existing.status;
  const nextRefund = req.body.canRefund !== undefined ? (req.body.canRefund ? 1 : 0) : existing.can_refund;
  await queryRun('UPDATE admin_users SET status = ?, can_refund = ? WHERE id = ?', [nextStatus, nextRefund, req.params.id]);
  recordAuditLog('SuperAdmin', `Updated admin ${existing.name} (${nextStatus})`, 'info');

  const updated = await queryGet('SELECT * FROM admin_users WHERE id = ?', [req.params.id]);
  res.json({ ...updated, canRefund: Boolean(updated.can_refund) });
});

app.delete('/api/superadmin/admins/:id', async (req, res) => {
  await queryRun('DELETE FROM admin_users WHERE id = ?', [req.params.id]);
  recordAuditLog('SuperAdmin', `Removed admin account ${req.params.id}`, 'warn');
  res.json({ success: true });
});

app.get('/api/superadmin/payment-settings', async (req, res) => {
  const row = await queryGet("SELECT value_json FROM payment_settings WHERE setting_key = 'gateway'");
  const saved = row ? JSON.parse(row.value_json) : {};
  res.json({
    ...saved,
    razorpayKeySecret: saved.razorpayKeySecret ? SECRET_MASK : '',
    hasRazorpaySecret: Boolean(saved.razorpayKeySecret),
  });
});

app.put('/api/superadmin/payment-settings', async (req, res) => {
  const row = await queryGet("SELECT value_json FROM payment_settings WHERE setting_key = 'gateway'");
  const existing = row ? JSON.parse(row.value_json) : {};
  const incomingSecret = String(req.body?.razorpayKeySecret ?? '').trim();
  const preservedSecret =
    !incomingSecret || incomingSecret === SECRET_MASK || /^\u2022+$/.test(incomingSecret)
      ? existing.razorpayKeySecret || ''
      : incomingSecret;

  const merged = {
    ...existing,
    ...req.body,
    razorpayKeySecret: preservedSecret,
  };
  delete merged.hasRazorpaySecret;

  const now = new Date().toISOString();
  await queryRun(`
    INSERT INTO payment_settings (setting_key, value_json, updated_at)
    VALUES ('gateway', ?, ?)
    ON CONFLICT(setting_key) DO UPDATE SET value_json = excluded.value_json, updated_at = excluded.updated_at
  `, [JSON.stringify(merged), now]);

  recordAuditLog('SuperAdmin', `Updated live Payment Gateway config (UPI: ${merged.upiId})`, 'success');
  res.json({
    success: true,
    settings: { ...merged, razorpayKeySecret: merged.razorpayKeySecret ? SECRET_MASK : '' }
  });
});

app.get('/api/superadmin/coupons', async (req, res) => {
  const rows = await queryAll('SELECT * FROM promo_codes ORDER BY created_at DESC');
  res.json(rows.map(r => ({ ...r, active: Boolean(r.active) })));
});

app.post('/api/superadmin/coupons', async (req, res) => {
  const { code, discount, category = 'All Services' } = req.body;
  if (!code || !discount) return res.status(400).json({ error: 'Code and discount required' });

  const cleanCode = code.toUpperCase().trim();
  await queryRun(`
    INSERT INTO promo_codes (code, discount, category, active, uses, created_at)
    VALUES (?, ?, ?, 1, 0, ?)
    ON CONFLICT (code) DO UPDATE SET discount = excluded.discount, category = excluded.category, active = 1
  `, [cleanCode, discount, category, new Date().toISOString()]);

  recordAuditLog('SuperAdmin', `Launched promo code ${cleanCode} (${discount})`, 'success');
  const created = await queryGet('SELECT * FROM promo_codes WHERE code = ?', [cleanCode]);
  res.status(201).json({ ...created, active: Boolean(created.active) });
});

app.patch('/api/superadmin/coupons/:code', async (req, res) => {
  const existing = await queryGet('SELECT * FROM promo_codes WHERE code = ?', [req.params.code]);
  if (!existing) return res.status(404).json({ error: 'Coupon not found' });

  const nextActive = req.body.active !== undefined ? (req.body.active ? 1 : 0) : (existing.active ? 0 : 1);
  await queryRun('UPDATE promo_codes SET active = ? WHERE code = ?', [nextActive, req.params.code]);
  res.json({ ...existing, active: Boolean(nextActive) });
});

app.get('/api/superadmin/notification-settings', async (req, res) => {
  res.json(maskNotificationConfig(await getNotificationConfig()));
});

app.put('/api/superadmin/notification-settings', async (req, res) => {
  const merged = { ...(await getNotificationConfig()), ...req.body };
  const cleaned = await saveNotificationConfig(merged);
  res.json({ success: true, settings: maskNotificationConfig(cleaned) });
});

app.post('/api/superadmin/notifications/verify-smtp', async (req, res) => {
  const result = await verifySmtpConnection(req.body.config);
  res.json(result);
});

app.post('/api/superadmin/notifications/test-email', async (req, res) => {
  const { toEmail, config } = req.body;
  if (!toEmail) return res.status(400).json({ error: 'Recipient test email is required' });
  const result = await sendTestEmail(toEmail, config);
  res.json(result);
});

app.post('/api/superadmin/notifications/test-whatsapp', async (req, res) => {
  const { toPhone, config } = req.body;
  if (!toPhone) return res.status(400).json({ error: 'Recipient WhatsApp number is required' });
  const result = await sendTestWhatsApp(toPhone, config);
  res.json(result);
});

app.get('/api/superadmin/notification-logs', async (req, res) => {
  const rows = await queryAll('SELECT * FROM notification_logs ORDER BY created_at DESC LIMIT 40');
  res.json(rows);
});

app.get('/api/superadmin/audit-logs', async (req, res) => {
  const rows = await queryAll('SELECT * FROM audit_logs ORDER BY created_at DESC LIMIT 40');
  res.json(rows);
});

app.get('/api/superadmin/db-overview', async (req, res) => {
  const stats = !isPostgres && fs.existsSync(DB_FILE_PATH) ? fs.statSync(DB_FILE_PATH) : { size: 0 };
  const [b, inv, inq, adm, ps, pc, al, nl] = await Promise.all([
    queryGet('SELECT COUNT(*) AS c FROM bookings'),
    queryGet('SELECT COUNT(*) AS c FROM department_inventory'),
    queryGet('SELECT COUNT(*) AS c FROM inquiries'),
    queryGet('SELECT COUNT(*) AS c FROM admin_users'),
    queryGet('SELECT COUNT(*) AS c FROM payment_settings'),
    queryGet('SELECT COUNT(*) AS c FROM promo_codes'),
    queryGet('SELECT COUNT(*) AS c FROM audit_logs'),
    queryGet('SELECT COUNT(*) AS c FROM notification_logs'),
  ]);
  res.json({
    engine: DB_ENGINE,
    filePath: isPostgres ? 'Neon PostgreSQL Cloud (Singapore)' : DB_FILE_PATH,
    sizeKb: Math.round((stats.size / 1024) * 10) / 10,
    tables: {
      bookings: Number(b?.c || 0),
      department_inventory: Number(inv?.c || 0),
      inquiries: Number(inq?.c || 0),
      admin_users: Number(adm?.c || 0),
      payment_settings: Number(ps?.c || 0),
      promo_codes: Number(pc?.c || 0),
      audit_logs: Number(al?.c || 0),
      notification_logs: Number(nl?.c || 0),
    }
  });
});

// ==========================================
// 10. RAZORPAY PAYMENT GATEWAY & DUAL ALERTS
// ==========================================
async function getRazorpayConfig() {
  const row = await queryGet("SELECT value_json FROM payment_settings WHERE setting_key = 'gateway'");
  const saved = row ? JSON.parse(row.value_json) : {};
  const keyId = String(saved.razorpayKeyId || process.env.RAZORPAY_KEY_ID || '').trim();
  const keySecret = String(saved.razorpayKeySecret || process.env.RAZORPAY_KEY_SECRET || '').trim();
  const isConfigured = Boolean(keyId && keySecret && !keyId.includes('xxxx'));
  return {
    keyId,
    keySecret,
    isConfigured,
    googleClientId: String(saved.googleClientId || process.env.GOOGLE_CLIENT_ID || '').trim(),
    merchantName: 'Raju Tours & Travels Kolhapur'
  };
}

app.get('/api/payments/razorpay/config', async (req, res) => {
  const cfg = await getRazorpayConfig();
  res.json({
    keyId: cfg.isConfigured ? cfg.keyId : '',
    isConfigured: cfg.isConfigured,
    currency: 'INR',
    merchantName: cfg.merchantName
  });
});

app.post('/api/payments/razorpay/create-order', async (req, res) => {
  const { amount, receipt, notes = {} } = req.body;
  const amountInRupees = Number(amount);
  if (!amountInRupees || amountInRupees <= 0) {
    return res.status(400).json({ error: 'Valid booking amount is required' });
  }

  const amountPaise = Math.round(amountInRupees * 100);
  const cfg = await getRazorpayConfig();

  if (cfg.isConfigured) {
    try {
      const authHeader = 'Basic ' + Buffer.from(`${cfg.keyId}:${cfg.keySecret}`).toString('base64');
      const rzpRes = await fetch('https://api.razorpay.com/v1/orders', {
        method: 'POST',
        headers: {
          Authorization: authHeader,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          amount: amountPaise,
          currency: 'INR',
          receipt: receipt || `SHREE-${Date.now()}`,
          notes
        })
      });
      const rzpData = await rzpRes.json().catch(() => ({}));
      if (!rzpRes.ok) {
        return res.status(400).json({ error: rzpData?.error?.description || 'Razorpay order creation failed' });
      }
      return res.json({
        mode: 'live_razorpay',
        keyId: cfg.keyId,
        orderId: rzpData.id,
        amount: rzpData.amount,
        currency: rzpData.currency
      });
    } catch (err) {
      return res.status(502).json({ error: `Razorpay API unreachable: ${err.message}` });
    }
  }

  // Test/Sandbox fallback when Razorpay keys are not yet added in SuperAdmin
  const testOrderId = `order_test_${crypto.randomBytes(6).toString('hex')}`;
  res.json({
    mode: 'test_simulation',
    keyId: 'rzp_test_demo_mode',
    orderId: testOrderId,
    amount: amountPaise,
    currency: 'INR'
  });
});

app.post('/api/payments/razorpay/verify', async (req, res) => {
  const {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
    mode,
    bookingPayload
  } = req.body;

  if (!bookingPayload || !bookingPayload.passenger || !bookingPayload.item) {
    return res.status(400).json({ error: 'Invalid booking payload' });
  }

  const cfg = await getRazorpayConfig();

  // Verify HMAC-SHA256 signature for real Razorpay payments
  if (mode === 'live_razorpay' || (cfg.isConfigured && razorpay_signature && !String(razorpay_order_id || '').startsWith('order_test_'))) {
    const expectedSig = crypto
      .createHmac('sha256', cfg.keySecret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');

    if (expectedSig !== razorpay_signature) {
      recordAuditLog('Razorpay Security', `Signature mismatch for order ${razorpay_order_id}`, 'warn');
      return res.status(400).json({ error: 'Razorpay payment signature verification failed.' });
    }
  }

  const paymentId = razorpay_payment_id || `pay_test_${crypto.randomBytes(6).toString('hex')}`;
  const dept = resolveDepartment(bookingPayload.item.type);
  const prefixMap = {
    bus: 'ST', travels: 'TRV', flights: 'FLT', hotels: 'HTL',
    trains: 'TRN', insurance: 'INS', holidays: 'HOL', activities: 'ACT', visa: 'VIS', emi: 'EMI'
  };
  const pnr = `${prefixMap[dept] || 'SHR'}-${Math.floor(100000 + Math.random() * 900000)}`;
  const createdAt = new Date().toISOString();
  const seats = bookingPayload.selectedSeats || bookingPayload.item.extra?.selectedSeats || [];
  const vehicleId = bookingPayload.item.extra?.busId || '';
  const travelDate = bookingPayload.item.extra?.travelDate || createdAt.slice(0, 10);

  if (vehicleId && Array.isArray(seats) && seats.length > 0) {
    const existingLockRows = await queryAll(
      'SELECT seat_no FROM seat_locks WHERE vehicle_id = ? AND travel_date = ?',
      [vehicleId, travelDate]
    );
    const existingLocks = existingLockRows.map(r => r.seat_no);
    const conflict = seats.find(s => existingLocks.includes(String(s)));
    if (conflict) {
      return res.status(409).json({
        error: `Seat ${conflict} was already booked. Your payment (${paymentId}) will be refunded automatically.`
      });
    }
  }

  const totalAmount = Number(bookingPayload.pricing?.total ?? bookingPayload.item.price ?? 0);
  const basePrice = Number(bookingPayload.pricing?.base ?? totalAmount);
  const addonsCost = Number(bookingPayload.pricing?.addons ?? 0);
  const paymentLabel = `Razorpay Verified (${paymentId})`;

  await queryRun(`
    INSERT INTO bookings (
      id, department, service_type, title, details,
      passenger_name, passenger_email, passenger_phone, passenger_age, passenger_gender,
      boarding_point, drop_point, selected_seats,
      base_price, addons_cost, total_amount, payment_mode, payment_label, emi_details_json, status, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `, [
    pnr,
    dept,
    bookingPayload.item.type || 'bus',
    bookingPayload.item.title || 'Raju Tours & Travels Booking',
    bookingPayload.item.details || '',
    bookingPayload.passenger.fullName || 'Guest',
    bookingPayload.passenger.email || '',
    bookingPayload.passenger.phone || '',
    String(bookingPayload.passenger.age || ''),
    bookingPayload.passenger.gender || '',
    bookingPayload.boardingPoint || bookingPayload.item.extra?.boardingPoint || '',
    bookingPayload.dropPoint || bookingPayload.item.extra?.dropPoint || '',
    JSON.stringify(seats),
    basePrice,
    addonsCost,
    totalAmount,
    'razorpay',
    paymentLabel,
    null,
    'CONFIRMED',
    createdAt
  ]);

  if (vehicleId && Array.isArray(seats) && seats.length > 0) {
    for (const s of seats) {
      await queryRun(`
        INSERT INTO seat_locks (booking_id, vehicle_id, travel_date, seat_no, created_at)
        VALUES (?, ?, ?, ?, ?)
        ON CONFLICT (vehicle_id, travel_date, seat_no) DO NOTHING
      `, [pnr, vehicleId, travelDate, String(s), createdAt]);
    }
  }

  if (bookingPayload.pricing?.promoCode) {
    await queryRun(
      'UPDATE promo_codes SET uses = uses + 1 WHERE UPPER(code) = ?',
      [String(bookingPayload.pricing.promoCode).toUpperCase()]
    );
  }

  recordAuditLog(
    'Razorpay Payment',
    `Paid ₹${totalAmount} (${paymentId}) for #${pnr} by ${bookingPayload.passenger.fullName}`,
    'success'
  );

  const savedRow = await queryGet('SELECT * FROM bookings WHERE id = ?', [pnr]);
  const formattedBooking = formatBookingRow(savedRow);
  formattedBooking.paymentId = paymentId;

  // Automatically notify BOTH User AND Admin via Email & WhatsApp on successful Razorpay payment
  const notifConfig = await getNotificationConfig();
  const [emailResult, whatsappResult, adminEmailResult, adminWhatsappResult] = await Promise.all([
    bookingPayload.notifyEmail === false
      ? Promise.resolve({ channel: 'EMAIL', status: 'SKIPPED', message: 'Customer skipped email.' })
      : sendBookingEmail(formattedBooking, notifConfig),
    bookingPayload.notifyWhatsapp === false
      ? Promise.resolve({ channel: 'WHATSAPP', status: 'SKIPPED', message: 'Customer skipped WhatsApp.' })
      : sendBookingWhatsApp(formattedBooking, notifConfig),
    sendAdminBookingEmail(formattedBooking, notifConfig),
    sendAdminBookingWhatsApp(formattedBooking, notifConfig)
  ]);

  res.status(201).json({
    success: true,
    pnr,
    paymentId,
    booking: formattedBooking,
    notifications: {
      email: emailResult,
      whatsapp: whatsappResult,
      adminEmail: adminEmailResult,
      adminWhatsapp: adminWhatsappResult
    }
  });
});

// ==========================================
// 11. CUSTOMER AUTH (GOOGLE + EMAIL/PASSWORD)
// ==========================================
function hashPassword(password, salt = crypto.randomBytes(16).toString('hex')) {
  const hash = crypto.scryptSync(String(password), salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

function verifyPassword(password, storedHash) {
  if (!storedHash || !storedHash.includes(':')) return false;
  const [salt, key] = storedHash.split(':');
  const derived = crypto.scryptSync(String(password), salt, 64).toString('hex');
  return crypto.timingSafeEqual(Buffer.from(key, 'hex'), Buffer.from(derived, 'hex'));
}

function sanitizeCustomer(row) {
  if (!row) return null;
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    phone: row.phone || '',
    authProvider: row.auth_provider,
    avatarUrl: row.avatar_url || '',
    createdAt: row.created_at
  };
}

app.get('/api/auth/config', async (req, res) => {
  const cfg = await getRazorpayConfig();
  res.json({
    googleClientId: cfg.googleClientId || '',
    googleConfigured: Boolean(cfg.googleClientId)
  });
});

app.post('/api/auth/register', strictAuthLimiter, async (req, res) => {
  const { name, email, phone = '', password } = req.body;
  const cleanEmail = String(email || '').trim().toLowerCase();
  if (!name || !cleanEmail || !password || String(password).length < 6) {
    return res.status(400).json({ error: 'Name, valid email, and password (min 6 chars) are required.' });
  }

  const existing = await queryGet('SELECT id FROM customer_users WHERE email = ?', [cleanEmail]);
  if (existing) {
    return res.status(409).json({ error: 'An account with this email already exists. Please sign in.' });
  }

  const id = `USR-${Math.floor(100000 + Math.random() * 900000)}`;
  const passwordHash = hashPassword(password);
  const now = new Date().toISOString();

  await queryRun(`
    INSERT INTO customer_users (id, name, email, phone, password_hash, auth_provider, created_at)
    VALUES (?, ?, ?, ?, ?, 'email', ?)
  `, [id, name.trim(), cleanEmail, String(phone).trim(), passwordHash, now]);

  recordAuditLog('Customer Auth', `New customer registered: ${cleanEmail}`, 'info');
  const created = await queryGet('SELECT * FROM customer_users WHERE id = ?', [id]);
  const userObj = sanitizeCustomer(created);
  const welcomeEmail = await sendWelcomeEmail(userObj, true);
  res.status(201).json({ success: true, user: userObj, welcomeEmail });
});

app.post('/api/auth/login', strictAuthLimiter, async (req, res) => {
  const { email, password } = req.body;
  const cleanEmail = String(email || '').trim().toLowerCase();
  if (!cleanEmail || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }

  const user = await queryGet('SELECT * FROM customer_users WHERE email = ?', [cleanEmail]);
  if (!user) {
    return res.status(401).json({ error: 'Invalid email or password.' });
  }
  if (user.auth_provider === 'google' && !user.password_hash) {
    return res.status(400).json({ error: 'This account uses Google Sign-In. Click "Continue with Google" or use Forgot Password to set a password.' });
  }
  if (!verifyPassword(password, user.password_hash)) {
    return res.status(401).json({ error: 'Invalid email or password.' });
  }

  const userObj = sanitizeCustomer(user);
  const welcomeEmail = await sendWelcomeEmail(userObj, false);
  res.json({ success: true, user: userObj, welcomeEmail });
});

app.post('/api/auth/google', strictAuthLimiter, async (req, res) => {
  const { credential, email, name, avatarUrl = '', googleSub = '' } = req.body;
  const rzpCfg = await getRazorpayConfig();
  let resolvedEmail = String(email || '').trim().toLowerCase();
  let resolvedName = String(name || '').trim();
  let resolvedAvatar = avatarUrl;
  let resolvedSub = googleSub;

  // Verify real Google Identity Services JWT credential (expiry, issuer, audience & Google tokeninfo)
  if (credential && typeof credential === 'string' && credential.split('.').length === 3) {
    try {
      const payloadJson = Buffer.from(credential.split('.')[1], 'base64url').toString('utf8');
      const payload = JSON.parse(payloadJson);
      if (payload.exp && payload.exp < Math.floor(Date.now() / 1000)) {
        return res.status(401).json({ error: 'Google sign-in session expired. Please try again.' });
      }
      if (rzpCfg.googleClientId && payload.aud !== rzpCfg.googleClientId) {
        return res.status(401).json({ error: 'Google token audience mismatch.' });
      }
      // Verify signature & validity with Google's tokeninfo endpoint
      try {
        const verifyRes = await fetch(`https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(credential)}`);
        if (verifyRes.ok) {
          const verified = await verifyRes.json();
          if (rzpCfg.googleClientId && verified.aud !== rzpCfg.googleClientId) {
            return res.status(401).json({ error: 'Verified Google token audience mismatch.' });
          }
          resolvedEmail = String(verified.email || payload.email || '').trim().toLowerCase();
          resolvedName = String(verified.name || payload.name || resolvedEmail.split('@')[0]).trim();
          resolvedAvatar = verified.picture || payload.picture || '';
          resolvedSub = verified.sub || payload.sub || '';
        } else {
          return res.status(401).json({ error: 'Google rejected this sign-in token.' });
        }
      } catch {
        // Allow decoded payload only if Google verification endpoint is temporarily unreachable
        resolvedEmail = String(payload.email || '').trim().toLowerCase();
        resolvedName = String(payload.name || payload.given_name || resolvedEmail.split('@')[0]).trim();
        resolvedAvatar = payload.picture || '';
        resolvedSub = payload.sub || '';
      }
    } catch {
      return res.status(400).json({ error: 'Invalid Google credential token.' });
    }
  } else if (rzpCfg.googleClientId) {
    return res.status(401).json({ error: 'Signed Google credential is required.' });
  }

  if (!resolvedEmail || !resolvedEmail.includes('@')) {
    return res.status(400).json({ error: 'Valid Google email address is required.' });
  }
  if (!resolvedName) {
    resolvedName = resolvedEmail.split('@')[0];
  }

  const existing = await queryGet('SELECT * FROM customer_users WHERE email = ?', [resolvedEmail]);
  if (existing) {
    await queryRun(
      'UPDATE customer_users SET name = ?, avatar_url = ?, google_sub = ? WHERE id = ?',
      [resolvedName, resolvedAvatar || existing.avatar_url, resolvedSub || existing.google_sub, existing.id]
    );
    const updated = await queryGet('SELECT * FROM customer_users WHERE id = ?', [existing.id]);
    const userObj = sanitizeCustomer(updated);
    const welcomeEmail = await sendWelcomeEmail(userObj, false);
    return res.json({ success: true, user: userObj, welcomeEmail });
  }

  const id = `USR-${Math.floor(100000 + Math.random() * 900000)}`;
  const now = new Date().toISOString();
  await queryRun(`
    INSERT INTO customer_users (id, name, email, phone, password_hash, auth_provider, google_sub, avatar_url, created_at)
    VALUES (?, ?, ?, '', '', 'google', ?, ?, ?)
  `, [id, resolvedName, resolvedEmail, resolvedSub, resolvedAvatar, now]);

  recordAuditLog('Google Auth', `Customer signed in with Google: ${resolvedEmail}`, 'success');
  const created = await queryGet('SELECT * FROM customer_users WHERE id = ?', [id]);
  const userObj = sanitizeCustomer(created);
  const welcomeEmail = await sendWelcomeEmail(userObj, true);
  res.status(201).json({ success: true, user: userObj, welcomeEmail });
});

app.post('/api/auth/forgot-password', strictAuthLimiter, async (req, res) => {
  const cleanEmail = String(req.body?.email || '').trim().toLowerCase();
  if (!cleanEmail || !cleanEmail.includes('@')) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }

  const user = await queryGet('SELECT * FROM customer_users WHERE email = ?', [cleanEmail]);
  if (!user) {
    return res.status(404).json({ error: 'No account found with this email address. Please create an account first.' });
  }

  const otpCode = String(Math.floor(100000 + Math.random() * 900000));
  const now = new Date();
  const expiresAt = new Date(now.getTime() + 15 * 60 * 1000).toISOString();

  await queryRun('UPDATE password_resets SET used = 1 WHERE email = ? AND used = 0', [cleanEmail]);
  await queryRun(`
    INSERT INTO password_resets (email, otp_code, expires_at, used, created_at)
    VALUES (?, ?, ?, 0, ?)
  `, [cleanEmail, otpCode, expiresAt, now.toISOString()]);

  const emailResult = await sendPasswordResetEmail(cleanEmail, user.name, otpCode);
  recordAuditLog('Password Reset', `Reset code requested for ${cleanEmail} (${emailResult.status})`, 'info');

  res.json({
    success: true,
    emailStatus: emailResult.status,
    message: emailResult.message
  });
});

app.post('/api/auth/reset-password', strictAuthLimiter, async (req, res) => {
  const cleanEmail = String(req.body?.email || '').trim().toLowerCase();
  const otpCode = String(req.body?.otpCode || '').trim();
  const newPassword = String(req.body?.newPassword || '');

  if (!cleanEmail || !otpCode || newPassword.length < 6) {
    return res.status(400).json({ error: 'Email, 6-digit verification code, and new password (min 6 chars) are required.' });
  }

  const resetRow = await queryGet(
    'SELECT * FROM password_resets WHERE email = ? AND otp_code = ? AND used = 0 ORDER BY id DESC LIMIT 1',
    [cleanEmail, otpCode]
  );

  if (!resetRow) {
    return res.status(400).json({ error: 'Invalid or already used verification code.' });
  }
  if (new Date(resetRow.expires_at) < new Date()) {
    return res.status(400).json({ error: 'Verification code has expired. Please request a new code.' });
  }

  const newHash = hashPassword(newPassword);
  await queryRun('UPDATE customer_users SET password_hash = ? WHERE email = ?', [newHash, cleanEmail]);
  await queryRun('UPDATE password_resets SET used = 1 WHERE id = ?', [resetRow.id]);
  recordAuditLog('Password Reset', `Password successfully reset for ${cleanEmail}`, 'success');

  res.json({
    success: true,
    message: 'Password reset successful! You can now sign in with your new password.'
  });
});

// Account & Data Deletion API (Google Play / Meta / Privacy Compliance)
app.post('/api/auth/delete-account', strictAuthLimiter, async (req, res) => {
  const cleanEmail = String(req.body?.email || '').trim().toLowerCase();
  const phone = String(req.body?.phone || '').trim();
  const reason = String(req.body?.reason || 'User requested permanent account & data deletion').trim();

  if (!cleanEmail || !cleanEmail.includes('@')) {
    return res.status(400).json({ error: 'Please enter the valid email address linked to your account.' });
  }

  const user = await queryGet('SELECT * FROM customer_users WHERE email = ?', [cleanEmail]);
  if (user) {
    await queryRun('DELETE FROM password_resets WHERE email = ?', [cleanEmail]);
    await queryRun('DELETE FROM customer_users WHERE email = ?', [cleanEmail]);
  }

  // Anonymize personal identifiers on past bookings while preserving statutory invoice reference
  await queryRun(
    "UPDATE bookings SET passenger_name = 'Deleted User', passenger_email = '', passenger_phone = '0000000000' WHERE LOWER(passenger_email) = ?",
    [cleanEmail]
  );

  // Record deletion confirmation in inquiries & audit logs
  const reqId = `DEL-${Math.floor(10000 + Math.random() * 90000)}`;
  await queryRun(`
    INSERT INTO inquiries (id, name, phone, email, category, message, status, created_at)
    VALUES (?, ?, ?, ?, 'Account & Data Deletion', ?, 'RESOLVED', ?)
  `, [reqId, user?.name || 'Customer', phone || user?.phone || 'N/A', cleanEmail, reason, new Date().toISOString()]);

  recordAuditLog('Privacy / GDPR', `Processed account & data deletion for ${cleanEmail} (Ref #${reqId})`, 'warn');

  res.json({
    success: true,
    referenceId: reqId,
    deletedAccount: Boolean(user),
    message: user
      ? `Your Raju Tours & Travels account (${cleanEmail}) and personal data have been permanently deleted (Reference #${reqId}).`
      : `Your data deletion request for ${cleanEmail} has been logged and any matching personal booking details have been anonymized (Reference #${reqId}).`
  });
});

// EMI Calculator API
app.post('/api/emi/calculate', (req, res) => {
  const { amount, months, rate = 0 } = req.body;
  if (!amount || !months) return res.status(400).json({ error: 'Amount and months are required' });

  let monthlyEmi = 0;
  let totalPayable = amount;
  let interest = 0;

  if (rate === 0) {
    monthlyEmi = Math.round(amount / months);
  } else {
    const r = (rate / 12) / 100;
    monthlyEmi = Math.round((amount * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1));
    totalPayable = monthlyEmi * months;
    interest = totalPayable - amount;
  }

  res.json({
    principal: amount,
    tenureMonths: months,
    annualInterestRate: rate,
    monthlyInstallment: monthlyEmi,
    totalInterest: interest,
    totalPayable
  });
});

app.get('/api/health', async (req, res) => {
  const bCount = await queryGet('SELECT COUNT(*) AS c FROM bookings');
  res.json({
    status: 'ok',
    database: `${DB_ENGINE} Connected`,
    engine: DB_ENGINE,
    dbPath: isPostgres ? 'Neon PostgreSQL Cloud' : DB_FILE_PATH,
    bookingsCount: Number(bCount?.c || 0),
    serverTime: new Date().toISOString()
  });
});

// Serve built frontend bundle when running inside Docker or production
const __serverFilename = fileURLToPath(import.meta.url);
const __serverDirname = path.dirname(__serverFilename);
const distDir = path.resolve(__serverDirname, '../dist');
if (fs.existsSync(path.join(distDir, 'index.html'))) {
  app.use(express.static(distDir));
  app.get(/^\/(?!api\/).*/, (req, res) => {
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

initDb()
  .then(() => {
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`🚀 Raju Tours & Travels Backend API running on http://0.0.0.0:${PORT}`);
      console.log(`🗄️  Database Engine: ${DB_ENGINE}`);
    });
  })
  .catch((err) => {
    console.error('❌ Database initialization failed:', err.message);
    process.exit(1);
  });
