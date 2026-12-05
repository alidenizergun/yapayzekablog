// Mobil uygulama haber gövdesi: /uygulama/haber/<id>.json
import { getNews, slugOf } from '../../../lib/news.js';
import { toDetail } from '../../../lib/app-feed.js';
import { appCtx } from '../../../lib/app-ctx.js';

export async function getStaticPaths() {
  return (await getNews()).map((entry) => ({ params: { id: slugOf(entry) }, props: { entry } }));
}

export function GET({ props, site }) {
  return new Response(JSON.stringify(toDetail(props.entry, appCtx(site))), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
