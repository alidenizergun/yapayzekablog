// Kullanım ölçümü (Firebase Analytics) yalnızca kullanıcı izin verirse açılır. Varsayılan kapalı.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getAnalytics, setAnalyticsCollectionEnabled } from '@react-native-firebase/analytics';

const KEY = 'analytics:on';

export const analyticsConsent = async () => (await AsyncStorage.getItem(KEY)) === '1';

export async function setAnalyticsConsent(on: boolean) {
  await AsyncStorage.setItem(KEY, on ? '1' : '0');
  await setAnalyticsCollectionEnabled(getAnalytics(), on);
}

export const applyStoredConsent = async () => setAnalyticsCollectionEnabled(getAnalytics(), await analyticsConsent());
