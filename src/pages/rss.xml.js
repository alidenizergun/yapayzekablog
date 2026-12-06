// /rss.xml: Türkçe haber beslemesi (son 50 haber)
import { rssResponse } from '../lib/rss.js';

export const GET = (context) => rssResponse(context, 'tr');
