// Zernio üzerinden tek seferlik paylaşım (elle deneme). Kullanım: node scripts/zernio-post.mjs
// Ortam: ZERNIO_API_KEY (GitHub secret), POST_TEXT, POST_IMAGE (isteğe bağlı), POST_PLATFORM (varsayılan twitter)
const KEY = process.env.ZERNIO_API_KEY;
const TEXT = process.env.POST_TEXT || '';
const IMAGE = process.env.POST_IMAGE || '';
const PLATFORM = process.env.POST_PLATFORM || 'twitter';
const API = 'https://zernio.com/api/v1';
if (!KEY) { console.error('ZERNIO_API_KEY yok.'); process.exit(1); }
if (!TEXT.trim()) { console.error('POST_TEXT boş.'); process.exit(1); }

async function call(path, init = {}) {
  const res = await fetch(API + path, { ...init, headers: { Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json' } });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) { console.error(`HTTP ${res.status}:`, JSON.stringify(body).slice(0, 600)); process.exit(1); }
  return body;
}

const acc = await call('/accounts');
const list = Array.isArray(acc) ? acc : (acc.accounts || []);
console.log('Bağlı hesaplar:', list.map((a) => a.platform).join(', ') || '(yok)');
const target = list.find((a) => String(a.platform).toLowerCase() === PLATFORM || (PLATFORM === 'twitter' && String(a.platform).toLowerCase() === 'x'));
if (!target) { console.error(`${PLATFORM} hesabı Zernio'da bağlı değil.`); process.exit(1); }

const payload = { content: TEXT, platforms: [{ platform: PLATFORM, accountId: target._id || target.id }], publishNow: true };
if (IMAGE) payload.mediaItems = [{ url: IMAGE, type: 'image' }];
console.log(`Gönderiliyor: ${[...TEXT].length} karakter, görsel: ${IMAGE ? 'var' : 'yok'}`);
const out = await call('/posts', { method: 'POST', body: JSON.stringify(payload) });
const post = out.post || out;
console.log('Sonuç:', JSON.stringify({ id: post._id || post.id, status: post.status }));
if (process.env.GITHUB_STEP_SUMMARY) {
  const fs = await import('node:fs');
  fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `## Zernio deneme paylaşımı\n- Platform: ${PLATFORM}\n- Gönderi: ${post._id || post.id} · durum: ${post.status}\n`);
}
