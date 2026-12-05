// Astro tarafında app-feed.js için yardımcılar.
import { slugOf, newsUrl, catName, ogImageFor } from './news.js';
export const appCtx = (site) => ({ site, slugOf, newsUrl, catName, imageOf: ogImageFor });
