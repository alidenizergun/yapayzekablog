// X günlük özet: son 24 saatin haberlerini aday dosyasına yazar (hazirla) ve Claude'un yazdığı metni denetler (denetle).
//   node scripts/x-gunluk.mjs hazirla   → .cc/gunun-haberleri.json (popülerliğe göre sıralı, en fazla 12)
//   node scripts/x-gunluk.mjs denetle   → .cc/tweet.txt geçerliyse $GITHUB_OUTPUT'a metin ve görsel yazar
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIR = path.join(ROOT, 'src/content/haberler');
const CC = path.join(ROOT, '.cc');
const mode = process.argv[2];
const out = (k, v) => process.env.GITHUB_OUTPUT && fs.appendFileSync(process.env.GITHUB_OUTPUT, `${k}<<EOF_${k}\n${v}\nEOF_${k}\n`);

function parse(file) {
  const raw = fs.readFileSync(path.join(DIR, file), 'utf8');
  const fm = (raw.match(/^---\n([\s\S]*?)\n---/) || [])[1] || '';
  const get = (k) => { const m = fm.match(new RegExp(`^${k}:\\s*"?(.*?)"?\\s*$`, 'm')); return m ? m[1].replace(/\\"/g, '"') : ''; };
  const photo = (fm.match(/^photo:\n([\s\S]*?)(?=^\S)/m) || [])[1] || '';
  const url = (photo.match(/^\s+url:\s*"(.*?)"/m) || [])[1] || '';
  return { slug: file.replace(/\.md$/, ''), title: get('title'), spot: get('spot'), date: get('date'), popularity: Number(get('popularity')) || 0, photo: url };
}

if (mode === 'hazirla') {
  const since = Date.now() - 24 * 3600e3;
  const items = fs.readdirSync(DIR).filter((f) => f.endsWith('.md') && f >= new Date(since - 86400e3).toISOString().slice(0, 10))
    .map(parse).filter((x) => x.title && new Date(x.date).valueOf() >= since)
    .sort((a, b) => b.popularity - a.popularity).slice(0, 12);
  fs.mkdirSync(CC, { recursive: true });
  fs.writeFileSync(path.join(CC, 'gunun-haberleri.json'), JSON.stringify(items, null, 2));
  console.log(`${items.length} aday haber yazıldı.`);
  out('count', String(items.length));
} else if (mode === 'denetle') {
  const items = JSON.parse(fs.readFileSync(path.join(CC, 'gunun-haberleri.json'), 'utf8'));
  let text = '';
  try { text = fs.readFileSync(path.join(CC, 'tweet.txt'), 'utf8').trim(); } catch {}
  const LINK = 'www.yzgundemi.com';
  const weighted = [...text].length - LINK.length + 23;
  const urls = text.match(/(https?:\/\/|www\.)\S+|\b[\w-]+\.(com|net|org|io|ai|co)\b/gi) || [];
  const bullets = text.split('\n').filter((l) => l.trim().startsWith('•')).length;
  const errs = [];
  if (!text) errs.push('metin yok');
  if (weighted > 270) errs.push(`çok uzun (${weighted})`);
  if (bullets !== 5) errs.push(`madde sayısı ${bullets} (5 olmalı)`);
  if (urls.length !== 1 || urls[0] !== LINK) errs.push(`link kuralı bozuk: ${urls.join(', ')}`);
  if (!text.endsWith(`Daha fazlası için ${LINK}`)) errs.push('metin "Daha fazlası için www.yzgundemi.com" ile bitmiyor');
  if (/#|@/.test(text)) errs.push('hashtag/etiket var');
  if (errs.length) { console.error('Metin reddedildi: ' + errs.join('; ')); process.exit(1); }
  const top = items.find((x) => x.photo);
  const image = top ? top.photo + (top.photo.includes('?') ? '&' : '?') + 'w=1200&h=630&fit=crop&crop=entropy&auto=format&q=75' : '';
  console.log(`Metin onaylandı (${weighted} karakter). Görsel: ${image ? 'var' : 'yok'}`);
  out('text', text);
  out('image', image);
} else {
  console.error('Kullanım: hazirla | denetle'); process.exit(2);
}
