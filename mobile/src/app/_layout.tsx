import { useEffect } from 'react';
import { DarkTheme, DefaultTheme, router, Stack, ThemeProvider } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getInitialNotification, getMessaging, onNotificationOpenedApp } from '@react-native-firebase/messaging';
import { ASKED_KEY, enablePush, routeFromNotification } from '@/push';
import { applyStoredConsent } from '@/consent';
import * as SplashScreen from 'expo-splash-screen';
import { useColorScheme } from 'react-native';
import { useFonts, SchibstedGrotesk_700Bold, SchibstedGrotesk_800ExtraBold } from '@expo-google-fonts/schibsted-grotesk';
import { Inter_400Regular, Inter_500Medium, Inter_700Bold } from '@expo-google-fonts/inter';
import { SourceSerif4_400Regular, SourceSerif4_600SemiBold } from '@expo-google-fonts/source-serif-4';
import { colors } from '@/theme';

SplashScreen.preventAutoHideAsync();

// Bildirime dokununca ilgili haberi aç; ilk açılışta bildirim izni bir kez sorulur.
function useAppStartup(ready: boolean) {
  useEffect(() => {
    if (!ready) return;
    applyStoredConsent().catch(() => {});
    const m = getMessaging();
    const go = (data?: { [k: string]: unknown }) => { const r = routeFromNotification(data); if (r) router.push(r as never); };
    getInitialNotification(m).then((msg) => go(msg?.data)).catch(() => {});
    const off = onNotificationOpenedApp(m, (msg) => go(msg.data));
    AsyncStorage.getItem(ASKED_KEY).then(async (asked) => {
      if (asked) return;
      await AsyncStorage.setItem(ASKED_KEY, '1');
      await enablePush().catch(() => false);
    });
    return off;
  }, [ready]);
}

export default function RootLayout() {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const c = colors(scheme);
  const [loaded] = useFonts({
    SchibstedGrotesk_700Bold, SchibstedGrotesk_800ExtraBold, Inter_400Regular, Inter_500Medium, Inter_700Bold,
    SourceSerif4_400Regular, SourceSerif4_600SemiBold,
  });
  useEffect(() => { if (loaded) SplashScreen.hideAsync(); }, [loaded]);
  useAppStartup(loaded);
  if (!loaded) return null;
  const base = scheme === 'dark' ? DarkTheme : DefaultTheme;
  return (
    <ThemeProvider value={{ ...base, colors: { ...base.colors, background: c.bg, card: c.bg, text: c.fg, border: c.line, primary: c.accent } }}>
      <Stack screenOptions={{ headerTintColor: c.fg, headerBackButtonDisplayMode: 'minimal' }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="haber/[id]" options={{ title: '', headerShown: true, headerTransparent: false, headerShadowVisible: false, headerStyle: { backgroundColor: c.bg } }} />
      </Stack>
    </ThemeProvider>
  );
}
