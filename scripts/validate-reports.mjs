// Günlük rapor taramasının eklediği kayıtları denetler; kurala uymayan olursa çıkış kodu 1 verir.
// Kullanım: node scripts/validate-reports.mjs [--base=reports-base.js]
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const { REPORTS, REPORT_TOPICS, REPORTS_CHECKED } = await import(pathToFileURL(path.join(ROOT, 'src/lib/reports.js')).href);
const baseArg = process.argv.find((a) => a.startsWith('--base='));
const baseSlugs = new Set();
if (baseArg) { const b = await import(pathToFileURL(path.resolve(baseArg.split('=')[1])).href); b.REPORTS.forEach((r) => baseSlugs.add(r.slug)); }
const topics = new Set(REPORT_TOPICS.map((t) => t.slug));
const errs = [];
const seenSlug = new Set(), seenUrl = new Set();
for (const r of REPORTS) {
  const id = r.slug || '(slug yok)';
  if (seenSlug.has(r.slug)) errs.push(`${id}: slug yinelenmiş`); seenSlug.add(r.slug);
  const u = String(r.url || '').replace(/\/$/, '');
  if (seenUrl.has(u)) errs.push(`${id}: adres yinelenmiş`); seenUrl.add(u);
  if (baseArg && baseSlugs.has(r.slug)) continue; // yalnızca yeni kayıtlar sıkı denetlenir
  if (!/^[a-z0-9-]+$/.test(r.slug || '')) errs.push(`${id}: slug biçimi`);
  if (!r.publisher || !r.title) errs.push(`${id}: yayıncı/ad eksik`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(r.date || '') || r.date < '2025-01-01' || r.date > new Date(Date.now() + 3 * 3600e3).toISOString().slice(0, 10)) errs.push(`${id}: tarih geçersiz`);
  if (!Array.isArray(r.topics) || !r.topics.length || r.topics.some((t) => !topics.has(t))) errs.push(`${id}: konu geçersiz`);
  if (!/^https:\/\/[^/\s]+\.[^/\s]+/.test(r.url || '')) errs.push(`${id}: adres https değil`);
  for (const k of ['method', 'summary']) if (!r[k]?.tr || !r[k]?.en) errs.push(`${id}: ${k} tr/en eksik`);
  if (!Array.isArray(r.findings) || r.findings.length < 3 || r.findings.length > 4) errs.push(`${id}: bulgu sayısı 3-4 olmalı`);
  for (const f of r.findings || []) if (!f.value || !f.tr || !f.en) errs.push(`${id}: bulgu alanı eksik`);
}
if (!/^\d{4}-\d{2}-\d{2}$/.test(REPORTS_CHECKED)) errs.push('REPORTS_CHECKED geçersiz');
if (errs.length) { console.error('[rapor-denetimi] HATA:\n- ' + errs.join('\n- ')); process.exit(1); }
console.log(`[rapor-denetimi] tamam: ${REPORTS.length} rapor`);
