import { render, screen, fireEvent, waitFor } from '@testing-library/react-native';
import { Linking, Share } from 'react-native';
import Haber from '../app/haber/[id]';
import * as api from '../api';
import * as saved from '../saved';

const mockReplace = jest.fn();
jest.mock('expo-router', () => ({
  useLocalSearchParams: () => ({ id: 'a' }),
  router: { replace: (...a: unknown[]) => mockReplace(...a) },
  Stack: { Screen: () => null },
}));
jest.mock('expo-image', () => ({ Image: () => null }));

const detail = { id: 'a', title: 'Haber başlığı', spot: 'Haber spotu', category: 'Ajanlar', categorySlug: 'ajanlar', url: 'https://www.yzgundemi.com/haber/a/', date: '2026-12-05T10:00:00Z', image: null, body: 'Gövde metni.', sources: [{ title: 'Kaynak bir', url: 'https://k.com/1', publisher: 'K' }], keyPoints: ['Madde'] };

beforeEach(() => { jest.restoreAllMocks(); mockReplace.mockReset(); });

test('başlık, spot, gövde ve kaynak görünür; kaynak tarayıcıda açılır', async () => {
  jest.spyOn(api, 'fetchDetail').mockResolvedValue(detail);
  const open = jest.spyOn(Linking, 'openURL').mockResolvedValue(undefined as any);
  render(<Haber />);
  await waitFor(() => expect(screen.getByText('Haber başlığı')).toBeTruthy());
  expect(screen.getByText('Haber spotu')).toBeTruthy();
  expect(screen.getByText('Gövde metni.')).toBeTruthy();
  fireEvent.press(screen.getByText('Kaynak bir'));
  expect(open).toHaveBeenCalledWith('https://k.com/1');
});

test('404 ise bulunamadı ekranı, çökmez', async () => {
  jest.spyOn(api, 'fetchDetail').mockRejectedValue(new api.NotFoundError('x'));
  jest.spyOn(saved, 'getSaved').mockResolvedValue(null);
  render(<Haber />);
  await waitFor(() => expect(screen.getByText('Bu haber bulunamadı')).toBeTruthy());
  fireEvent.press(screen.getByText('Gündeme dön'));
  expect(mockReplace).toHaveBeenCalledWith('/');
});

test('ağ yokken kayıtlı haber depodan gösterilir', async () => {
  jest.spyOn(api, 'fetchDetail').mockRejectedValue(new Error('offline'));
  jest.spyOn(saved, 'getSaved').mockResolvedValue({ ...detail, title: 'Kayıtlı başlık' });
  render(<Haber />);
  await waitFor(() => expect(screen.getByText('Kayıtlı başlık')).toBeTruthy());
});

test('paylaş ve kaydet', async () => {
  jest.spyOn(api, 'fetchDetail').mockResolvedValue(detail);
  const share = jest.spyOn(Share, 'share').mockResolvedValue({ action: 'sharedAction' } as any);
  const toggle = jest.spyOn(saved, 'toggleSave').mockResolvedValue(true);
  render(<Haber />);
  await waitFor(() => expect(screen.getByText('Haber başlığı')).toBeTruthy());
  fireEvent.press(screen.getByLabelText('Paylaş'));
  expect(share).toHaveBeenCalledWith(expect.objectContaining({ url: detail.url }));
  fireEvent.press(screen.getByLabelText('Kaydet'));
  await waitFor(() => expect(toggle).toHaveBeenCalledWith(detail));
  await waitFor(() => expect(screen.getByLabelText('Kaydedildi')).toBeTruthy());
});
