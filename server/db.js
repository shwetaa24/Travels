import { DatabaseSync } from 'node:sqlite';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

export const DB_FILE_PATH = path.join(dataDir, 'shree_travels.db');
export const db = new DatabaseSync(DB_FILE_PATH);

// Enable WAL mode & foreign keys for reliability and concurrent reads
db.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA foreign_keys = ON;
`);

// ==========================================
// 1. RELATIONAL SQL SCHEMA (7 TABLES)
// ==========================================
db.exec(`
  CREATE TABLE IF NOT EXISTS bookings (
    id TEXT PRIMARY KEY,
    department TEXT NOT NULL DEFAULT 'travels',
    service_type TEXT NOT NULL,
    title TEXT NOT NULL,
    details TEXT DEFAULT '',
    passenger_name TEXT NOT NULL,
    passenger_email TEXT DEFAULT '',
    passenger_phone TEXT NOT NULL,
    passenger_age TEXT DEFAULT '',
    passenger_gender TEXT DEFAULT '',
    boarding_point TEXT DEFAULT '',
    drop_point TEXT DEFAULT '',
    selected_seats TEXT DEFAULT '[]',
    base_price REAL DEFAULT 0,
    addons_cost REAL DEFAULT 0,
    total_amount REAL NOT NULL DEFAULT 0,
    payment_mode TEXT DEFAULT 'upi',
    payment_label TEXT DEFAULT 'UPI / QR',
    emi_details_json TEXT DEFAULT NULL,
    status TEXT NOT NULL DEFAULT 'CONFIRMED',
    created_at TEXT NOT NULL
  );

  CREATE INDEX IF NOT EXISTS idx_bookings_dept ON bookings(department);
  CREATE INDEX IF NOT EXISTS idx_bookings_status ON bookings(status);

  CREATE TABLE IF NOT EXISTS department_inventory (
    id TEXT PRIMARY KEY,
    department TEXT NOT NULL,
    name TEXT NOT NULL,
    meta TEXT DEFAULT '',
    price REAL NOT NULL DEFAULT 0,
    capacity TEXT DEFAULT 'Available',
    status TEXT NOT NULL DEFAULT 'ACTIVE',
    updated_at TEXT NOT NULL
  );

  CREATE INDEX IF NOT EXISTS idx_inventory_dept ON department_inventory(department);

  CREATE TABLE IF NOT EXISTS inquiries (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT DEFAULT '',
    category TEXT DEFAULT 'General',
    message TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'OPEN',
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS admin_users (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    role TEXT NOT NULL,
    branch TEXT NOT NULL,
    phone TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'ACTIVE',
    sales REAL NOT NULL DEFAULT 0,
    can_refund INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS payment_settings (
    setting_key TEXT PRIMARY KEY,
    value_json TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS promo_codes (
    code TEXT PRIMARY KEY,
    discount TEXT NOT NULL,
    category TEXT NOT NULL DEFAULT 'All Services',
    active INTEGER NOT NULL DEFAULT 1,
    uses INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS audit_logs (
    id TEXT PRIMARY KEY,
    actor TEXT NOT NULL,
    action TEXT NOT NULL,
    level TEXT NOT NULL DEFAULT 'info',
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS seat_locks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    booking_id TEXT NOT NULL,
    vehicle_id TEXT NOT NULL,
    travel_date TEXT NOT NULL,
    seat_no TEXT NOT NULL,
    created_at TEXT NOT NULL,
    UNIQUE(vehicle_id, travel_date, seat_no)
  );

  CREATE INDEX IF NOT EXISTS idx_seat_locks_vehicle_date ON seat_locks(vehicle_id, travel_date);

  CREATE TABLE IF NOT EXISTS notification_logs (
    id TEXT PRIMARY KEY,
    booking_id TEXT NOT NULL,
    channel TEXT NOT NULL,
    recipient TEXT NOT NULL,
    subject TEXT DEFAULT '',
    message_preview TEXT DEFAULT '',
    status TEXT NOT NULL,
    error_text TEXT DEFAULT '',
    created_at TEXT NOT NULL
  );

  CREATE INDEX IF NOT EXISTS idx_notif_booking ON notification_logs(booking_id);

  CREATE TABLE IF NOT EXISTS customer_users (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    phone TEXT DEFAULT '',
    password_hash TEXT DEFAULT '',
    auth_provider TEXT NOT NULL DEFAULT 'email',
    google_sub TEXT DEFAULT '',
    avatar_url TEXT DEFAULT '',
    created_at TEXT NOT NULL
  );

  CREATE INDEX IF NOT EXISTS idx_customer_email ON customer_users(email);

  CREATE TABLE IF NOT EXISTS password_resets (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL,
    otp_code TEXT NOT NULL,
    expires_at TEXT NOT NULL,
    used INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL
  );

  CREATE INDEX IF NOT EXISTS idx_password_resets_email ON password_resets(email);
`);

// ==========================================
// 2. SEED INITIAL DATA IF TABLES ARE EMPTY
// ==========================================
const now = new Date().toISOString();

// Seed Bookings
const bookingsCount = db.prepare('SELECT COUNT(*) AS c FROM bookings').get().c;
if (bookingsCount === 0) {
  const insertBooking = db.prepare(`
    INSERT INTO bookings (
      id, department, service_type, title, details,
      passenger_name, passenger_email, passenger_phone, passenger_age, passenger_gender,
      boarding_point, drop_point, selected_seats,
      base_price, addons_cost, total_amount, payment_mode, payment_label, emi_details_json, status, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const seedBookings = [
    ['TRV-849201', 'travels', 'travels', 'Konduskar Travels (Private Sleeper): Kolhapur → Pune', 'Volvo B11R AC Sleeper • 22:30 • Berths: L4, L5', 'Prathamesh Patil', 'prathamesh@example.com', '9822012345', '28', 'Male', 'Shree Travels Counter (Opp. CBS)', 'Pune Swargate', '["L4","L5"]', 1700, 0, 1700, 'upi', 'UPI / QR (GPay)', null, 'CONFIRMED', now],
    ['ST-732194', 'bus', 'bus', 'MSRTC Shivneri (ST Bus): CBS Kolhapur → Pune', 'Volvo AC Seater • Platform 3 • 06:30 AM • Seat: 1W', 'Sneha Deshmukh', 'sneha@example.com', '9765432109', '31', 'Female', 'CBS ST Stand Platform 3', 'Swargate ST Stand', '["1W"]', 550, 0, 550, 'counter', 'Pay at CBS Counter', null, 'CONFIRMED', now],
    ['FLT-558120', 'flights', 'flight', 'Star Air S5-152: Kolhapur (KLH) → Mumbai (BOM)', 'Non-Stop • Economy • 15kg Check-In', 'Dr. Mahesh Joshi', 'mahesh.joshi@example.com', '9823011223', '42', 'Male', 'Kolhapur Airport (KLH)', 'Mumbai T2 (BOM)', '[]', 3250, 0, 3250, 'card', 'Credit / Debit Card', null, 'CONFIRMED', now],
    ['HTL-394012', 'hotels', 'hotel', 'Hotel Sayaji Kolhapur — Deluxe AC Room', '2 Nights • 2 Adults • Complimentary Breakfast', 'Kiran Sawant', 'kiran@example.com', '9764002211', '34', 'Male', 'Hotel Check-In', 'Kolhapur', '[]', 9600, 0, 9600, 'emi', '0% EMI (HDFC • 3 Mos)', '{"bank":"HDFC Bank","tenure":3,"monthlyEmi":3200}', 'CONFIRMED', now],
    ['PNR-824190', 'trains', 'train', '12116 Mahalaxmi Express (3A AC)', 'KOP → Mumbai CSMT • Coach B2, Berth 24', 'Sunil Patil', 'sunil@example.com', '9850998877', '48', 'Male', 'KOP Terminus', 'Mumbai CSMT', '["B2-24"]', 875, 0, 875, 'upi', 'UPI / QR', null, 'CONFIRMED', now],
    ['POL-619480', 'insurance', 'insurance', 'Travel Insurance — Bus & Rail Trip Shield', '5 Days • 2 Travelers • ₹3 Lakh Cover', 'Amit Kulkarni', 'amit@example.com', '9850112233', '29', 'Male', 'Digital Policy', 'Pan-India', '[]', 388, 0, 388, 'card', 'Credit / Debit Card', null, 'CONFIRMED', now],
  ];

  for (const row of seedBookings) {
    insertBooking.run(...row);
  }
}

// Seed Department Inventory (All 10 Departments)
const invCount = db.prepare('SELECT COUNT(*) AS c FROM department_inventory').get().c;
if (invCount === 0) {
  const insertInv = db.prepare(`
    INSERT INTO department_inventory (id, department, name, meta, price, capacity, status, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const seedInv = [
    // ST Bus
    ['ST-01', 'bus', 'MSRTC Shivneri Volvo AC (CBS → Pune)', 'Platform 3 • 06:30 AM • 2+2 Seater', 550, '24/40 left', 'ACTIVE'],
    ['ST-02', 'bus', 'MSRTC Shivshahi AC (CBS → Pune)', 'Platform 2 • 09:00 AM • 2+2 Seater', 435, '28/42 left', 'ACTIVE'],
    ['ST-03', 'bus', 'MSRTC Hirkani Semi-Luxury (CBS → Pune)', 'Platform 1 • 01:30 PM • Non-AC', 360, '31/44 left', 'ACTIVE'],
    ['ST-04', 'bus', 'MSRTC Ashwamedh Multi-Axle (CBS → Mumbai)', 'Platform 3 • 07:00 AM • Volvo AC', 820, '20/40 left', 'ACTIVE'],
    ['ST-05', 'bus', 'KSRTC Airavat Club Class (CBS → Bengaluru)', 'Platform 6 • 08:30 PM • Interstate', 1080, '18/40 left', 'ACTIVE'],
    // Private Travels
    ['TRV-01', 'travels', 'Konduskar Volvo B11R AC Sleeper (2+1)', 'Kolhapur → Pune • 10:30 PM', 850, '16/30 berths', 'ACTIVE'],
    ['TRV-02', 'travels', 'VRL I-Shift Multi-Axle Sleeper (2+1)', 'Kolhapur → Pune • 11:15 PM', 900, '14/30 berths', 'ACTIVE'],
    ['TRV-03', 'travels', 'Sanjay BharatBenz AC Sleeper (2+1)', 'Kolhapur → Pune • 09:00 PM', 650, '19/30 berths', 'ACTIVE'],
    ['TRV-04', 'travels', 'Konduskar Volvo B11R Sleeper (2+1)', 'Kolhapur → Mumbai • 09:30 PM', 999, '15/30 berths', 'ACTIVE'],
    ['TRV-05', 'travels', 'Paulo Scania Multi-Axle Sleeper', 'Kolhapur → Goa • 01:45 AM', 750, '14/30 berths', 'ACTIVE'],
    // Flights
    ['FLT-01', 'flights', 'Star Air S5-152 (Kolhapur KLH → Mumbai BOM)', 'Non-Stop • 08:40 AM • 55m', 3250, '14 seats', 'ACTIVE'],
    ['FLT-02', 'flights', 'IndiGo 6E-2041 (Delhi DEL → Mumbai BOM)', 'Non-Stop • 06:00 AM • 2h 15m', 4850, '22 seats', 'ACTIVE'],
    ['FLT-03', 'flights', 'Emirates EK-507 (Mumbai BOM → Dubai DXB)', 'Non-Stop • 03:45 PM • 3h 10m', 18900, '9 seats', 'ACTIVE'],
    // Hotels
    ['HTL-01', 'hotels', 'Hotel Sayaji Kolhapur (5-Star)', 'Deluxe AC Room • Free Breakfast', 4800, '8 rooms', 'ACTIVE'],
    ['HTL-02', 'hotels', 'Mahalaxmi Heritage Inn (Near Ambabai Temple)', 'AC Family Room • 200m from Temple', 1499, '12 rooms', 'ACTIVE'],
    ['HTL-03', 'hotels', 'Taj Fort Aguada Resort & Spa (Goa)', 'Sea View Cottage • Buffet Breakfast', 14500, '4 rooms', 'ACTIVE'],
    // Trains
    ['TRN-01', 'trains', '12116 Mahalaxmi Superfast Express', 'Kolhapur (KOP) → Mumbai CSMT • 03:00 PM', 875, '3A Avl 42', 'ACTIVE'],
    ['TRN-02', 'trains', '11030 Koyna Day Express', 'Kolhapur (KOP) → Mumbai CSMT • 08:15 AM', 680, 'CC Avl 36', 'ACTIVE'],
    ['TRN-03', 'trains', '17416 Haripriya Express', 'Kolhapur (KOP) → Tirupati • 11:40 AM', 1120, '3A Avl 19', 'ACTIVE'],
    // Insurance
    ['INS-01', 'insurance', 'Bus & Rail Trip Shield (Kolhapur Express)', 'Domestic • ₹3 Lakh Cover • ₹29/day', 49, 'Instant Issue', 'ACTIVE'],
    ['INS-02', 'insurance', 'India Domestic Travel Protect', 'Domestic • ₹5 Lakh Medical & Baggage', 199, 'Instant Issue', 'ACTIVE'],
    ['INS-03', 'insurance', 'International Travel Guard — Silver', 'Schengen/US • $100,000 Cashless', 890, 'Embassy PDF', 'ACTIVE'],
    // Holidays
    ['HOL-01', 'holidays', 'Kolhapur to Goa Beach Weekend Escape', '3D/2N • Sleeper + Resort + Sightseeing', 6999, '12 slots', 'ACTIVE'],
    ['HOL-02', 'holidays', 'Magical Bali Island & Nusa Penida', '6D/5N • Flights + 4★ Villa + Meals', 48999, '8 slots', 'ACTIVE'],
    ['HOL-03', 'holidays', 'Tirupati–Shirdi Pilgrim Family Special', '4D/3N • AC Coach + VIP Darshan', 8499, '18 slots', 'ACTIVE'],
    // Activities
    ['ACT-01', 'activities', 'Shri Ambabai Mahalaxmi VIP Darshan + Prasad', 'Kolhapur • 09:30 AM / 04:30 PM', 499, '30 passes', 'ACTIVE'],
    ['ACT-02', 'activities', 'Panhala Fort, Jyotiba & Rankala AC Cab Tour', 'Kolhapur • Full Day Private Cab', 2499, '6 cabs', 'ACTIVE'],
    // Visa
    ['VIS-01', 'visa', 'Dubai (UAE) 30-Day Express Tourist eVisa', '48 Hours • Digital PDF + OTB', 6999, 'Fast Track', 'ACTIVE'],
    ['VIS-02', 'visa', 'Schengen Europe Tourist Visa Assistance', '12–15 Days • Full Doc Audit', 10999, 'VFS Slot', 'ACTIVE'],
    ['VIS-03', 'visa', 'Kolhapur PSK Tatkal Passport Assistance', '1–3 Days • Priority Appointment', 3999, 'PSK Desk', 'ACTIVE'],
    // EMI
    ['EMI-01', 'emi', 'HDFC Bank SmartEMI (0% No-Cost)', '3 & 6 Months 0% • Min ₹5,000', 0, 'Instant API', 'ACTIVE'],
    ['EMI-02', 'emi', 'Bajaj Finserv EMI Network Card', '3, 6, 9 Months • ₹0 Down Payment', 0, 'Cardless', 'ACTIVE'],
  ];

  for (const row of seedInv) {
    insertInv.run(...row, now);
  }
}

// Seed Inquiries
const inqCount = db.prepare('SELECT COUNT(*) AS c FROM inquiries').get().c;
if (inqCount === 0) {
  db.prepare(`
    INSERT INTO inquiries (id, name, phone, email, category, message, status, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    'INQ-41029',
    'Rohan Jadhav',
    '9890123456',
    'rohan.jadhav@example.com',
    'Private Travels / ST Bus',
    'Need 4 AC Sleeper berths from CBS Kolhapur to Mumbai this Friday night.',
    'OPEN',
    now
  );
}

// Seed Admin Users
const adminCount = db.prepare('SELECT COUNT(*) AS c FROM admin_users').get().c;
if (adminCount === 0) {
  const insertAdmin = db.prepare(`
    INSERT INTO admin_users (id, name, role, branch, phone, status, sales, can_refund, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const seedAdmins = [
    ['ADM-01', 'Rajesh Shinde', 'Branch Manager', 'CBS Main Counter', '9822012345', 'ACTIVE', 148500, 1],
    ['ADM-02', 'Pallavi Kulkarni', 'Senior Ticketing Admin', 'CBS Main Counter', '9765098765', 'ACTIVE', 92400, 1],
    ['ADM-03', 'Sagar More', 'Highway Desk Admin', 'Kawala Naka Hub', '9850445566', 'ACTIVE', 67200, 0],
    ['ADM-04', 'Nikhil Pawar', 'Night Boarding Staff', 'Tawade Hotel NH4', '9890778899', 'PAUSED', 31800, 0],
  ];
  for (const row of seedAdmins) {
    insertAdmin.run(...row, now);
  }
}

// Seed Payment Gateway Settings
const gatewayRow = db.prepare("SELECT value_json FROM payment_settings WHERE setting_key = 'gateway'").get();
if (!gatewayRow) {
  const defaultGateway = {
    upiEnabled: true,
    upiId: 'shreetravels@okhdfcbank',
    cardEnabled: true,
    netBankingEnabled: true,
    emiEnabled: true,
    counterPayEnabled: true,
    agencyCommissionPct: 8,
    settlementBank: 'HDFC Bank — Kolhapur Station Rd (•••• 4829)',
  };
  db.prepare('INSERT INTO payment_settings (setting_key, value_json, updated_at) VALUES (?, ?, ?)').run(
    'gateway',
    JSON.stringify(defaultGateway),
    now
  );
}

// Seed Notification (Email SMTP & WhatsApp) Configuration
const notifRow = db.prepare("SELECT value_json FROM payment_settings WHERE setting_key = 'notifications'").get();
if (!notifRow) {
  const defaultNotifications = {
    emailEnabled: true,
    smtpHost: 'smtp.gmail.com',
    smtpPort: 587,
    smtpSecure: false,
    smtpUser: 'shreetravelskolhapur@gmail.com',
    smtpPass: '',
    fromName: 'Shree Travels Agency Kolhapur',
    whatsappEnabled: true,
    whatsappProvider: 'wa_link', // 'wa_link' or 'cloud_api'
    agencyWhatsappNumber: '919822012345',
    whatsappPhoneId: '',
    whatsappToken: '',
    autoOpenWhatsapp: false
  };
  db.prepare('INSERT INTO payment_settings (setting_key, value_json, updated_at) VALUES (?, ?, ?)').run(
    'notifications',
    JSON.stringify(defaultNotifications),
    now
  );
}

// Seed Promo Codes
const couponCount = db.prepare('SELECT COUNT(*) AS c FROM promo_codes').get().c;
if (couponCount === 0) {
  const insertCoupon = db.prepare(`
    INSERT INTO promo_codes (code, discount, category, active, uses, created_at)
    VALUES (?, ?, ?, ?, ?, ?)
  `);
  const seedCoupons = [
    ['SHREEFIRST', '12% OFF', 'Private Travels', 1, 142],
    ['SAFE49', 'Flat ₹49 Cover', 'Travel Insurance', 1, 89],
    ['SHIVNERI50', '₹50 Cashback', 'ST / MSRTC Bus', 1, 114],
    ['NOCOSTEMI', '0% Interest EMI', 'All Services', 1, 63],
  ];
  for (const row of seedCoupons) {
    insertCoupon.run(...row, now);
  }
}

// Seed Initial Audit Log
const logCount = db.prepare('SELECT COUNT(*) AS c FROM audit_logs').get().c;
if (logCount === 0) {
  db.prepare('INSERT INTO audit_logs (id, actor, action, level, created_at) VALUES (?, ?, ?, ?, ?)').run(
    'LOG-100',
    'System',
    'Initialized Shree Travels SQLite relational database (7 tables ready)',
    'success',
    now
  );
}

// Helper to write an audit log entry
export function recordAuditLog(actor, action, level = 'info') {
  const id = `LOG-${Math.floor(1000 + Math.random() * 9000)}`;
  db.prepare('INSERT INTO audit_logs (id, actor, action, level, created_at) VALUES (?, ?, ?, ?, ?)').run(
    id,
    actor,
    action,
    level,
    new Date().toISOString()
  );
}

// Helper to map DB booking row back to API JSON format expected by frontend
export function formatBookingRow(row) {
  return {
    id: row.id,
    department: row.department,
    createdAt: row.created_at,
    item: {
      type: row.service_type,
      title: row.title,
      details: row.details
    },
    passenger: {
      fullName: row.passenger_name,
      email: row.passenger_email,
      phone: row.passenger_phone,
      age: row.passenger_age,
      gender: row.passenger_gender
    },
    boardingPoint: row.boarding_point,
    dropPoint: row.drop_point,
    selectedSeats: JSON.parse(row.selected_seats || '[]'),
    pricing: {
      basePrice: row.base_price,
      addonsCost: row.addons_cost,
      total: row.total_amount,
      paymentMode: row.payment_mode,
      paymentLabel: row.payment_label,
      emiDetails: row.emi_details_json ? JSON.parse(row.emi_details_json) : null
    },
    status: row.status
  };
}
