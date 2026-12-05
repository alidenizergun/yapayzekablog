import AsyncStorage from '@react-native-async-storage/async-storage';
import { fetchFeed, readCachedFeed, TIMEOUT_MS } from '../api';

beforeEach(async () => { await AsyncStorage.clear(); jest.useRealTimers(); });

test('önbellek varsa ağ beklenmeden okunur', async () => {
  expect(await readCachedFeed()).toBeNull();
  await AsyncStorage.setItem('feed:v2', JSON.stringify({ leadId: 'a', items: [{ id: 'a' }] }));
  expect(await readCachedFeed()).toEqual({ leadId: 'a', items: [{ id: 'a' }], fromCache: true });
});

test('asılı kalan istek zaman aşımıyla önbelleğe düşer', async () => {
  jest.useFakeTimers();
  await AsyncStorage.setItem('feed:v2', JSON.stringify({ leadId: null, items: [] }));
  (global as any).fetch = jest.fn((_u: string, init: RequestInit) => new Promise((_, rej) => {
    init.signal?.addEventListener('abort', () => rej(new Error('aborted')));
  }));
  const p = fetchFeed();
  await jest.advanceTimersByTimeAsync(TIMEOUT_MS + 10);
  expect((await p).fromCache).toBe(true);
});
