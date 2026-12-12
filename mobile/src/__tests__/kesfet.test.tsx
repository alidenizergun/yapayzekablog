import { render, screen, fireEvent } from '@testing-library/react-native';
import * as WebBrowser from 'expo-web-browser';
import Kesfet from '../app/(tabs)/kesfet';
import { MENU } from '../menu';
import { BASE } from '../api';

jest.mock('expo-web-browser', () => ({ openBrowserAsync: jest.fn(() => Promise.resolve({ type: 'dismiss' })), WebBrowserPresentationStyle: { PAGE_SHEET: 'pageSheet' } }));

test('menü bölümleri sitedeki adlarla', () => {
  expect(MENU.map((s) => s.title)).toEqual(['Araçlar', 'Öğren', 'Raporlar ve veriler', 'YZ Gündemi']);
  for (const s of MENU) for (const i of s.items) expect(i.path).toMatch(/^\/[a-z0-9\-\/#]*$/);
});

test('bağlantıya dokununca site sayfası uygulama içi tarayıcıda açılır', async () => {
  await render(<Kesfet />);
  fireEvent.press(screen.getByText('Sözlük'));
  expect(WebBrowser.openBrowserAsync).toHaveBeenCalledWith(`${BASE}/sozluk/`, expect.anything());
});
