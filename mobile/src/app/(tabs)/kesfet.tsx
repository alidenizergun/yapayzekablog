import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as WebBrowser from 'expo-web-browser';
import { BASE } from '@/api';
import { MENU } from '@/menu';
import { fonts, useColors } from '@/theme';

export default function Kesfet() {
  const c = useColors();
  // Site sayfaları uygulamanın içinde, sistem tarayıcı penceresinde açılır (kapatınca uygulamaya dönülür).
  const open = (path: string) => WebBrowser.openBrowserAsync(`${BASE}${path}`, {
    controlsColor: c.accent, toolbarColor: c.bg, presentationStyle: WebBrowser.WebBrowserPresentationStyle.PAGE_SHEET,
  }).catch(() => {});
  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: c.bg }}>
      <ScrollView contentContainerStyle={s.content}>
        <Text style={[s.h, { color: c.fg }]}>Keşfet</Text>
        {MENU.map((sec) => (
          <View key={sec.title}>
            <Text style={[s.section, { color: c.accentText }]}>{sec.title.toLocaleUpperCase('tr-TR')}</Text>
            {sec.items.map((item) => (
              <Pressable key={item.path} onPress={() => open(item.path)} accessibilityRole="link"
                style={({ pressed }) => [s.row, { borderColor: c.line, opacity: pressed ? 0.6 : 1 }]}>
                <View style={{ flex: 1 }}>
                  <Text style={[s.label, { color: c.fg }]}>{item.label}</Text>
                  {item.note ? <Text style={[s.note, { color: c.muted }]}>{item.note}</Text> : null}
                </View>
                <Text style={{ color: c.muted, fontSize: 18 }}>›</Text>
              </Pressable>
            ))}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  content: { paddingHorizontal: 16, paddingBottom: 32 },
  h: { fontFamily: fonts.displayHeavy, fontSize: 26, paddingTop: 8, paddingBottom: 4 },
  section: { fontFamily: fonts.bodyBold, fontSize: 12, letterSpacing: 0.6, marginTop: 24, marginBottom: 4 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 13, borderBottomWidth: StyleSheet.hairlineWidth },
  label: { fontFamily: fonts.bodyMedium, fontSize: 16 },
  note: { fontFamily: fonts.body, fontSize: 13, marginTop: 2 },
});
