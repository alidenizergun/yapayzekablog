// X günlük özet (uzun biçim): son 24 saatin henüz X'te paylaşılmamış tüm haberlerini bullet olarak dizer.
//   node scripts/x-gunluk.mjs kapi     → bu çalışma paylaşmalı mı? ($GITHUB_OUTPUT run=0/1; günde 4 çalışma, 90 dk koruma, 'pasif' gün)
//   node scripts/x-gunluk.mjs hazirla  → .cc/gunun-haberleri.json (aday haberler)
//   node scripts/x-gunluk.mjs olustur  → .cc/siralama.json (Claude'un ilgi sırası, isteğe bağlı) ile metni kurar, denetler,
//                                       $GITHUB_OUTPUT'a text, image, slugs yazar
//   node scripts/x-gunluk.mjs kaydet   → paylaşılan haberleri data/x-gunluk.json'a işler (bir haber X'te iki kez yer almaz)
// Kayıt: data/x-gunluk.json = { "YYYY-MM-DD": { "slugs": [...], "posts": [ISO zamanlar], "pasif": true? } }  (LinkedIn ile ilişkisi yoktur)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIR = path.join(ROOT, 'src/content/haberler');
const CC = path.join(ROOT, '.cc');
const LOG = path.join(ROOT, 'data/x-gunluk.json');
// X, alan adı biçimindeki metni bağlantıya çevirir ve linkli gönderi ~0,20 $ (linksiz ~0,015 $) olur.
// Bu yüzden gönderide hiç bağlantı olmaz; site adı noktasız yazılır.
const FOOTER = 'Yapay zeka gelişmelerini kaçırmamak için şimdi takip edin';
const LINKISH = /(https?:\/\/|www\.)\S+|\b[\w-]+\.(com|net|org|io|ai|co|app|dev|tr|me|ly|gg|tv|xyz)\b/i;
const MIN_ITEMS = 3; // yeni haber bundan azsa o saat atlanır, haberler sonraki paylaşıma kalır
const GUARD_MIN = 90;
const MAX_ITEMS = 10; // bir gönderide en çok bu kadar madde; kalanlar (ilgi sırasında alttakiler) sonraki paylaşıma kalır
const mode = process.argv[2];
const out = (k, v) => process.env.GITHUB_OUTPUT && fs.appendFileSync(process.env.GITHUB_OUTPUT, `${k}<<EOF_${k}\n${v}\nEOF_${k}\n`);
const readJson = (f, d) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return d; } };

function postedSlugs() {
  const log = readJson(LOG, {});
  const set = new Set();
  if (log && !Array.isArray(log)) for (const v of Object.values(log)) (v.slugs || []).forEach((s) => set.add(s));
  return set;
}

function parse(file) {
  const raw = fs.readFileSync(path.join(DIR, file), 'utf8');
  const fm = (raw.match(/^---\n([\s\S]*?)\n---/) || [])[1] || '';
  const get = (k) => { const m = fm.match(new RegExp(`^${k}:\\s*"?(.*?)"?\\s*$`, 'm')); return m ? m[1].replace(/\\"/g, '"') : ''; };
  const photo = (fm.match(/^photo:\n([\s\S]*?)(?=^\S)/m) || [])[1] || '';
  const url = (photo.match(/^\s+url:\s*"(.*?)"/m) || [])[1] || '';
  const tags = ((fm.match(/^tags:\s*\[(.*?)\]/m) || [])[1] || '').split(',').map((t) => t.replace(/["']/g, '').trim()).filter(Boolean);
  return { slug: file.replace(/\.md$/, ''), tags, title: get('title'), spot: get('spot'), date: get('date'), popularity: Number(get('popularity')) || 0, photo: url };
}

// Hashtag: Claude'un seçtiği (.cc/etiketler.json) geçerli olanlar, eksik kalırsa haberlerin kendi etiketlerinden (sık geçenden) tamamlanır.
// Noktalı/boşluklu/bağlantıya benzeyen etiket kabul edilmez (X bağlantı sayarsa gönderi ~0,20 $ olur).
const clean = (t) => {
  const w = String(t).replace(/^#/, '').trim();
  if (!/^[\p{L}\p{N}]{3,30}$/u.test(w) || /^\d+$/.test(w)) return '';
  if (w.toLocaleLowerCase('tr') === 'yapayzeka') return '#YapayZeka';
  return '#' + w[0].toLocaleUpperCase('tr') + w.slice(1);
};
function hashtags(list) {
  const picked = [];
  const add = (t) => { const c = clean(t); if (c && !picked.some((p) => p.toLocaleLowerCase('tr') === c.toLocaleLowerCase('tr'))) picked.push(c); };
  const given = readJson(path.join(CC, 'etiketler.json'), []);
  (Array.isArray(given) ? given : []).forEach(add);
  if (picked.length < 5) {
    const count = new Map();
    for (const x of list) for (const t of x.tags || []) { const w = t.replace(/[^\p{L}\p{N}]/gu, ''); count.set(w, (count.get(w) || 0) + 1); }
    add('YapayZeka');
    [...count.entries()].sort((a, b) => b[1] - a[1]).forEach(([w]) => add(w));
  }
  return picked.slice(0, 5);
}

const today = () => new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Istanbul' });

if (mode === 'kapi') {
  const raw = readJson(LOG, {});
  const log = Array.isArray(raw) ? {} : raw;
  const d = log[today()] || {};
  const last = (d.posts || []).map((t) => new Date(t).valueOf()).sort().pop() || 0;
  let run = 1, why = '';
  if (d.pasif) { run = 0; why = 'bugün pasif işaretli'; }
  else if (Date.now() - last < GUARD_MIN * 60e3) { run = 0; why = `son paylaşımdan ${GUARD_MIN} dakika geçmedi`; }
  console.log(run ? 'Paylaşım yapılacak.' : `Atlandı: ${why}.`);
  out('run', String(run));
} else if (mode === 'hazirla') {
  const since = Date.now() - 24 * 3600e3;
  const posted = postedSlugs();
  const items = fs.readdirSync(DIR).filter((f) => f.endsWith('.md') && f >= new Date(since - 86400e3).toISOString().slice(0, 10))
    .map(parse).filter((x) => x.title && new Date(x.date).valueOf() >= since && !posted.has(x.slug))
    .sort((a, b) => b.popularity - a.popularity);
  fs.mkdirSync(CC, { recursive: true });
  fs.writeFileSync(path.join(CC, 'gunun-haberleri.json'), JSON.stringify(items, null, 2));
  console.log(`${items.length} aday haber (daha önce paylaşılanlar çıkarıldı).`);
  out('count', String(items.length));
} else if (mode === 'olustur') {
  const items = readJson(path.join(CC, 'gunun-haberleri.json'), []);
  const bySlug = new Map(items.map((x) => [x.slug, x]));
  const order = readJson(path.join(CC, 'siralama.json'), []);
  const ranked = [];
  for (const s of Array.isArray(order) ? order : []) if (bySlug.has(s) && !ranked.includes(s)) ranked.push(s);
  if (ranked.length) console.log(`Claude sıralaması kullanıldı (${ranked.length}/${items.length}).`);
  else console.log('Claude sıralaması yok; popülerlik sırası kullanılıyor.');
  for (const x of items) if (!ranked.includes(x.slug)) ranked.push(x.slug); // listede olmayanlar popülerlik sırasıyla sona
  // Başlığında alan adı geçen haber X'te bağlantıya dönüşüp gönderiyi linkli (pahalı) yapar; bu gönderiden çıkarılır.
  const all = ranked.map((s) => bySlug.get(s));
  const list = all.filter((x) => !LINKISH.test(x.title)).slice(0, MAX_ITEMS);
  for (const x of all) if (LINKISH.test(x.title)) console.log(`Başlıkta alan adı var, bu gönderiden çıkarıldı: ${x.title}`);
  const tags = hashtags(list);
  const text = `Yapay zekada son gelişmeler\n\n${list.map((x) => `• ${x.title}`).join('\n')}\n\n${FOOTER}\n\n${tags.join(' ')}`;
  const errs = [];
  if (list.length < MIN_ITEMS) errs.push(`yalnızca ${list.length} haber var (en az ${MIN_ITEMS})`);
  if (tags.length !== 5) errs.push(`hashtag sayısı ${tags.length} (5 olmalı)`);
  if (LINKISH.test(text)) errs.push('metinde bağlantı gibi görünen bir parça var');
  if (list.some((x) => /#|@/.test(x.title))) errs.push('başlıklarda hashtag/etiket var');
  if (errs.length) { console.error('Metin reddedildi: ' + errs.join('; ')); process.exit(1); }
  const top = list.find((x) => x.photo);
  const image = top ? top.photo + (top.photo.includes('?') ? '&' : '?') + 'w=1200&h=630&fit=crop&crop=entropy&auto=format&q=75' : '';
  console.log(`Metin hazır: ${list.length} haber, ${[...text].length} karakter, görsel: ${image ? 'var (' + top.slug + ')' : 'yok'}`);
  fs.writeFileSync(path.join(CC, 'paylasilan-slugs.json'), JSON.stringify(list.map((x) => x.slug)));
  out('text', text);
  out('image', image);
} else if (mode === 'kaydet') {
  const slugs = readJson(path.join(CC, 'paylasilan-slugs.json'), []);
  const raw = readJson(LOG, {});
  const log = Array.isArray(raw) ? Object.fromEntries(raw.map((d) => [d, { slugs: [] }])) : raw;
  const day = today();
  const prev = log[day] || {};
  log[day] = { ...prev, slugs: [...new Set([...(prev.slugs || []), ...slugs])], posts: [...(prev.posts || []), new Date().toISOString()] };
  const keys = Object.keys(log).sort().slice(-30);
  fs.mkdirSync(path.dirname(LOG), { recursive: true });
  fs.writeFileSync(LOG, JSON.stringify(Object.fromEntries(keys.map((k) => [k, log[k]])), null, 2) + '\n');
  console.log(`${slugs.length} haber X günlük kaydına işlendi (${day}).`);
} else {
  console.error('Kullanım: hazirla | olustur | kaydet'); process.exit(2);
}
