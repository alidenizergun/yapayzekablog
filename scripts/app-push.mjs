#!/usr/bin/env node
// Mobil uygulama manşet bildirimi. cron-job.org günde 3 kez app-push.yml'i tetikler (09:00, 12:30, 18:30).
// Son manşet daha önce gönderilmediyse FCM "haberler" konusuna gönderir. Ek paket gerektirmez.
// Gerekli secret: FCM_SERVICE_ACCOUNT (Firebase servis hesabı JSON'u, tek satır).
import fs from 'node:fs';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const FEED_URL = 'https://www.yzgundemi.com/uygulama/son-haberler.json';
const STATE = 'data/app-push-son.json';
const TOPIC = 'haberler';

function clip(text, max = 150) {
  const t = (text || '').replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  const sp = cut.lastIndexOf(' ');
  return (sp > max * 0.6 ? cut.slice(0, sp) : cut).replace(/[\s,;:.–-]+$/, '') + '…';
}

export function decide(feed, last) {
  const items = feed?.items ?? [];
  const lead = items.find((i) => i.id === feed.leadId) ?? items[0];
  if (!lead || lead.id === last?.id) return { send: false };
  return { send: true, id: lead.id, title: lead.title, body: clip(lead.spot) };
}

export const toMessage = (d) => ({
  topic: TOPIC,
  notification: { title: d.title, body: d.body },
  data: { id: d.id },
  android: { priority: 'high' }, // kanal: uygulama kanal oluşturmadığı için FCM'nin varsayılan kanalı
  apns: { payload: { aps: { sound: 'default' } } },
});

export async function run({ stateFile = STATE, getFeed, send }) {
  const last = fs.existsSync(stateFile) ? JSON.parse(fs.readFileSync(stateFile, 'utf8')) : { id: null };
  const d = decide(await getFeed(), last);
  if (!d.send) return 'skipped';
  await send(toMessage(d)); // hata fırlarsa durum yazılmaz, sonraki tetiklemede yeniden denenir
  fs.writeFileSync(stateFile, JSON.stringify({ id: d.id, at: new Date().toISOString() }) + '\n');
  return 'sent';
}

// --- FCM HTTP v1 (servis hesabıyla OAuth, RS256 JWT) ---
const b64u = (x) => Buffer.from(x).toString('base64url');
async function accessToken(sa) {
  const now = Math.floor(Date.now() / 1000);
  const head = b64u(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const claim = b64u(JSON.stringify({ iss: sa.client_email, scope: 'https://www.googleapis.com/auth/firebase.messaging', aud: sa.token_uri, iat: now, exp: now + 3600 }));
  const sig = crypto.sign('RSA-SHA256', Buffer.from(`${head}.${claim}`), sa.private_key).toString('base64url');
  const res = await fetch(sa.token_uri, {
    method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: `${head}.${claim}.${sig}` }),
  });
  if (!res.ok) throw new Error(`OAuth ${res.status}`);
  return (await res.json()).access_token;
}

function fcmSender(sa) {
  return async (message) => {
    const res = await fetch(`https://fcm.googleapis.com/v1/projects/${sa.project_id}/messages:send`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${await accessToken(sa)}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ message }),
    });
    if (!res.ok) throw new Error(`FCM ${res.status}: ${(await res.text()).slice(0, 300)}`);
  };
}

export function parseServiceAccount(raw) {
  try { return JSON.parse(raw); } catch { throw new Error('FCM_SERVICE_ACCOUNT geçerli JSON değil'); }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const raw = process.env.FCM_SERVICE_ACCOUNT;
  if (!raw) { console.error('FCM_SERVICE_ACCOUNT secret eksik'); process.exit(1); }
  const getFeed = async () => {
    const res = await fetch(`${FEED_URL}?t=${Date.now()}`);
    if (!res.ok) throw new Error(`Akış ${res.status}`);
    return res.json();
  };
  let sa;
  try { sa = parseServiceAccount(raw); } catch (e) { console.error(e.message); process.exit(1); }
  run({ getFeed, send: fcmSender(sa) })
    .then((r) => console.log(r === 'sent' ? 'Bildirim gönderildi' : 'Yeni manşet yok, bildirim gönderilmedi'))
    .catch((e) => { console.error(e.message); process.exit(1); });
}
