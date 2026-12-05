import AsyncStorage from '@react-native-async-storage/async-storage';
import * as messaging from '@react-native-firebase/messaging';
import * as analytics from '@react-native-firebase/analytics';
import { enablePush, disablePush, pushEnabled, routeFromNotification } from '../push';
import { analyticsConsent, setAnalyticsConsent, applyStoredConsent } from '../consent';

jest.mock('@react-native-firebase/messaging', () => ({
  getMessaging: jest.fn(() => ({})),
  requestPermission: jest.fn(),
  subscribeToTopic: jest.fn(() => Promise.resolve()),
  unsubscribeFromTopic: jest.fn(() => Promise.resolve()),
  AuthorizationStatus: { NOT_DETERMINED: -1, DENIED: 0, AUTHORIZED: 1, PROVISIONAL: 2, EPHEMERAL: 3 },
}));
jest.mock('@react-native-firebase/analytics', () => ({
  getAnalytics: jest.fn(() => ({})),
  setAnalyticsCollectionEnabled: jest.fn(() => Promise.resolve()),
}));

const m = messaging as jest.Mocked<typeof messaging>;
const a = analytics as jest.Mocked<typeof analytics>;

beforeEach(async () => { await AsyncStorage.clear(); jest.clearAllMocks(); });

test('izin reddedilirse abone olunmaz', async () => {
  (m.requestPermission as jest.Mock).mockResolvedValue(0);
  expect(await enablePush()).toBe(false);
  expect(m.subscribeToTopic).not.toHaveBeenCalled();
  expect(await pushEnabled()).toBe(false);
});

test('izin verilirse haberler konusuna abone olunur', async () => {
  (m.requestPermission as jest.Mock).mockResolvedValue(1);
  expect(await enablePush()).toBe(true);
  expect(m.subscribeToTopic).toHaveBeenCalledWith(expect.anything(), 'haberler');
  expect(await pushEnabled()).toBe(true);
});

test('kapatınca abonelik iptal', async () => {
  (m.requestPermission as jest.Mock).mockResolvedValue(1);
  await enablePush();
  await disablePush();
  expect(m.unsubscribeFromTopic).toHaveBeenCalledWith(expect.anything(), 'haberler');
  expect(await pushEnabled()).toBe(false);
});

test('bildirimden haber rotası', () => {
  expect(routeFromNotification({ id: 'x' })).toBe('/haber/x');
  expect(routeFromNotification({})).toBeNull();
  expect(routeFromNotification(undefined)).toBeNull();
});

test('ölçüm varsayılan kapalı, izinle açılır', async () => {
  expect(await analyticsConsent()).toBe(false);
  await applyStoredConsent();
  expect(a.setAnalyticsCollectionEnabled).toHaveBeenLastCalledWith(expect.anything(), false);
  await setAnalyticsConsent(true);
  expect(a.setAnalyticsCollectionEnabled).toHaveBeenLastCalledWith(expect.anything(), true);
  expect(await analyticsConsent()).toBe(true);
});
