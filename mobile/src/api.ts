import AsyncStorage from '@react-native-async-storage/async-storage';

export const BASE = 'https://www.yzgundemi.com';
const FEED_KEY = 'feed:v2';

export type ListItem = {
  id: string; title: string; spot: string; category: string; categorySlug: string;
  url: string; date: string; image: string | null;
};
export type Source = { title: string; url: string; publisher?: string };
export type Detail = ListItem & { body: string; sources: Source[]; keyPoints: string[] };
export type Feed = { leadId: string | null; items: ListItem[]; fromCache: boolean };

export class NotFoundError extends Error { name = 'NotFoundError'; }

async function getJson<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE}${path}`, { headers: { Accept: 'application/json' } });
  if (res.status === 404) throw new NotFoundError(path);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return (await res.json()) as T;
}

export async function fetchFeed(): Promise<Feed> {
  try {
    const { leadId, items } = await getJson<{ leadId: string | null; items: ListItem[] }>('/uygulama/son-haberler.json');
    await AsyncStorage.setItem(FEED_KEY, JSON.stringify({ leadId, items }));
    return { leadId: leadId ?? null, items, fromCache: false };
  } catch (err) {
    const cached = await AsyncStorage.getItem(FEED_KEY);
    if (!cached) throw err;
    const { leadId, items } = JSON.parse(cached);
    return { leadId, items, fromCache: true };
  }
}

export const fetchDetail = (id: string) => getJson<Detail>(`/uygulama/haber/${encodeURIComponent(id)}.json`);

export const formatDay = (iso: string) =>
  new Date(iso).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Istanbul' });
