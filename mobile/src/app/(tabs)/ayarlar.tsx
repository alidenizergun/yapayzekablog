import { useCallback, useState } from 'react';
import { Alert, Linking, Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from 'expo-router';
import Constants from 'expo-constants';
import { BASE } from '@/api';
import { disablePush, enablePush, pushEnabled } from '@/push';
import { analyticsConsent, setAnalyticsConsent } from '@/consent';
import { fonts, useColors } from '@/theme';

export default function Ayarlar() {
  const c = useColors();
  const [push, setPush] = useState(false);
  const [stats, setStats] = useState(false);
  useFocusEffect(useCallback(() => { pushEnabled().then(setPush); analyticsConsent().then(setStats); }, []));

  const fail = () => Alert.alert('Bildirim ayarı değiştirilemedi', 'İnternet bağlantını kontrol edip tekrar dene.');
  const togglePush = async (on: boolean) => {
    if (!on) { try { await disablePush(); setPush(false); } catch { fail(); } return; }
    let ok: boolean;
    try { ok = await enablePush(); } catch { fail(); return; }
    setPush(ok);
    if (!ok) Alert.alert('Bildirim izni kapalı', 'Bildirimleri açmak için telefonun ayarlarından YZ Gündemi\'ne izin ver.', [
      { text: 'Vazgeç', style: 'cancel' }, { text: 'Ayarları aç', onPress: () => Linking.openSettings() },
    ]);
  };
  const toggleStats = async (on: boolean) => { try { await setAnalyticsConsent(on); setStats(on); } catch { /* bir sonraki açılışta yeniden uygulanır */ } };

  const Row = ({ title, note, value, onChange }: { title: string; note: string; value: boolean; onChange: (v: boolean) => void }) => (
    <View style={[s.row, { borderColor: c.line }]}>
      <View style={{ flex: 1 }}>
        <Text style={[s.title, { color: c.fg }]}>{title}</Text>
        <Text style={[s.note, { color: c.muted }]}>{note}</Text>
      </View>
      <Switch value={value} onValueChange={onChange} trackColor={{ true: c.accent }} accessibilityLabel={title} />
    </View>
  );
  const Link = ({ label, path }: { label: string; path: string }) => (
    <Pressable onPress={() => Linking.openURL(`${BASE}${path}`).catch(() => {})} accessibilityRole="link" style={[s.row, { borderColor: c.line }]}>
      <Text style={[s.title, { color: c.fg }]}>{label}</Text>
      <Text style={{ color: c.muted }}>›</Text>
    </Pressable>
  );

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: c.bg }}>
      <ScrollView contentContainerStyle={s.content}>
        <Text style={[s.h, { color: c.fg }]}>Ayarlar</Text>
        <Row title="Manşet bildirimleri" note="Günde 3 kez: sabah, öğle ve akşam günün öne çıkan haberi." value={push} onChange={togglePush} />
        <Row title="Kullanım istatistiği paylaş" note="Uygulamayı geliştirmemiz için anonim kullanım verisi. Kişisel bilgi toplanmaz." value={stats} onChange={toggleStats} />
        <Text style={[s.section, { color: c.muted }]}>YZ GÜNDEMİ</Text>
        <Link label="Web sitesi" path="/" />
        <Link label="Hakkımızda" path="/hakkimizda/" />
        <Link label="Künye" path="/kunye/" />
        <Link label="Gizlilik" path="/gizlilik/" />
        <Link label="Hata bildir" path="/hata-bildir/" />
        <Text style={[s.version, { color: c.muted }]}>Sürüm {Constants.expoConfig?.version ?? ''}</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  content: { paddingHorizontal: 16, paddingBottom: 32 },
  h: { fontFamily: fonts.displayHeavy, fontSize: 26, paddingTop: 8, paddingBottom: 12 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, paddingVertical: 14, borderBottomWidth: StyleSheet.hairlineWidth },
  title: { fontFamily: fonts.bodyMedium, fontSize: 16 },
  note: { fontFamily: fonts.body, fontSize: 13, lineHeight: 18, marginTop: 2 },
  section: { fontFamily: fonts.bodyBold, fontSize: 12, letterSpacing: 0.6, marginTop: 28, marginBottom: 4 },
  version: { fontFamily: fonts.body, fontSize: 12, marginTop: 24, textAlign: 'center' },
});
