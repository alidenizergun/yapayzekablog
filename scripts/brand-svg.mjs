// Şirket logo kartları için vektör logolar üretir: public/logo/marka/<anahtar>.svg
// Her logo 100×100 kare bir alana, görsel ağırlıkları eşit olacak şekilde (alan bazlı) ortalanır; kart beyaz bir
// karonun içinde gösterilir, böylece bütün logolar aynı büyüklükte ve her çözünürlükte net görünür.
// Kaynaklar (ikisi de CC0): svg-logos (@iconify-json/logos, renkli) ve Simple Icons (tek renk, marka renginde).
// Çalıştırma (paketler repoya eklenmez):
//   mkdir -p /tmp/ic && cd /tmp/ic && npm i @iconify-json/logos@1 simple-icons@16 && npm i simple-icons6@npm:simple-icons@6
//   node scripts/brand-svg.mjs /tmp/ic/node_modules
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { BRANDS } from '../src/lib/brands.js';

const NM = process.argv[2];
if (!NM) { console.error('kullanım: node scripts/brand-svg.mjs <node_modules yolu>'); process.exit(1); }
const req = createRequire(path.join(NM, 'x.js'));
const logos = req('@iconify-json/logos/icons.json');
const si = req('simple-icons');
const si6 = req('simple-icons6');
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const OUT = path.join(ROOT, 'public/logo/marka');
const META = path.join(ROOT, 'data/marka-logolari.json');

// anahtar → kaynak. "logos:x" renkli svg-logos, "si:x" Simple Icons (güncel), "si6:x" Simple Icons 6 (sonradan kaldırılanlar)
const MAP = {
  openai: 'logos:openai-icon', anthropic: 'logos:anthropic-icon', claude: 'logos:claude-icon', google: 'logos:google-icon',
  gemini: 'logos:google-gemini-icon', deepmind: 'brand:deepmind', meta: 'logos:meta-icon', microsoft: 'logos:microsoft-icon',
  nvidia: 'si:nvidia', apple: 'logos:apple', samsung: 'logos:samsung', deepseek: 'logos:deepseek-icon', alibaba: 'si:alibabacloud',
  intel: 'logos:intel', amd: 'logos:amd', tesla: 'si:tesla', naver: 'si:naver', lg: 'si:lg', reddit: 'logos:reddit-icon',
  ollama: 'logos:ollama', snowflake: 'logos:snowflake-icon', palantir: 'si:palantir', huggingface: 'logos:hugging-face-icon',
  xai: 'logos:x-ai', x: 'logos:x', mistral: 'logos:mistral-ai-icon', perplexity: 'logos:perplexity-icon',
  cloudflare: 'logos:cloudflare-icon', databricks: 'logos:databricks-icon', adobe: 'logos:adobe-icon', ibm: 'logos:ibm',
  oracle: 'logos:oracle', salesforce: 'logos:salesforce', qualcomm: 'logos:qualcomm', github: 'logos:github-icon',
  cursor: 'logos:cursor-icon', arm: 'si:arm', tsmc: 'logos:tsmc', bytedance: 'si:bytedance', huawei: 'si:huawei',
  xiaomi: 'si:xiaomi', baidu: 'si:baidu', amazon: 'si6:amazon',
};

function source(ref) {
  const [set, name] = ref.split(':');
  if (set === 'logos') {
    const i = logos.icons[name];
    if (!i) return null;
    return { body: i.body, x: i.left || 0, y: i.top || 0, w: i.width || logos.width, h: i.height || logos.height, from: `svg-logos (CC0) logos:${name}` };
  }
  if (set === 'brand') {
    const b = BRANDS[name];
    return b?.path ? { body: `<path fill="${b.onLight}" d="${b.path}"/>`, x: 0, y: 0, w: 24, h: 24, from: 'Simple Icons (CC0, src/lib/brands.js)' } : null;
  }
  const lib = set === 'si6' ? si6 : si;
  const icon = Object.values(lib).find((v) => v && v.slug === name) || (lib.Get && lib.Get(name));
  if (!icon) return null;
  return { body: `<path fill="#${icon.hex}" d="${icon.path}"/>`, x: 0, y: 0, w: 24, h: 24, from: `Simple Icons (CC0) ${name}${set === 'si6' ? ' (v6)' : ''}` };
}

// Alan bazlı boyutlandırma: kare logolar ~60, geniş yazı logoları en fazla 74 genişlik
function frame(s) {
  const area = 4300;
  let k = Math.sqrt(area / (s.w * s.h));
  k = Math.min(k, 78 / s.w, 66 / s.h);
  const w = s.w * k, h = s.h * k;
  const tx = (100 - w) / 2 - s.x * k, ty = (100 - h) / 2 - s.y * k;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><g transform="translate(${tx.toFixed(3)} ${ty.toFixed(3)}) scale(${k.toFixed(5)})">${s.body}</g></svg>\n`;
}

const meta = JSON.parse(fs.readFileSync(META, 'utf8'));
const today = new Date().toISOString().slice(0, 10);
for (const [key, ref] of Object.entries(MAP)) {
  const s = source(ref);
  if (!s) { console.log('YOK', key, ref); continue; }
  fs.writeFileSync(path.join(OUT, `${key}.svg`), frame(s));
  meta[key] = { from: s.from, fetched: today };
  console.log('ok', key, '←', s.from);
}
fs.writeFileSync(META, JSON.stringify(Object.fromEntries(Object.entries(meta).sort()), null, 2) + '\n');
