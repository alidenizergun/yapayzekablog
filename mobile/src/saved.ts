// Kaydedilen haberler: haberin tamamı telefonda saklanır, internet olmadan okunur.
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Detail } from './api';

const KEY = 'saved:v1';
type Entry = Detail & { savedAt: number };

let queue: Promise<unknown> = Promise.resolve();
// Yazmalar sıraya alınır; art arda iki dokunuş birbirini ezmesin.
const serial = <T>(fn: () => Promise<T>): Promise<T> => {
  const next = queue.then(fn, fn);
  queue = next.catch(() => {});
  return next;
};

async function read(): Promise<Entry[]> {
  try { return JSON.parse((await AsyncStorage.getItem(KEY)) ?? '[]'); } catch { return []; }
}

export const listSaved = async (): Promise<Detail[]> => (await read()).sort((a, b) => b.savedAt - a.savedAt);
export const isSaved = async (id: string) => (await read()).some((e) => e.id === id);
export const getSaved = async (id: string): Promise<Detail | null> => (await read()).find((e) => e.id === id) ?? null;

export const toggleSave = (d: Detail): Promise<boolean> => serial(async () => {
  const all = await read();
  const exists = all.some((e) => e.id === d.id);
  const next = exists ? all.filter((e) => e.id !== d.id) : [...all, { ...d, savedAt: Date.now() + all.length / 1000 }];
  await AsyncStorage.setItem(KEY, JSON.stringify(next));
  return !exists;
});
