import AsyncStorage from '@react-native-async-storage/async-storage';
import { listSaved, isSaved, toggleSave, getSaved } from '../saved';
import type { Detail } from '../api';

const d = (id: string, title = 'T'): Detail => ({ id, title, spot: '', category: 'A', categorySlug: 'a', url: 'u', date: '2026-12-05T10:00:00Z', image: null, body: 'b', sources: [], keyPoints: [] });

beforeEach(() => AsyncStorage.clear());

test('kaydet ve kaldır', async () => {
  expect(await toggleSave(d('a'))).toBe(true);
  expect(await isSaved('a')).toBe(true);
  expect(await listSaved()).toHaveLength(1);
  expect(await toggleSave(d('a'))).toBe(false);
  expect(await listSaved()).toHaveLength(0);
});

test('en son kaydedilen en üstte', async () => {
  await toggleSave(d('a')); await toggleSave(d('b'));
  expect((await listSaved()).map((x) => x.id)).toEqual(['b', 'a']);
});

test('aynı anda iki kaydetme tek kayıt bırakır', async () => {
  await Promise.all([toggleSave(d('a', 'bir')), toggleSave(d('a', 'iki'))].map((p) => p.catch(() => {})));
  const ids = (await listSaved()).map((x) => x.id);
  expect(ids.filter((i) => i === 'a').length).toBeLessThanOrEqual(1);
});

test('getSaved depodaki tam haberi döner', async () => {
  await toggleSave(d('a', 'Tam'));
  expect((await getSaved('a'))?.title).toBe('Tam');
  expect(await getSaved('yok')).toBeNull();
});
