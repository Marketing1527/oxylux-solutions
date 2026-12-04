import { randomBytes, timingSafeEqual } from 'node:crypto';
import { storage, ExistsError } from './storage.js';
import { slotKey, serviceSlotKey, isBookable, overlapping } from './schedule.js';
import { httpError } from './http.js';
import { SERVICES } from './services.js';

const NONE = /^none/i;
const clean = (v, max = 2000) => String(v ?? '').trim().slice(0, max);

export async function takenSlots() {
  const files = await storage().list('slots/');
  return new Set(files.map((f) => f.slice('slots/'.length)));
}

// A time is taken when the same service is booked at it or at any overlapping start time (5:00 and 6:00 PM overlap).
// Bookings made before services existed have no suffix and were all HBOT.
export function isTaken(taken, date, time, service) {
  return overlapping(date, time).some((t) => taken.has(serviceSlotKey(date, t, service)) || (service === 'hbot' && taken.has(slotKey(date, t))));
}

async function findPath(id) {
  if (!/^[a-z0-9]{8,16}$/.test(id)) return null;
  const files = await storage().list('bookings/');
  return files.find((f) => f.endsWith(`__${id}.json`)) || null;
}

export async function getRecord(id) {
  const p = await findPath(id);
  if (!p) return null;
  const buf = await storage().read(p);
  return buf ? { path: p, record: JSON.parse(buf.toString('utf8')) } : null;
}

export async function listRecords() {
  const files = await storage().list('bookings/');
  const out = await Promise.all(files.filter((f) => f.endsWith('.json')).map(async (f) => {
    const b = await storage().read(f);
    return b ? JSON.parse(b.toString('utf8')) : null;
  }));
  return out.filter(Boolean);
}

// Booking made by the help chat. No health data; the patient signs consent from a private link.
export async function createChatBooking({ service, date, time, name, phone, email, drip }) {
  const s = storage();
  if (!SERVICES[service]) throw httpError(400, 'Unknown service.');
  if (!clean(name) || !clean(phone) || !/.+@.+\..+/.test(clean(email))) throw httpError(400, 'A full name, phone number and email are required.');
  if (!isBookable(date, time)) throw httpError(400, 'That time is not available. Check availability again.');
  const id = randomBytes(6).toString('hex');
  const now = new Date().toISOString();
  const key = serviceSlotKey(date, time, service);
  if (isTaken(await takenSlots(), date, time, service)) throw httpError(409, 'That time was just booked. Check availability again.');
  try { await s.create(`slots/${key}`, id, 'text/plain'); }
  catch (e) { if (e instanceof ExistsError) throw httpError(409, 'That time was just booked. Check availability again.'); throw e; }
  const record = {
    id, type: 'booking', source: 'chat', status: 'confirmed', consent: 'pending', createdAt: now,
    service, serviceName: SERVICES[service], slot: { date, time },
    patient: { name: clean(name, 200), email: clean(email, 200), phone: clean(phone, 50), dob: '' },
    flags: [], screening: [],
    form: { name: clean(name, 200), email: clean(email, 200), phone: clean(phone, 50), ...(service === 'iv' && clean(drip) ? { drip: clean(drip, 80) } : {}) },
    pdf: null,
    history: [{ at: now, action: 'booked by help chat' }],
  };
  try { await s.write(`bookings/${key}__${id}.json`, JSON.stringify(record, null, 2), 'application/json'); }
  catch (e) { await s.remove(`slots/${key}`).catch(() => {}); throw e; }
  return record;
}

// Saves the signed record's HTML copy next to its PDF. A missing or odd copy never blocks a booking.
async function saveBackup(pdfPath, html) {
  const s = String(html || '');
  if (!/^<!doctype html>/i.test(s) || s.length > 2_000_000) return null;
  const path = pdfPath.replace(/\.pdf$/, '.html');
  try { await storage().write(path, s, 'text/html'); return path; } catch (e) { console.error('Backup copy failed:', e.message); return null; }
}

// Saves the drawn signature as its own PNG next to the PDF.
async function saveSignature(pdfPath, dataUrl) {
  const m = /^data:image\/png;base64,([A-Za-z0-9+/=]+)$/.exec(String(dataUrl || ''));
  if (!m || m[1].length > 1_000_000) return null;
  const path = pdfPath.replace(/\.pdf$/, '-signature.png');
  try { await storage().write(path, Buffer.from(m[1], 'base64'), 'image/png'); return path; } catch (e) { console.error('Signature copy failed:', e.message); return null; }
}

// Re-sign links: the front desk creates a private link so a patient can sign a form again
// (for example when the first PDF came out blank). The link carries a random key; the form
// opens with the patient's earlier answers filled in, and they initial and sign again.
const keyOk = (rec, key) => {
  const t = rec?.resign?.token;
  return Boolean(t && typeof key === 'string' && key.length === t.length && timingSafeEqual(Buffer.from(key), Buffer.from(t)));
};
export async function startResign(id, by) {
  const found = await getRecord(String(id));
  if (!found) throw httpError(404, 'Record not found.');
  const r = found.record;
  if (!r.service || !SERVICES[r.service]) throw httpError(400, 'This record has no service to sign for.');
  if (!r.resign) r.resign = { token: randomBytes(16).toString('hex') };
  r.resign.at = new Date().toISOString(); r.resign.by = by;
  r.consent = 'pending';
  r.history.push({ at: r.resign.at, action: 're-sign link created', by });
  await storage().write(found.path, JSON.stringify(r, null, 2), 'application/json');
  return r;
}
const NO_PREFILL = /^(i_|sig_|esign$|date$|website$)/;
export async function resignPrefill(id, key) {
  const found = await getRecord(String(id || ''));
  if (!found || found.record.consent !== 'pending' || !keyOk(found.record, key)) throw httpError(404, 'This link is no longer valid. Please call (353) 465-0532.');
  const r = found.record;
  const form = Object.fromEntries(Object.entries(r.form || {}).filter(([k]) => !NO_PREFILL.test(k)));
  return { service: r.service, form, drip: r.form?.drip || '' };
}

export async function createRecord({ slot, service, screening, form, pdfBase64, backupHtml, signaturePng, meta, bookingId, resignKey }) {
  const s = storage();
  const f = form || {};
  if (!SERVICES[service]) throw httpError(400, 'Please choose a service.');
  if (!clean(f.name) || !clean(f.phone) || !clean(f.email)) throw httpError(400, 'Name, phone and email are required.');
  const pdf = Buffer.from(String(pdfBase64 || '').replace(/^data:application\/pdf;[^,]*,/, ''), 'base64');
  if (pdf.length < 1000 || pdf.subarray(0, 4).toString() !== '%PDF') throw httpError(400, 'The signed consent form is missing. Please sign and submit again.');
  if (pdf.length > 3_500_000) throw httpError(413, 'The signed form is too large. Please try again.');

  // Signing from the private link on a chat booking: attach to that booking.
  if (bookingId) {
    const found = await getRecord(String(bookingId));
    if (!found || found.record.consent !== 'pending' || found.record.service !== service || (found.record.resign && !keyOk(found.record, resignKey))) throw httpError(400, 'This consent link is no longer valid. Please call (353) 465-0532.');
    const r = found.record, stamp = new Date().toISOString();
    if (r.pdf && r.resign) r.previousPdfs = [...(r.previousPdfs || []), r.pdf];
    const pdfPath = `consents/${r.slot?.date || stamp.slice(0, 10)}_${clean(f.name, 80).replace(/[^A-Za-z -]/g, '').trim().replace(/\s+/g, '-') || 'Client'}_${service}_${r.id}${r.resign ? '_resigned-' + stamp.slice(0, 10) : ''}.pdf`;
    await s.write(pdfPath, pdf, 'application/pdf');
    r.pdf = pdfPath; r.consent = 'signed'; r.backup = await saveBackup(pdfPath, backupHtml); r.signature = await saveSignature(pdfPath, signaturePng);
    r.patient = { ...r.patient, name: clean(f.name, 200), email: clean(f.email, 200), phone: clean(f.phone, 50), dob: clean(f.dob, 20) };
    r.flags = [...(f.contra || []), ...(f.rx || []), ...(f.dx || [])].filter((c) => !NONE.test(c));
    r.screening = (Array.isArray(screening) ? screening : []).slice(0, 6).map((g) => ({ title: clean(g?.title, 300), selected: (g?.selected || []).map((x) => clean(x, 200)) }));
    r.form = { ...Object.fromEntries(Object.entries(f).map(([k, v]) => [k, Array.isArray(v) ? v.map((x) => clean(x, 200)) : clean(v)])), ...(r.form.drip ? { drip: r.form.drip } : {}) };
    r.history.push({ at: stamp, action: r.resign ? 'consent signed again (re-sign link)' : 'consent signed' });
    delete r.resign;
    await s.write(found.path, JSON.stringify(r, null, 2), 'application/json');
    return r;
  }

  const id = randomBytes(6).toString('hex');
  const now = new Date().toISOString();
  let key = null;
  if (slot) {
    if (!isBookable(slot.date, slot.time)) throw httpError(400, 'That time is no longer available. Please choose another.');
    key = serviceSlotKey(slot.date, slot.time, service);
    const taken = await takenSlots();
    if (isTaken(taken, slot.date, slot.time, service)) throw httpError(409, 'Someone just booked that time. Please choose another.');
    try { await s.create(`slots/${key}`, id, 'text/plain'); }
    catch (e) { if (e instanceof ExistsError) throw httpError(409, 'Someone just booked that time. Please choose another.'); throw e; }
  }

  const contra = (f.contra || []).filter((c) => !NONE.test(c));
  const record = {
    id,
    type: slot ? 'booking' : 'consent',
    status: slot ? 'confirmed' : 'received',
    createdAt: now,
    service,
    serviceName: SERVICES[service],
    slot: slot ? { date: slot.date, time: slot.time } : null,
    patient: { name: clean(f.name, 200), email: clean(f.email, 200), phone: clean(f.phone, 50), dob: clean(f.dob, 20) },
    flags: [...contra, ...(f.rx || []).filter((c) => !NONE.test(c)), ...(f.dx || []).filter((c) => !NONE.test(c))],
    screening: (Array.isArray(screening) ? screening : []).slice(0, 6).map((g) => ({ title: clean(g?.title, 300), selected: (g?.selected || []).map((x) => clean(x, 200)) })),
    form: Object.fromEntries(Object.entries(f).map(([k, v]) => [k, Array.isArray(v) ? v.map((x) => clean(x, 200)) : clean(v)])),
    pdf: `consents/${(slot?.date || now.slice(0, 10))}_${clean(f.name, 80).replace(/[^A-Za-z -]/g, '').trim().replace(/\s+/g, '-') || 'Client'}_${service}_${id}.pdf`,
    history: [{ at: now, action: slot ? 'booked' : 'consent submitted' }],
    meta: { userAgent: clean(meta?.userAgent, 300) },
  };
  const file = `bookings/${key || 'consent-' + now.slice(0, 10)}__${id}.json`;
  try {
    await s.write(record.pdf, pdf, 'application/pdf');
    record.backup = await saveBackup(record.pdf, backupHtml);
    record.signature = await saveSignature(record.pdf, signaturePng);
    await s.write(file, JSON.stringify(record, null, 2), 'application/json');
  } catch (e) {
    if (key) await s.remove(`slots/${key}`).catch(() => {});
    throw e;
  }
  return record;
}

export async function updateRecord(id, action, by) {
  const found = await getRecord(id);
  if (!found) throw httpError(404, 'Appointment not found.');
  const { path, record } = found;
  const map = { cancel: 'cancelled', complete: 'completed', confirm: 'confirmed', noshow: 'no-show' };
  if (!map[action]) throw httpError(400, 'Unknown action.');
  if (record.slot) {
    // Records from before services existed use the plain slot key.
    const key = `slots/${record.service ? serviceSlotKey(record.slot.date, record.slot.time, record.service) : slotKey(record.slot.date, record.slot.time)}`;
    if (action === 'cancel') await storage().remove(key);
    if (action === 'confirm' && record.status === 'cancelled') {
      try { await storage().create(key, id, 'text/plain'); }
      catch (e) { if (e instanceof ExistsError) throw httpError(409, 'That time has been booked by someone else since it was cancelled.'); throw e; }
    }
  }
  record.status = map[action];
  record.history.push({ at: new Date().toISOString(), action: record.status, by });
  await storage().write(path, JSON.stringify(record, null, 2), 'application/json');
  return record;
}
