// Mobil uygulama (ve eski iOS uygulaması) için son haberler akışı.
// Yalnızca sitede zaten herkese açık olan bilgiler yer alır. leadId: ana sayfadaki manşet.
import { getNews, pickLead } from '../../lib/news.js';
import { toListItem } from '../../lib/app-feed.js';
import { appCtx } from '../../lib/app-ctx.js';

export async function GET(context) {
  const news = await getNews();
  const ctx = appCtx(context.site);
  const lead = pickLead(news);
  const items = news.slice(0, 40).map((n) => toListItem(n, ctx));
  return new Response(JSON.stringify({ version: 2, leadId: lead ? ctx.slugOf(lead) : null, items }), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
