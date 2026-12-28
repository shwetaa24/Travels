import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.join(__dirname, '..', 'dist');
const portalsDir = path.join(distDir, 'portals');
const indexHtmlPath = path.join(distDir, 'index.html');

if (!fs.existsSync(indexHtmlPath)) {
  console.error('dist/index.html not found! Run vite build first.');
  process.exit(1);
}

if (!fs.existsSync(portalsDir)) {
  fs.mkdirSync(portalsDir, { recursive: true });
}

const baseHtml = fs.readFileSync(indexHtmlPath, 'utf8');

const makePortalHtml = (title, portalMode, dept = '') => {
  const scriptTag = dept
    ? `<script>window.__SHREE_PORTAL__="${portalMode}";window.__SHREE_DEPT__="${dept}";</script>`
    : `<script>window.__SHREE_PORTAL__="${portalMode}";</script>`;
  return baseHtml.replace(/<title>.*?<\/title>/, `<title>${title}</title>${scriptTag}`);
};

// Main Admin & SuperAdmin standalone portals
fs.writeFileSync(
  path.join(distDir, 'admin.html'),
  makePortalHtml('Admin Portal | admin.rajutoursandtravels.com', 'admin', 'bus'),
  'utf8'
);

fs.writeFileSync(
  path.join(distDir, 'superadmin.html'),
  makePortalHtml('SuperAdmin Console | superadmin.rajutoursandtravels.com', 'superadmin'),
  'utf8'
);

// Dedicated standalone Admin HTML file for EVERY navigation section
const departments = [
  { id: 'bus', title: 'ST Bus Admin | bus.admin.rajutoursandtravels.com' },
  { id: 'travels', title: 'Private Travels Admin | travels.admin.rajutoursandtravels.com' },
  { id: 'flights', title: 'Flight Admin | flight.admin.rajutoursandtravels.com' },
  { id: 'hotels', title: 'Hotel Admin | hotel.admin.rajutoursandtravels.com' },
  { id: 'trains', title: 'Train Admin | train.admin.rajutoursandtravels.com' },
  { id: 'insurance', title: 'Insurance Admin | insurance.admin.rajutoursandtravels.com' },
  { id: 'holidays', title: 'Holiday Admin | holiday.admin.rajutoursandtravels.com' },
  { id: 'activities', title: 'Activities Admin | activities.admin.rajutoursandtravels.com' },
  { id: 'visa', title: 'Visa & PSK Admin | visa.admin.rajutoursandtravels.com' },
  { id: 'emi', title: '0% EMI Admin | emi.admin.rajutoursandtravels.com' },
];

departments.forEach(d => {
  fs.writeFileSync(
    path.join(portalsDir, `admin-${d.id}.html`),
    makePortalHtml(d.title, 'admin', d.id),
    'utf8'
  );
});

console.log('Generated all standalone portal builds:');
console.log(' - dist/index.html         (Public Website)');
console.log(' - dist/admin.html         (Main Admin Portal)');
console.log(' - dist/superadmin.html    (SuperAdmin Console)');
console.log(` - dist/portals/admin-*.html (${departments.length} Dedicated Department Admin Portals)`);
