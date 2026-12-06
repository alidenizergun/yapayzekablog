// RSS 2.0 beslemesi: son haberler (Feedly, Google News, haber toplayıcılar ve e-posta bülten servisleri için).
// /rss.xml (Türkçe) ve /en/rss.xml (İngilizce çevirisi olan haberler) bu yardımcıyı kullanır.
import { SITE, categoryBySlug } from './site.js';
import { getNews, slugOf, photoSrc } from './news.js';
import { maps, locNewsList, toEn } from '../i18n/index.js';
import { CAT_EN } from '../i18n/paths.js';

const LIMIT = 50;
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
const catEn = (slug) => (CAT_EN[slug] ?? slug).replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase());

export async function rssResponse(context, lang = 'tr') {
  const abs = (p) => new URL(p.replace(/^\//, ''), context.site).href;
  const m = await maps();
  const all = (await getNews()).slice(0, LIMIT * 2);
  const list = locNewsList(all, lang, m).slice(0, LIMIT);
  const en = lang === 'en';
  const home = abs(en ? '/en/' : '/');
  const self = abs(en ? '/en/rss.xml' : '/rss.xml');
  const items = list.map((n) => {
    const d = n.data;
    const path = en ? toEn(`/haber/${slugOf(n)}/`, m) : `/haber/${slugOf(n)}/`;
    const link = abs(path);
    const cat = en ? catEn(d.category) : (categoryBySlug(d.category)?.name ?? d.category);
    // Görsel: haber fotoğrafı (sitenin kendi sunucusundakiler dahil) ya da yayın sırasında üretilen markalı kart
    const img = d.photo ? new URL(photoSrc(d.photo, 1200, 630), context.site).href : abs(`/og/${en ? 'news' : 'haber'}/${slugOf(n)}.jpg`);
    return `<item><title>${esc(d.title)}</title><link>${esc(link)}</link><guid isPermaLink="true">${esc(link)}</guid>`
      + `<pubDate>${d.date.toUTCString()}</pubDate><category>${esc(cat)}</category>`
      + `<description>${esc(d.spot)}</description>`
      + `<media:content url="${esc(img)}" medium="image" /></item>`;
  }).join('\n');
  const last = list[0]?.data.date ?? new Date();
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:media="http://search.yahoo.com/mrss/">
<channel>
<title>${esc(en ? `${SITE.name} · AI news in Turkish and English` : SITE.title)}</title>
<link>${esc(home)}</link>
<description>${esc(en ? 'Sourced, fast coverage of artificial intelligence news from Turkey’s AI news site.' : SITE.description)}</description>
<language>${en ? 'en' : 'tr'}</language>
<lastBuildDate>${last.toUTCString()}</lastBuildDate>
<ttl>60</ttl>
<atom:link href="${esc(self)}" rel="self" type="application/rss+xml" />
<image><url>${esc(abs('/logo.png'))}</url><title>${esc(SITE.name)}</title><link>${esc(home)}</link></image>
${items}
</channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
