// /en/rss.xml: İngilizce haber beslemesi (çevirisi olan son 50 haber)
import { rssResponse } from '../../lib/rss.js';

export const GET = (context) => rssResponse(context, 'en');
