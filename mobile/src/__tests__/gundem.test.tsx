import { render, screen, fireEvent, waitFor } from '@testing-library/react-native';
import Gundem from '../app/(tabs)/index';
import * as api from '../api';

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
