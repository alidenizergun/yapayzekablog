import { render, screen, fireEvent, waitFor } from '@testing-library/react-native';
import Gundem from '../app/(tabs)/index';
import * as api from '../api';

beforeEach(() => { jest.restoreAllMocks(); jest.spyOn(api, 'readCachedFeed').mockResolvedValue(null); });

jest.mock('expo-router', () => ({ router: { push: jest.fn() } }));
jest.mock('expo-image', () => ({ Image: () => null }));

const item = (id: string, categorySlug: string, image: string | null = 'https://x/y.jpg') => ({
  id, title: `Başlık ${id}`, spot: `Spot ${id}`, category: categorySlug.toUpperCase(), categorySlug, url: 'u', date: '2026-12-05T10:00:00Z', image,
});

test('manşet üstte, görselsiz kart çizilir, kategori süzer', async () => {
  jest.spyOn(api, 'fetchFeed').mockResolvedValue({ leadId: 'b', items: [item('a', 'ajanlar'), item('b', 'donanim'), item('c', 'ajanlar', null)], fromCache: false });
  render(<Gundem />);
  await waitFor(() => expect(screen.getByTestId('lead')).toBeTruthy());
  expect(screen.getByTestId('lead')).toHaveTextContent(/Başlık b/);
  expect(screen.getByText('Başlık c')).toBeTruthy();
  fireEvent.press(screen.getByRole('button', { name: 'DONANIM' }));
  await waitFor(() => expect(screen.queryByText('Başlık a')).toBeNull());
  expect(screen.getAllByText(/Başlık b/).length).toBeGreaterThan(0);
});

test('önbellekten gelince bağlantı uyarısı görünür', async () => {
  jest.spyOn(api, 'fetchFeed').mockResolvedValue({ leadId: null, items: [item('a', 'ajanlar')], fromCache: true });
  render(<Gundem />);
  await waitFor(() => expect(screen.getByText('Bağlantı yok, kayıtlı liste gösteriliyor')).toBeTruthy());
});

test('hiç veri yoksa hata ve yeniden dene', async () => {
  jest.spyOn(api, 'fetchFeed').mockRejectedValue(new Error('offline'));
  render(<Gundem />);
  await waitFor(() => expect(screen.getByText('Haberler yüklenemedi')).toBeTruthy());
  expect(screen.getByText('Tekrar dene')).toBeTruthy();
});

test('yüklenirken gösterge, önbellek anında görünür', async () => {
  let release!: (f: api.Feed) => void;
  jest.spyOn(api, 'readCachedFeed').mockReturnValue(new Promise((r) => { release = r; }));
  jest.spyOn(api, 'fetchFeed').mockReturnValue(new Promise(() => {}));
  await render(<Gundem />);
  expect(screen.getByTestId('loading')).toBeTruthy();
  release({ leadId: null, items: [item('k', 'ajanlar')], fromCache: true });
  await waitFor(() => expect(screen.getByText('Başlık k')).toBeTruthy());
});

test('boş akışta kategori değil genel mesaj', async () => {
  jest.spyOn(api, 'fetchFeed').mockResolvedValue({ leadId: null, items: [], fromCache: false });
  render(<Gundem />);
  await waitFor(() => expect(screen.getByText('Henüz haber yok.')).toBeTruthy());
});

test('küçük kartlarda kategori yazısı yok, manşette var', async () => {
  jest.spyOn(api, 'fetchFeed').mockResolvedValue({ leadId: 'b', items: [item('a', 'ajanlar'), item('b', 'donanim')], fromCache: false });
  render(<Gundem />);
  await waitFor(() => expect(screen.getByText('Başlık a')).toBeTruthy());
  // AJANLAR yalnızca kategori çipinde (buton) geçer, kartta geçmez
  expect(screen.getAllByText('AJANLAR')).toHaveLength(1);
  expect(screen.getByTestId('lead')).toHaveTextContent(/DONANIM/);
});
