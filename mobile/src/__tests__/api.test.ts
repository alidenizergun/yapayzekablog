import AsyncStorage from '@react-native-async-storage/async-storage';
import { fetchFeed, fetchDetail, BASE } from '../api';

const feed = { version: 2, leadId: 'a', items: [{ id: 'a', title: 'A', spot: '', category: 'Ajanlar', categorySlug: 'ajanlar', url: 'u', date: '2026-12-05T10:00:00Z', image: null }] };
const ok = (body: unknown) => Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve(body) } as Response);

beforeEach(async () => { await AsyncStorage.clear(); (global as any).fetch = jest.fn(); });

test('başarılı yanıt önbelleğe yazılır', async () => {
  (fetch as jest.Mock).mockReturnValueOnce(ok(feed));
  const r = await fetchFeed();
  expect(r).toEqual({ leadId: 'a', items: feed.items, fromCache: false });
  expect(fetch).toHaveBeenCalledWith(`${BASE}/uygulama/son-haberler.json`, expect.anything());
  expect(JSON.parse((await AsyncStorage.getItem('feed:v2'))!).items).toHaveLength(1);
});

test('ağ hatasında önbellek döner', async () => {
  (fetch as jest.Mock).mockReturnValueOnce(ok(feed));
  await fetchFeed();
  (fetch as jest.Mock).mockRejectedValueOnce(new Error('offline'));
  const r = await fetchFeed();
  expect(r.fromCache).toBe(true);
  expect(r.items).toEqual(feed.items);
});

test('ağ hatası ve boş önbellekte hata fırlar', async () => {
  (fetch as jest.Mock).mockRejectedValueOnce(new Error('offline'));
  await expect(fetchFeed()).rejects.toThrow();
});

test('HTTP hatası da önbelleğe düşer', async () => {
  (fetch as jest.Mock).mockReturnValueOnce(ok(feed));
  await fetchFeed();
  (fetch as jest.Mock).mockReturnValueOnce(Promise.resolve({ ok: false, status: 503 } as Response));
  expect((await fetchFeed()).fromCache).toBe(true);
});

test('fetchDetail 404 için NotFoundError fırlatır', async () => {
  (fetch as jest.Mock).mockReturnValueOnce(Promise.resolve({ ok: false, status: 404 } as Response));
  await expect(fetchDetail('yok')).rejects.toMatchObject({ name: 'NotFoundError' });
});
