// Mobil uygulama veri biçimi. astro:content'e bağımlı değil; yardımcılar ctx ile verilir (test edilebilsin diye).
// ctx: { site, slugOf, newsUrl, catName, imageOf }
const abs = (u, site) => (u ? new URL(u, site).href : null);

export function toListItem(entry, ctx) {
  const d = entry.data;
  return {
    id: ctx.slugOf(entry),
    title: d.title,
    spot: d.spot || '',
    category: ctx.catName(d.category),
    categorySlug: d.category,
    url: abs(ctx.newsUrl(entry), ctx.site),
    date: d.date.toISOString(),
    image: abs(ctx.imageOf(entry), ctx.site),
  };
}

export function toDetail(entry, ctx) {
  const d = entry.data;
  return {
    ...toListItem(entry, ctx),
    body: entry.body || '',
    sources: (d.sources || []).map(({ title, url, publisher }) => (publisher ? { title, url, publisher } : { title, url })),
    keyPoints: d.keyPoints || [],
  };
}
