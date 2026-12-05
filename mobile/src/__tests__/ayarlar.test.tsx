import { render, screen, fireEvent, waitFor } from '@testing-library/react-native';
import { Alert } from 'react-native';
import Ayarlar from '../app/(tabs)/ayarlar';
import * as push from '../push';
import * as consent from '../consent';

jest.mock('expo-router', () => ({ useFocusEffect: (cb: () => void) => { const R = require('react'); R.useEffect(cb, []); } }));
jest.mock('@react-native-firebase/messaging', () => ({}));
jest.mock('@react-native-firebase/analytics', () => ({}));

test('bildirim açılırken hata olursa uyarı gösterilir, çökmez', async () => {
  jest.spyOn(push, 'pushEnabled').mockResolvedValue(false);
  jest.spyOn(consent, 'analyticsConsent').mockResolvedValue(false);
  jest.spyOn(push, 'enablePush').mockRejectedValue(new Error('offline'));
  const alert = jest.spyOn(Alert, 'alert').mockImplementation(() => {});
  await render(<Ayarlar />);
  await fireEvent(await screen.findByLabelText('Manşet bildirimleri'), 'valueChange', true);
  await waitFor(() => expect(alert).toHaveBeenCalledWith('Bildirim ayarı değiştirilemedi', expect.any(String)));
});
