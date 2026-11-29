// Şirket logo kartları için gerçek logolar. Önce vektör (public/logo/marka/<anahtar>.svg, scripts/brand-svg.mjs:
// svg-logos ve Simple Icons, CC0; hepsi aynı kare alana eşit görsel ağırlıkla yerleştirilir), yoksa şirketin kendi
// sitesinden indirilen simge (public/logo/marka/<anahtar>.webp, scripts/tool-logos.mjs --set=brands).
import fs from 'node:fs';
import path from 'node:path';

const DIR = path.join(process.cwd(), 'public/logo/marka');
const memo = new Map();
/** "/logo/marka/x.svg", "/logo/marka/x.webp" ya da null */
export const brandLogo = (key) => {
  if (!key) return null;
  if (!memo.has(key)) {
    const ext = ['svg', 'webp'].find((e) => fs.existsSync(path.join(DIR, `${key}.${e}`)));
    memo.set(key, ext ? `/logo/marka/${key}.${ext}` : null);
  }
  return memo.get(key);
};
