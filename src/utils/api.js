// Dynamic API base URL: automatically uses localhost:5000 on PC
// or the host LAN IP (e.g. http://192.168.1.37:5000) when opened from a phone!
export function getApiBase() {
  if (typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_URL) {
    return String(import.meta.env.VITE_API_URL).replace(/\/+$/, '');
  }
  if (typeof window === 'undefined') return 'http://localhost:5000';
  if (window.location.protocol === 'file:') return 'http://localhost:5000';
  const host = (window.location.hostname || '').toLowerCase();
  // When hosted on Vercel or custom domain without VITE_API_URL env var, route API calls to Render backend
  if (
    host.endsWith('.vercel.app') ||
    host.includes('rajutoursandtravels.com') ||
    host.includes('skipholidays.com')
  ) {
    return 'https://rajutravels.onrender.com';
  }
  // Same-origin when served directly by Docker / Node Express
  if (window.location.protocol === 'https:' || window.location.port === '5000' || window.location.port === '') {
    return window.location.origin;
  }
  return `http://${host || 'localhost'}:5000`;
}

export async function apiFetch(path, options = {}, timeoutMs = 1800) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  const superAdminToken =
    typeof window !== 'undefined' ? sessionStorage.getItem('shree_superadmin_token') : null;
  try {
    const res = await fetch(`${getApiBase()}${path}`, {
      headers: {
        'Content-Type': 'application/json',
        ...(superAdminToken ? { Authorization: `Bearer ${superAdminToken}` } : {}),
        ...(options.headers || {})
      },
      ...options,
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    clearTimeout(timer);
    throw err;
  }
}
