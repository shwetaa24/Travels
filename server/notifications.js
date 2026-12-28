import nodemailer from 'nodemailer';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { queryGet, queryRun, recordAuditLog } from './db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Lightweight .env loader (no external dependency needed)
function loadDotEnv() {
  const envPath = path.join(__dirname, '.env');
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx === -1) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    const val = trimmed.slice(eqIdx + 1).trim().replace(/^["']|["']$/g, '');
    if (key && !process.env[key]) {
      process.env[key] = val;
    }
  }
}
loadDotEnv();

export async function getNotificationConfig() {
  const row = await queryGet("SELECT value_json FROM payment_settings WHERE setting_key = 'notifications'");
  const saved = row ? JSON.parse(row.value_json) : {};

  return {
    emailEnabled: saved.emailEnabled ?? true,
    smtpHost: saved.smtpHost || process.env.SMTP_HOST || 'smtp.gmail.com',
    smtpPort: Number(saved.smtpPort || process.env.SMTP_PORT || 587),
    smtpSecure: saved.smtpSecure ?? (Number(saved.smtpPort || process.env.SMTP_PORT || 587) === 465),
    smtpUser: saved.smtpUser || process.env.SMTP_USER || '',
    smtpPass: saved.smtpPass || process.env.SMTP_PASS || '',
    fromEmail: saved.fromEmail || process.env.SMTP_FROM_EMAIL || 'rajutravels09@gmail.com',
    fromName: saved.fromName || process.env.SMTP_FROM_NAME || 'Raju Tours & Travels Kolhapur',
    adminEmail: saved.adminEmail || process.env.ADMIN_ALERT_EMAIL || saved.smtpUser || 'rajutravels09@gmail.com',
    adminWhatsappNumber: saved.adminWhatsappNumber || process.env.ADMIN_ALERT_WHATSAPP || saved.agencyWhatsappNumber || process.env.AGENCY_WHATSAPP_NUMBER || '919422425629',
    notifyAdminOnPayment: saved.notifyAdminOnPayment ?? true,
    whatsappEnabled: saved.whatsappEnabled ?? true,
    whatsappProvider: saved.whatsappProvider || process.env.WHATSAPP_PROVIDER || 'wa_link', // 'wa_link' | 'cloud_api' | 'twilio'
    agencyWhatsappNumber: saved.agencyWhatsappNumber || process.env.AGENCY_WHATSAPP_NUMBER || '919422425629',
    whatsappPhoneId: saved.whatsappPhoneId || process.env.WHATSAPP_PHONE_ID || '',
    whatsappToken: saved.whatsappToken || process.env.WHATSAPP_TOKEN || '',
    twilioAccountSid: saved.twilioAccountSid || process.env.TWILIO_ACCOUNT_SID || '',
    twilioAuthToken: saved.twilioAuthToken || process.env.TWILIO_AUTH_TOKEN || '',
    twilioWhatsappFrom: saved.twilioWhatsappFrom || process.env.TWILIO_WHATSAPP_FROM || 'whatsapp:+14155238886',
    autoOpenWhatsapp: Boolean(saved.autoOpenWhatsapp),
  };
}

// Escape user-supplied strings before interpolating into HTML emails (prevents HTML/XSS injection)
export function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const SECRET_MASK = '••••••••••••';

export function maskNotificationConfig(cfg) {
  return {
    ...cfg,
    smtpPass: cfg.smtpPass ? SECRET_MASK : '',
    whatsappToken: cfg.whatsappToken ? SECRET_MASK : '',
    twilioAuthToken: cfg.twilioAuthToken ? SECRET_MASK : '',
    hasSmtpPass: Boolean(cfg.smtpPass),
    hasWhatsappToken: Boolean(cfg.whatsappToken),
    hasTwilioToken: Boolean(cfg.twilioAuthToken),
  };
}

export async function saveNotificationConfig(newConfig) {
  const existing = await getNotificationConfig();
  const resolveSecret = (incoming, current) => {
    const val = String(incoming ?? '').trim();
    if (!val || val === SECRET_MASK || /^\u2022+$/.test(val)) return current || '';
    return val;
  };
  const cleaned = {
    ...existing,
    ...newConfig,
    smtpHost: String(newConfig.smtpHost || existing.smtpHost || 'smtp.gmail.com').trim(),
    smtpPort: Number(newConfig.smtpPort) || existing.smtpPort || 587,
    smtpUser: String(newConfig.smtpUser ?? existing.smtpUser ?? '').trim(),
    fromEmail: String(newConfig.fromEmail || newConfig.smtpUser || existing.fromEmail || 'rajutravels09@gmail.com').trim(),
    // Preserve existing secret if masked placeholder was sent back from UI
    smtpPass: resolveSecret(newConfig.smtpPass, existing.smtpPass).replace(/\s+/g, ''),
    whatsappToken: resolveSecret(newConfig.whatsappToken, existing.whatsappToken),
    twilioAuthToken: resolveSecret(newConfig.twilioAuthToken, existing.twilioAuthToken),
  };
  const now = new Date().toISOString();
  await queryRun(`
    INSERT INTO payment_settings (setting_key, value_json, updated_at)
    VALUES ('notifications', ?, ?)
    ON CONFLICT(setting_key) DO UPDATE SET value_json = excluded.value_json, updated_at = excluded.updated_at
  `, [JSON.stringify(cleaned), now]);
  recordAuditLog('SuperAdmin', `Saved Email (${cleaned.smtpUser || 'unset'}) & WhatsApp (${cleaned.whatsappProvider}) config`, 'success');
  return cleaned;
}

function createTransporter(config) {
  const cleanPass = String(config.smtpPass || '').replace(/\s+/g, '');
  const port = Number(config.smtpPort) || 587;
  return nodemailer.createTransport({
    host: String(config.smtpHost || 'smtp.gmail.com').trim(),
    port,
    secure: port === 465 || Boolean(config.smtpSecure),
    auth: {
      user: String(config.smtpUser || '').trim(),
      pass: cleanPass
    }
  });
}

function logNotification({ bookingId, channel, recipient, subject, preview, status, errorText = '' }) {
  const id = `NTF-${Math.floor(10000 + Math.random() * 90000)}`;
  queryRun(`
    INSERT INTO notification_logs (id, booking_id, channel, recipient, subject, message_preview, status, error_text, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `, [id, bookingId, channel, recipient, subject, preview, status, errorText, new Date().toISOString()]).catch(() => {});
  return id;
}

export function formatPhoneWithCountry(rawPhone = '') {
  const digits = String(rawPhone).replace(/\D/g, '');
  if (!digits) return '';
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

export function buildTicketHtml(booking) {
  const seatsText = Array.isArray(booking.selectedSeats) && booking.selectedSeats.length > 0
    ? booking.selectedSeats.join(', ')
    : 'Confirmed Allotment';

  return `
  <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #f8fafc; padding: 24px; border-radius: 16px;">
    <div style="background: linear-gradient(135deg, #0066cc, #1e3a8a); color: #ffffff; padding: 24px; border-radius: 14px 14px 0 0;">
      <div style="font-size: 11px; letter-spacing: 1.5px; text-transform: uppercase; opacity: 0.85;">Official E-Ticket & Boarding Pass</div>
      <h1 style="margin: 6px 0 0; font-size: 24px; font-weight: 900;">Raju Tours & Travels, Kolhapur</h1>
      <p style="margin: 4px 0 0; font-size: 13px; opacity: 0.9;">2019, Yashwant Park, Nr. Dattaji Park, 8th Lane, Rajarampuri, Kolhapur – 416008</p>
    </div>

    <div style="background: #ffffff; padding: 24px; border: 1px solid #e2e8f0; border-top: none; border-radius: 0 0 14px 14px;">
      <div style="background: #ecfdf5; border: 1px solid #a7f3d0; color: #065f46; padding: 12px 16px; border-radius: 10px; font-weight: 700; font-size: 13px; margin-bottom: 18px;">
        ✅ Booking Confirmed! PNR / Reference: <span style="font-size: 15px;">#${booking.id}</span>
      </div>

      <table style="width: 100%; border-collapse: collapse; font-size: 13px; color: #334155;">
        <tr>
          <td style="padding: 8px 0; color: #64748b;">Passenger Name</td>
          <td style="padding: 8px 0; font-weight: 700; text-align: right;">${escapeHtml(booking.passenger?.fullName || 'Guest')}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #64748b;">Mobile Number</td>
          <td style="padding: 8px 0; font-weight: 700; text-align: right;">${escapeHtml(booking.passenger?.phone || '-')}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #64748b;">Service / Journey</td>
          <td style="padding: 8px 0; font-weight: 700; text-align: right;">${escapeHtml(booking.item?.title || '-')}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #64748b;">Details</td>
          <td style="padding: 8px 0; text-align: right;">${escapeHtml(booking.item?.details || '-')}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #64748b;">Seats / Berths</td>
          <td style="padding: 8px 0; font-weight: 700; text-align: right;">${escapeHtml(seatsText)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #64748b;">Payment Method</td>
          <td style="padding: 8px 0; font-weight: 700; text-align: right; color: #0066cc;">${escapeHtml(booking.pricing?.paymentLabel || 'Online')}</td>
        </tr>
        <tr style="border-top: 2px dashed #e2e8f0;">
          <td style="padding: 14px 0 4px; font-size: 15px; font-weight: 800; color: #0f172a;">Total Amount</td>
          <td style="padding: 14px 0 4px; font-size: 20px; font-weight: 900; text-align: right; color: #0f172a;">₹${Number(booking.pricing?.total || 0).toLocaleString('en-IN')}</td>
        </tr>
      </table>

      <div style="margin-top: 20px; padding: 12px 16px; background: #f1f5f9; border-radius: 10px; font-size: 12px; color: #475569;">
        <strong>Raju Tours & Travels Support:</strong> 0231-2533099 / 0231-2523499 | Mobile: 09422425629, 9765720890<br/>
        Email: rajutravels09@gmail.com | Please carry a valid Govt Photo ID during boarding.
      </div>
    </div>
  </div>`;
}

export function buildWhatsAppText(booking) {
  return [
    `✅ *Raju Tours & Travels — Booking Confirmed!*`,
    `*PNR:* #${booking.id}`,
    `*Passenger:* ${booking.passenger?.fullName} (${booking.passenger?.phone})`,
    `*Service:* ${booking.item?.title}`,
    `*Details:* ${booking.item?.details}`,
    `*Payment:* ${booking.pricing?.paymentLabel || 'Online'}`,
    `*Total Paid:* ₹${Number(booking.pricing?.total || 0).toLocaleString('en-IN')}`,
    ``,
    `📍 *Head Office:* 2019, Yashwant Park, Nr. Dattaji Park, 8th Lane, Rajarampuri, Kolhapur – 416008`,
    `📞 *Contact:* 09422425629 / 9765720890 | Tel: 0231-2533099`
  ].join('\n');
}

export async function verifySmtpConnection(overrideConfig) {
  const config = { ...(await getNotificationConfig()), ...(overrideConfig || {}) };
  const cleanPass = String(config.smtpPass || '').replace(/\s+/g, '');
  if (!config.smtpUser || !cleanPass) {
    return {
      ok: false,
      message: 'Enter BOTH your real Sender Email and your 16-digit Gmail App Password (or SMTP password) first.'
    };
  }
  try {
    const transporter = createTransporter(config);
    await transporter.verify();
    return {
      ok: true,
      message: `SMTP Connected! Ready to send real emails from ${config.smtpUser} via ${config.smtpHost}:${config.smtpPort}.`
    };
  } catch (err) {
    return {
      ok: false,
      message: `SMTP Auth Failed: ${err.message}`
    };
  }
}

export async function sendBookingEmail(booking, overrideConfig) {
  const config = { ...(await getNotificationConfig()), ...(overrideConfig || {}) };
  const recipient = booking.passenger?.email?.trim();
  const subject = `Booking Confirmed #${booking.id} — ${booking.item?.title || 'Raju Tours & Travels Ticket'}`;

  if (!config.emailEnabled) {
    return { channel: 'EMAIL', status: 'DISABLED', message: 'Email notifications are turned OFF.' };
  }
  if (!recipient) {
    return { channel: 'EMAIL', status: 'SKIPPED', message: 'No customer email address provided.' };
  }

  const html = buildTicketHtml(booking);
  const preview = `${subject} (To: ${recipient})`;
  const cleanPass = String(config.smtpPass || '').replace(/\s+/g, '');

  if (!config.smtpHost || !config.smtpUser || !cleanPass) {
    logNotification({
      bookingId: booking.id,
      channel: 'EMAIL',
      recipient,
      subject,
      preview,
      status: 'CONFIG_REQUIRED',
      errorText: 'Missing real Sender Email or 16-digit Gmail App Password.'
    });
    return {
      channel: 'EMAIL',
      status: 'CONFIG_REQUIRED',
      recipient,
      message: `SMTP credentials missing! Enter your real Gmail + 16-digit App Password above and click Save to send real email to ${recipient}.`
    };
  }

  try {
    const transporter = createTransporter(config);
    const senderAddr = String(config.fromEmail || config.smtpUser).trim();
    const info = await transporter.sendMail({
      from: `"${config.fromName || 'Raju Tours & Travels Kolhapur'}" <${senderAddr}>`,
      to: recipient,
      replyTo: senderAddr,
      subject,
      html
    });

    logNotification({
      bookingId: booking.id,
      channel: 'EMAIL',
      recipient,
      subject,
      preview: `${preview} • MsgID: ${info.messageId}`,
      status: 'SENT'
    });
    recordAuditLog('Email Engine', `Delivered REAL e-ticket email #${booking.id} to ${recipient}`, 'success');
    return {
      channel: 'EMAIL',
      status: 'SENT',
      recipient,
      messageId: info.messageId,
      message: `REAL email delivered to ${recipient}! Check your inbox (or Spam folder).`
    };
  } catch (err) {
    logNotification({
      bookingId: booking.id,
      channel: 'EMAIL',
      recipient,
      subject,
      preview,
      status: 'FAILED',
      errorText: err.message
    });
    return {
      channel: 'EMAIL',
      status: 'FAILED',
      recipient,
      message: `Email Failed: ${err.message}`
    };
  }
}

export async function sendBookingWhatsApp(booking, overrideConfig) {
  const config = { ...(await getNotificationConfig()), ...(overrideConfig || {}) };
  const phone = formatPhoneWithCountry(booking.passenger?.phone);
  const text = buildWhatsAppText(booking);
  const waUrl = phone
    ? `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
    : `https://wa.me/${config.agencyWhatsappNumber || '919822012345'}?text=${encodeURIComponent(text)}`;

  if (!config.whatsappEnabled) {
    return { channel: 'WHATSAPP', status: 'DISABLED', waUrl, message: 'WhatsApp notifications are turned OFF.' };
  }

  // Provider 1: Meta WhatsApp Business Cloud API (Real automatic background delivery)
  if (config.whatsappProvider === 'cloud_api') {
    if (!config.whatsappPhoneId || !config.whatsappToken) {
      return {
        channel: 'WHATSAPP',
        status: 'CONFIG_REQUIRED',
        waUrl,
        message: 'Enter Meta Phone Number ID & Access Token (or switch to Direct WhatsApp Link).'
      };
    }
    try {
      const apiRes = await fetch(`https://graph.facebook.com/v21.0/${config.whatsappPhoneId}/messages`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${config.whatsappToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          messaging_product: 'whatsapp',
          to: phone,
          type: 'text',
          text: { body: text }
        })
      });
      const resJson = await apiRes.json().catch(() => ({}));
      if (!apiRes.ok) {
        throw new Error(resJson?.error?.message || `HTTP ${apiRes.status}`);
      }
      logNotification({
        bookingId: booking.id,
        channel: 'WHATSAPP',
        recipient: `+${phone}`,
        subject: `Meta WhatsApp Ticket #${booking.id}`,
        preview: text.slice(0, 140),
        status: 'SENT'
      });
      recordAuditLog('Meta WhatsApp', `Delivered REAL WhatsApp ticket #${booking.id} to +${phone}`, 'success');
      return {
        channel: 'WHATSAPP',
        status: 'SENT',
        recipient: `+${phone}`,
        waUrl,
        message: `REAL WhatsApp message sent to +${phone} via Meta Cloud API!`
      };
    } catch (err) {
      logNotification({
        bookingId: booking.id,
        channel: 'WHATSAPP',
        recipient: `+${phone}`,
        subject: `Meta WhatsApp Ticket #${booking.id}`,
        preview: text.slice(0, 140),
        status: 'FAILED',
        errorText: err.message
      });
      return {
        channel: 'WHATSAPP',
        status: 'FAILED',
        recipient: `+${phone}`,
        waUrl,
        message: `Meta Cloud API Error: ${err.message}`
      };
    }
  }

  // Provider 2: Twilio WhatsApp API (Real automatic background delivery — great for quick free sandbox!)
  if (config.whatsappProvider === 'twilio') {
    if (!config.twilioAccountSid || !config.twilioAuthToken) {
      return {
        channel: 'WHATSAPP',
        status: 'CONFIG_REQUIRED',
        waUrl,
        message: 'Enter Twilio Account SID & Auth Token to send via Twilio WhatsApp.'
      };
    }
    try {
      const formBody = new URLSearchParams({
        From: config.twilioWhatsappFrom || 'whatsapp:+14155238886',
        To: `whatsapp:+${phone}`,
        Body: text
      });
      const authHeader = 'Basic ' + Buffer.from(`${config.twilioAccountSid}:${config.twilioAuthToken}`).toString('base64');
      const apiRes = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${config.twilioAccountSid}/Messages.json`, {
        method: 'POST',
        headers: {
          Authorization: authHeader,
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: formBody.toString()
      });
      const resJson = await apiRes.json().catch(() => ({}));
      if (!apiRes.ok) {
        throw new Error(resJson?.message || `HTTP ${apiRes.status}`);
      }
      logNotification({
        bookingId: booking.id,
        channel: 'WHATSAPP',
        recipient: `+${phone}`,
        subject: `Twilio WhatsApp Ticket #${booking.id}`,
        preview: text.slice(0, 140),
        status: 'SENT'
      });
      recordAuditLog('Twilio WhatsApp', `Delivered REAL WhatsApp ticket #${booking.id} to +${phone}`, 'success');
      return {
        channel: 'WHATSAPP',
        status: 'SENT',
        recipient: `+${phone}`,
        waUrl,
        message: `REAL WhatsApp message sent to +${phone} via Twilio!`
      };
    } catch (err) {
      logNotification({
        bookingId: booking.id,
        channel: 'WHATSAPP',
        recipient: `+${phone}`,
        subject: `Twilio WhatsApp Ticket #${booking.id}`,
        preview: text.slice(0, 140),
        status: 'FAILED',
        errorText: err.message
      });
      return {
        channel: 'WHATSAPP',
        status: 'FAILED',
        recipient: `+${phone}`,
        waUrl,
        message: `Twilio Error: ${err.message}`
      };
    }
  }

  // Provider 3: Direct WhatsApp Link (Opens real WhatsApp Web/App for customer's phone with zero API cost)
  logNotification({
    bookingId: booking.id,
    channel: 'WHATSAPP',
    recipient: phone ? `+${phone}` : 'Customer Phone',
    subject: `WhatsApp Ticket #${booking.id}`,
    preview: text.slice(0, 140),
    status: 'READY_WA_LINK'
  });

  return {
    channel: 'WHATSAPP',
    status: 'READY_WA_LINK',
    recipient: phone ? `+${phone}` : 'Customer Phone',
    waUrl,
    autoOpen: Boolean(config.autoOpenWhatsapp),
    message: `Real WhatsApp message ready for +${phone} — click Send to open WhatsApp!`
  };
}

export async function sendAdminBookingEmail(booking, overrideConfig) {
  const config = { ...(await getNotificationConfig()), ...(overrideConfig || {}) };
  const adminRecipient = String(config.adminEmail || config.smtpUser || '').trim();
  const paymentRef = booking.paymentId ? ` | Razorpay ID: ${booking.paymentId}` : '';
  const subject = `[NEW PAID BOOKING] #${booking.id} — ₹${Number(booking.pricing?.total || 0).toLocaleString('en-IN')} (${booking.passenger?.fullName || 'Guest'})`;

  if (!config.emailEnabled || !config.notifyAdminOnPayment) {
    return { channel: 'ADMIN_EMAIL', status: 'DISABLED', recipient: adminRecipient, message: 'Admin email alerts are turned OFF.' };
  }
  if (!adminRecipient) {
    return { channel: 'ADMIN_EMAIL', status: 'SKIPPED', message: 'Admin alert email not configured.' };
  }

  const seatsText = Array.isArray(booking.selectedSeats) && booking.selectedSeats.length > 0
    ? booking.selectedSeats.join(', ')
    : 'Allotted';

  const html = `
  <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #f8fafc; padding: 20px; border-radius: 14px;">
    <div style="background: #0f172a; color: #ffffff; padding: 18px 22px; border-radius: 12px 12px 0 0;">
      <div style="font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #38bdf8;">Raju Tours & Travels Admin Alert</div>
      <h2 style="margin: 6px 0 0; font-size: 20px;">Payment Received — New Booking #${booking.id}</h2>
    </div>
    <div style="background: #ffffff; padding: 22px; border: 1px solid #e2e8f0; border-top: none; border-radius: 0 0 12px 12px; font-size: 13px; color: #334155;">
      <p style="margin-top: 0;"><strong>Amount Paid:</strong> <span style="color: #059669; font-size: 16px; font-weight: 800;">₹${Number(booking.pricing?.total || 0).toLocaleString('en-IN')}</span> (${booking.pricing?.paymentLabel || 'Razorpay'}${paymentRef})</p>
      <table style="width: 100%; border-collapse: collapse;">
        <tr><td style="padding: 6px 0; color: #64748b;">Customer</td><td style="padding: 6px 0; font-weight: 700; text-align: right;">${escapeHtml(booking.passenger?.fullName || 'Guest')}</td></tr>
        <tr><td style="padding: 6px 0; color: #64748b;">Phone</td><td style="padding: 6px 0; font-weight: 700; text-align: right;">${escapeHtml(booking.passenger?.phone || '-')}</td></tr>
        <tr><td style="padding: 6px 0; color: #64748b;">Email</td><td style="padding: 6px 0; font-weight: 700; text-align: right;">${escapeHtml(booking.passenger?.email || '-')}</td></tr>
        <tr><td style="padding: 6px 0; color: #64748b;">Service</td><td style="padding: 6px 0; font-weight: 700; text-align: right;">${escapeHtml(booking.item?.title || '-')}</td></tr>
        <tr><td style="padding: 6px 0; color: #64748b;">Details</td><td style="padding: 6px 0; text-align: right;">${escapeHtml(booking.item?.details || '-')}</td></tr>
        <tr><td style="padding: 6px 0; color: #64748b;">Seats / Berths</td><td style="padding: 6px 0; font-weight: 700; text-align: right;">${escapeHtml(seatsText)}</td></tr>
      </table>
    </div>
  </div>`;

  const cleanPass = String(config.smtpPass || '').replace(/\s+/g, '');
  if (!config.smtpHost || !config.smtpUser || !cleanPass) {
    logNotification({
      bookingId: booking.id,
      channel: 'ADMIN_EMAIL',
      recipient: adminRecipient,
      subject,
      preview: `Admin alert queued for ${adminRecipient}`,
      status: 'CONFIG_REQUIRED',
      errorText: 'Missing Gmail SMTP credentials.'
    });
    return {
      channel: 'ADMIN_EMAIL',
      status: 'CONFIG_REQUIRED',
      recipient: adminRecipient,
      message: `Admin alert email prepared for ${adminRecipient} (Add Gmail App Password in SuperAdmin for live inbox delivery).`
    };
  }

  try {
    const transporter = createTransporter(config);
    const senderAddr = String(config.fromEmail || config.smtpUser).trim();
    const info = await transporter.sendMail({
      from: `"${config.fromName || 'Raju Tours & Travels Kolhapur'}" <${senderAddr}>`,
      to: adminRecipient,
      replyTo: senderAddr,
      subject,
      html
    });
    logNotification({
      bookingId: booking.id,
      channel: 'ADMIN_EMAIL',
      recipient: adminRecipient,
      subject,
      preview: `Delivered admin alert • MsgID: ${info.messageId}`,
      status: 'SENT'
    });
    return {
      channel: 'ADMIN_EMAIL',
      status: 'SENT',
      recipient: adminRecipient,
      message: `Admin alert email sent to ${adminRecipient}.`
    };
  } catch (err) {
    logNotification({
      bookingId: booking.id,
      channel: 'ADMIN_EMAIL',
      recipient: adminRecipient,
      subject,
      preview: `Admin alert failed`,
      status: 'FAILED',
      errorText: err.message
    });
    return {
      channel: 'ADMIN_EMAIL',
      status: 'FAILED',
      recipient: adminRecipient,
      message: `Admin Email Failed: ${err.message}`
    };
  }
}

export async function sendAdminBookingWhatsApp(booking, overrideConfig) {
  const config = { ...(await getNotificationConfig()), ...(overrideConfig || {}) };
  const adminPhone = formatPhoneWithCountry(config.adminWhatsappNumber || config.agencyWhatsappNumber || '919822012345');
  const paymentLine = booking.paymentId ? `*Razorpay ID:* ${booking.paymentId}` : `*Mode:* ${booking.pricing?.paymentLabel || 'Online'}`;

  const text = [
    `🔔 *ADMIN ALERT — Payment Successful!*`,
    `*PNR:* #${booking.id}`,
    `*Customer:* ${booking.passenger?.fullName} (${booking.passenger?.phone})`,
    `*Email:* ${booking.passenger?.email || 'N/A'}`,
    `*Service:* ${booking.item?.title}`,
    `*Amount Paid:* ₹${Number(booking.pricing?.total || 0).toLocaleString('en-IN')}`,
    paymentLine
  ].join('\n');

  const waUrl = `https://wa.me/${adminPhone}?text=${encodeURIComponent(text)}`;

  if (!config.whatsappEnabled || !config.notifyAdminOnPayment) {
    return { channel: 'ADMIN_WHATSAPP', status: 'DISABLED', recipient: `+${adminPhone}`, waUrl, message: 'Admin WhatsApp alerts are OFF.' };
  }

  if (config.whatsappProvider === 'cloud_api' && config.whatsappPhoneId && config.whatsappToken) {
    try {
      const apiRes = await fetch(`https://graph.facebook.com/v21.0/${config.whatsappPhoneId}/messages`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${config.whatsappToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          messaging_product: 'whatsapp',
          to: adminPhone,
          type: 'text',
          text: { body: text }
        })
      });
      const resJson = await apiRes.json().catch(() => ({}));
      if (!apiRes.ok) throw new Error(resJson?.error?.message || `HTTP ${apiRes.status}`);
      logNotification({
        bookingId: booking.id,
        channel: 'ADMIN_WHATSAPP',
        recipient: `+${adminPhone}`,
        subject: `Admin Alert #${booking.id}`,
        preview: text.slice(0, 140),
        status: 'SENT'
      });
      return { channel: 'ADMIN_WHATSAPP', status: 'SENT', recipient: `+${adminPhone}`, waUrl, message: `Admin WhatsApp sent to +${adminPhone} via Meta Cloud API.` };
    } catch (err) {
      logNotification({
        bookingId: booking.id,
        channel: 'ADMIN_WHATSAPP',
        recipient: `+${adminPhone}`,
        subject: `Admin Alert #${booking.id}`,
        preview: text.slice(0, 140),
        status: 'FAILED',
        errorText: err.message
      });
      return { channel: 'ADMIN_WHATSAPP', status: 'FAILED', recipient: `+${adminPhone}`, waUrl, message: `Admin WhatsApp Error: ${err.message}` };
    }
  }

  if (config.whatsappProvider === 'twilio' && config.twilioAccountSid && config.twilioAuthToken) {
    try {
      const formBody = new URLSearchParams({
        From: config.twilioWhatsappFrom || 'whatsapp:+14155238886',
        To: `whatsapp:+${adminPhone}`,
        Body: text
      });
      const authHeader = 'Basic ' + Buffer.from(`${config.twilioAccountSid}:${config.twilioAuthToken}`).toString('base64');
      const apiRes = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${config.twilioAccountSid}/Messages.json`, {
        method: 'POST',
        headers: {
          Authorization: authHeader,
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: formBody.toString()
      });
      const resJson = await apiRes.json().catch(() => ({}));
      if (!apiRes.ok) throw new Error(resJson?.message || `HTTP ${apiRes.status}`);
      logNotification({
        bookingId: booking.id,
        channel: 'ADMIN_WHATSAPP',
        recipient: `+${adminPhone}`,
        subject: `Admin Alert #${booking.id}`,
        preview: text.slice(0, 140),
        status: 'SENT'
      });
      return { channel: 'ADMIN_WHATSAPP', status: 'SENT', recipient: `+${adminPhone}`, waUrl, message: `Admin WhatsApp sent to +${adminPhone} via Twilio.` };
    } catch (err) {
      logNotification({
        bookingId: booking.id,
        channel: 'ADMIN_WHATSAPP',
        recipient: `+${adminPhone}`,
        subject: `Admin Alert #${booking.id}`,
        preview: text.slice(0, 140),
        status: 'FAILED',
        errorText: err.message
      });
      return { channel: 'ADMIN_WHATSAPP', status: 'FAILED', recipient: `+${adminPhone}`, waUrl, message: `Admin Twilio Error: ${err.message}` };
    }
  }

  logNotification({
    bookingId: booking.id,
    channel: 'ADMIN_WHATSAPP',
    recipient: `+${adminPhone}`,
    subject: `Admin Alert #${booking.id}`,
    preview: text.slice(0, 140),
    status: 'READY_WA_LINK'
  });

  return {
    channel: 'ADMIN_WHATSAPP',
    status: 'READY_WA_LINK',
    recipient: `+${adminPhone}`,
    waUrl,
    message: `Admin WhatsApp alert ready for +${adminPhone}.`
  };
}

export async function sendWelcomeEmail(user, isNewAccount = false) {
  const config = await getNotificationConfig();
  const recipient = String(user?.email || '').trim();
  const name = user?.name || 'Valued Traveler';
  const subject = isNewAccount
    ? `Welcome to Raju Tours & Travels, ${name}!`
    : `Welcome back to Raju Tours & Travels, ${name}!`;

  if (!config.emailEnabled || !recipient) {
    return { channel: 'WELCOME_EMAIL', status: 'SKIPPED', recipient, message: 'Email notifications disabled or missing email.' };
  }

  const html = `
  <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #f8fafc; padding: 24px; border-radius: 14px;">
    <div style="background: linear-gradient(135deg, #0066cc, #1e3a8a); color: #ffffff; padding: 24px; border-radius: 12px 12px 0 0;">
      <div style="font-size: 11px; letter-spacing: 1.5px; text-transform: uppercase; opacity: 0.85;">Raju Tours & Travels • Kolhapur</div>
      <h1 style="margin: 6px 0 0; font-size: 22px; font-weight: 800;">${isNewAccount ? 'Welcome to Raju Tours & Travels!' : 'Welcome Back to Raju Tours & Travels!'}</h1>
    </div>
    <div style="background: #ffffff; padding: 24px; border: 1px solid #e2e8f0; border-top: none; border-radius: 0 0 12px 12px; color: #334155; font-size: 14px; line-height: 1.6;">
      <p style="margin-top: 0;">Namaskar <strong>${escapeHtml(name)}</strong>,</p>
      <p>Thank you for signing in to <strong>Raju Tours & Travels</strong> (${escapeHtml(recipient)}). Your account is active for fast online bookings of ST &amp; Private Bus Travels, Flights, Special Tours, Visa, Passport, Foreign Exchange, Hotels, Trains, and Travel Insurance.</p>
      <div style="margin: 18px 0; padding: 14px 16px; background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 10px; font-size: 13px; color: #1e40af;">
        <strong>Need assistance?</strong><br/>
        Raju Tours & Travels — 2019, Yashwant Park, Nr. Dattaji Park, 8th Lane, Rajarampuri, Kolhapur – 416008<br/>
        Mobile: 09422425629, 9765720890 | Tel: 0231-2533099
      </div>
      <p style="font-size: 12px; color: #64748b; margin-bottom: 0;">If this sign-in wasn't you, please reply immediately or contact our office.</p>
    </div>
  </div>`;

  const cleanPass = String(config.smtpPass || '').replace(/\s+/g, '');
  if (!config.smtpHost || !config.smtpUser || !cleanPass) {
    logNotification({
      bookingId: user?.id || 'AUTH',
      channel: 'WELCOME_EMAIL',
      recipient,
      subject,
      preview: `Welcome email queued for ${recipient}`,
      status: 'CONFIG_REQUIRED',
      errorText: 'Missing Brevo/Gmail SMTP credentials.'
    });
    return {
      channel: 'WELCOME_EMAIL',
      status: 'CONFIG_REQUIRED',
      recipient,
      message: 'Add Brevo/Gmail SMTP keys in SuperAdmin or server/.env to deliver welcome emails.'
    };
  }

  try {
    const transporter = createTransporter(config);
    const senderAddr = String(config.fromEmail || config.smtpUser).trim();
    const info = await transporter.sendMail({
      from: `"${config.fromName || 'Raju Tours & Travels Kolhapur'}" <${senderAddr}>`,
      to: recipient,
      replyTo: senderAddr,
      subject,
      html
    });
    logNotification({
      bookingId: user?.id || 'AUTH',
      channel: 'WELCOME_EMAIL',
      recipient,
      subject,
      preview: `Welcome email sent • MsgID: ${info.messageId}`,
      status: 'SENT'
    });
    return { channel: 'WELCOME_EMAIL', status: 'SENT', recipient, message: `Welcome email sent to ${recipient}.` };
  } catch (err) {
    logNotification({
      bookingId: user?.id || 'AUTH',
      channel: 'WELCOME_EMAIL',
      recipient,
      subject,
      preview: 'Welcome email failed',
      status: 'FAILED',
      errorText: err.message
    });
    return { channel: 'WELCOME_EMAIL', status: 'FAILED', recipient, message: `Welcome email failed: ${err.message}` };
  }
}

export async function sendPasswordResetEmail(email, name, otpCode) {
  const config = await getNotificationConfig();
  const recipient = String(email || '').trim();
  const subject = `Your Raju Tours & Travels Password Reset Code: ${otpCode}`;

  if (!config.emailEnabled || !recipient) {
    return { channel: 'PASSWORD_RESET', status: 'DISABLED', recipient, message: 'Email notifications are disabled.' };
  }

  const html = `
  <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #f8fafc; padding: 24px; border-radius: 14px;">
    <div style="background: #0f172a; color: #ffffff; padding: 22px 24px; border-radius: 12px 12px 0 0;">
      <div style="font-size: 11px; letter-spacing: 1.5px; text-transform: uppercase; color: #38bdf8;">Raju Tours & Travels Account Security</div>
      <h1 style="margin: 6px 0 0; font-size: 20px; font-weight: 800;">Password Reset Verification Code</h1>
    </div>
    <div style="background: #ffffff; padding: 24px; border: 1px solid #e2e8f0; border-top: none; border-radius: 0 0 12px 12px; color: #334155; font-size: 14px; line-height: 1.6;">
      <p style="margin-top: 0;">Namaskar <strong>${escapeHtml(name || 'Traveler')}</strong>,</p>
      <p>We received a request to reset the password for your Raju Tours & Travels account (<strong>${escapeHtml(recipient)}</strong>). Enter the 6-digit verification code below on the website:</p>
      <div style="margin: 20px 0; text-align: center;">
        <div style="display: inline-block; padding: 14px 28px; background: #eff6ff; border: 2px dashed #0066cc; border-radius: 12px; font-size: 28px; font-weight: 900; letter-spacing: 8px; color: #0066cc;">
          ${otpCode}
        </div>
      </div>
      <p style="font-size: 12px; color: #64748b;">This code expires in <strong>15 minutes</strong>. If you did not request a password reset, you can safely ignore this email.</p>
    </div>
  </div>`;

  const cleanPass = String(config.smtpPass || '').replace(/\s+/g, '');
  if (!config.smtpHost || !config.smtpUser || !cleanPass) {
    logNotification({
      bookingId: 'PWD-RESET',
      channel: 'PASSWORD_RESET',
      recipient,
      subject,
      preview: `Reset OTP ${otpCode} prepared for ${recipient}`,
      status: 'CONFIG_REQUIRED',
      errorText: 'Missing Brevo/Gmail SMTP credentials.'
    });
    return {
      channel: 'PASSWORD_RESET',
      status: 'CONFIG_REQUIRED',
      recipient,
      message: 'SMTP credentials not configured yet. Add Brevo/Gmail SMTP keys in SuperAdmin or server/.env to deliver real emails.'
    };
  }

  try {
    const transporter = createTransporter(config);
    const senderAddr = String(config.fromEmail || config.smtpUser).trim();
    const info = await transporter.sendMail({
      from: `"${config.fromName || 'Raju Tours & Travels Kolhapur'}" <${senderAddr}>`,
      to: recipient,
      replyTo: senderAddr,
      subject,
      html
    });
    logNotification({
      bookingId: 'PWD-RESET',
      channel: 'PASSWORD_RESET',
      recipient,
      subject,
      preview: `Password reset OTP delivered • MsgID: ${info.messageId}`,
      status: 'SENT'
    });
    return {
      channel: 'PASSWORD_RESET',
      status: 'SENT',
      recipient,
      message: `Password reset code sent to ${recipient}. Check your inbox (or Spam folder).`
    };
  } catch (err) {
    logNotification({
      bookingId: 'PWD-RESET',
      channel: 'PASSWORD_RESET',
      recipient,
      subject,
      preview: 'Password reset email failed',
      status: 'FAILED',
      errorText: err.message
    });
    return {
      channel: 'PASSWORD_RESET',
      status: 'FAILED',
      recipient,
      message: `Could not send reset email: ${err.message}`
    };
  }
}

export async function sendTestEmail(toEmail, overrideConfig) {
  const config = { ...(await getNotificationConfig()), ...(overrideConfig || {}) };
  const sampleBooking = {
    id: `TEST-${Math.floor(1000 + Math.random() * 9000)}`,
    passenger: { fullName: 'Test Customer', email: toEmail, phone: '9822012345' },
    item: {
      title: 'Raju Tours & Travels Live E-Ticket Verification',
      details: 'CBS Kolhapur → Pune • Konduskar Volvo AC Sleeper'
    },
    selectedSeats: ['L1'],
    pricing: { total: 850, paymentLabel: 'UPI / QR (Verified)' }
  };
  return sendBookingEmail(sampleBooking, config);
}

export async function sendTestWhatsApp(toPhone, overrideConfig) {
  const config = { ...(await getNotificationConfig()), ...(overrideConfig || {}) };
  const sampleBooking = {
    id: `WATEST-${Math.floor(1000 + Math.random() * 9000)}`,
    passenger: { fullName: 'Test Customer', email: 'test@rajutoursandtravels.com', phone: toPhone },
    item: {
      title: 'Raju Tours & Travels Live WhatsApp Verification',
      details: 'CBS Kolhapur → Pune • Konduskar Volvo AC Sleeper (Seat L1)'
    },
    selectedSeats: ['L1'],
    pricing: { total: 850, paymentLabel: 'UPI / QR (Verified)' }
  };
  return sendBookingWhatsApp(sampleBooking, config);
}
