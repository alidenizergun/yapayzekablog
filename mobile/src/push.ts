// Manşet bildirimleri: FCM "haberler" konusuna abonelik. Kullanıcı kaydı tutulmaz.
import { PermissionsAndroid, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthorizationStatus, getMessaging, requestPermission, subscribeToTopic, unsubscribeFromTopic } from '@react-native-firebase/messaging';

const TOPIC = 'haberler';
const KEY = 'push:on';
export const ASKED_KEY = 'push:asked';

export async function enablePush(): Promise<boolean> {
  const m = getMessaging();
  if (Platform.OS === 'android' && Number(Platform.Version) >= 33) {
    const r = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS);
    if (r !== PermissionsAndroid.RESULTS.GRANTED) { await AsyncStorage.setItem(KEY, '0'); return false; }
  }
  const status = await requestPermission(m);
  const ok = status === AuthorizationStatus.AUTHORIZED || status === AuthorizationStatus.PROVISIONAL;
  if (ok) await subscribeToTopic(m, TOPIC);
  await AsyncStorage.setItem(KEY, ok ? '1' : '0');
  return ok;
}

export async function disablePush(): Promise<void> {
  await unsubscribeFromTopic(getMessaging(), TOPIC);
  await AsyncStorage.setItem(KEY, '0');
}

export const pushEnabled = async () => (await AsyncStorage.getItem(KEY)) === '1';

export const routeFromNotification = (data?: { [k: string]: unknown }): string | null =>
  typeof data?.id === 'string' && data.id ? `/haber/${data.id}` : null;
