import { useEffect, useState } from 'react';
import { ActivityIndicator, Linking, Pressable, ScrollView, Share, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import Markdown from 'react-native-markdown-display';
import { fetchDetail, formatDay, NotFoundError, type Detail } from '@/api';
import { getSaved, isSaved, toggleSave } from '@/saved';
import { fonts, useColors } from '@/theme';

type State = { status: 'loading' } | { status: 'ok'; d: Detail } | { status: 'missing' } | { status: 'error' };

export default function Haber() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const c = useColors();
  const [st, setSt] = useState<State>({ status: 'loading' });
  const [saved, setSaved] = useState(false);

  const load = async () => {
    setSt({ status: 'loading' });
    try {
      setSt({ status: 'ok', d: await fetchDetail(id) });
    } catch (err) {
      const local = await getSaved(id);
      if (local) setSt({ status: 'ok', d: local });
      else setSt({ status: err instanceof NotFoundError ? 'missing' : 'error' });
    }
  };
  useEffect(() => { load(); isSaved(id).then(setSaved); }, [id]);

  if (st.status === 'loading') return <View style={[s.center, { backgroundColor: c.bg }]}><ActivityIndicator color={c.muted} /></View>;
  if (st.status !== 'ok') {
    const missing = st.status === 'missing';
    return (
      <View style={[s.center, { backgroundColor: c.bg }]}>
        <Text style={[s.h, { color: c.fg }]}>{missing ? 'Bu haber bulunamadı' : 'Haber yüklenemedi'}</Text>
        <Text style={[s.note, { color: c.muted }]}>{missing ? 'Haber kaldırılmış ya da adresi değişmiş olabilir.' : 'İnternet bağlantını kontrol edip tekrar dene.'}</Text>
        <Pressable onPress={missing ? () => router.replace('/') : load} style={[s.btn, { backgroundColor: c.fg }]} accessibilityRole="button">
          <Text style={[s.btnText, { color: c.bg }]}>{missing ? 'Gündeme dön' : 'Tekrar dene'}</Text>
        </Pressable>
      </View>
    );
  }

  const d = st.d;
  const md = {
    body: { color: c.fg, fontFamily: fonts.serif, fontSize: 18, lineHeight: 28 },
    paragraph: { marginTop: 0, marginBottom: 16 },
    heading2: { fontFamily: fonts.display, fontSize: 20, marginTop: 8, marginBottom: 8 },
    heading3: { fontFamily: fonts.display, fontSize: 18, marginTop: 8, marginBottom: 6 },
    strong: { fontFamily: fonts.serifBold, fontWeight: 'normal' as const },
    link: { color: c.accentText },
    bullet_list: { marginBottom: 12 },
    blockquote: { backgroundColor: c.soft, borderLeftColor: c.accent, borderLeftWidth: 3, paddingHorizontal: 12 },
  };

  return (
    <ScrollView style={{ backgroundColor: c.bg }} contentContainerStyle={s.content} contentInsetAdjustmentBehavior="automatic">
      <Text style={[s.cat, { color: c.accentText }]}>{d.category.toLocaleUpperCase('tr-TR')}</Text>
      <Text style={[s.title, { color: c.fg }]} accessibilityRole="header">{d.title}</Text>
      {d.spot ? <Text style={[s.spot, { color: c.muted }]}>{d.spot}</Text> : null}
      <View style={[s.meta, { borderColor: c.line }]}>
        <Text style={[s.date, { color: c.muted }]}>{formatDay(d.date)}</Text>
        <View style={s.actions}>
          <Pressable accessibilityRole="button" accessibilityLabel={saved ? 'Kaydedildi' : 'Kaydet'} hitSlop={10}
            onPress={async () => setSaved(await toggleSave(d))}>
            <Text style={[s.action, { color: saved ? c.accentText : c.fg }]}>{saved ? '★ Kaydedildi' : '☆ Kaydet'}</Text>
          </Pressable>
          <Pressable accessibilityRole="button" accessibilityLabel="Paylaş" hitSlop={10}
            onPress={() => Share.share({ url: d.url, message: `${d.title}\n${d.url}`, title: d.title })}>
            <Text style={[s.action, { color: c.fg }]}>Paylaş</Text>
          </Pressable>
        </View>
      </View>
      {d.image ? <Image source={d.image} style={s.img} contentFit="cover" accessibilityIgnoresInvertColors /> : null}
      {d.keyPoints.length ? (
        <View style={[s.box, { backgroundColor: c.soft }]}>
          <Text style={[s.boxTitle, { color: c.fg }]}>Kısaca</Text>
          {d.keyPoints.map((k) => <Text key={k} style={[s.point, { color: c.fg }]}>• {k}</Text>)}
        </View>
      ) : null}
      <Markdown style={md} onLinkPress={(u) => { Linking.openURL(u).catch(() => {}); return false; }}>{d.body}</Markdown>
      {d.sources.length ? (
        <View style={[s.sources, { borderColor: c.line }]}>
          <Text style={[s.boxTitle, { color: c.fg }]}>Kaynaklar</Text>
          {d.sources.map((src) => (
            <Pressable key={src.url} onPress={() => Linking.openURL(src.url).catch(() => {})} accessibilityRole="link" style={s.source}>
              <Text style={[s.sourceText, { color: c.accentText }]}>{src.title}</Text>
              {src.publisher ? <Text style={[s.date, { color: c.muted }]}>{src.publisher}</Text> : null}
            </Pressable>
          ))}
        </View>
      ) : null}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  content: { paddingHorizontal: 16, paddingTop: 20, paddingBottom: 40 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  cat: { fontFamily: fonts.bodyBold, fontSize: 12, letterSpacing: 0.6, marginBottom: 8 },
  title: { fontFamily: fonts.displayHeavy, fontSize: 28, lineHeight: 34 },
  spot: { fontFamily: fonts.body, fontSize: 17, lineHeight: 25, marginTop: 10 },
  meta: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 12, marginVertical: 14, borderTopWidth: StyleSheet.hairlineWidth, borderBottomWidth: StyleSheet.hairlineWidth },
  date: { fontFamily: fonts.body, fontSize: 13 },
  actions: { flexDirection: 'row', gap: 20 },
  action: { fontFamily: fonts.bodyMedium, fontSize: 14 },
  img: { width: '100%', aspectRatio: 1200 / 630, borderRadius: 6, marginBottom: 18 },
  box: { padding: 14, borderRadius: 6, marginBottom: 18 },
  boxTitle: { fontFamily: fonts.display, fontSize: 16, marginBottom: 8 },
  point: { fontFamily: fonts.body, fontSize: 15, lineHeight: 22, marginBottom: 4 },
  sources: { borderTopWidth: StyleSheet.hairlineWidth, paddingTop: 16, marginTop: 8 },
  source: { paddingVertical: 6 },
  sourceText: { fontFamily: fonts.bodyMedium, fontSize: 15 },
  h: { fontFamily: fonts.display, fontSize: 20, marginBottom: 8, textAlign: 'center' },
  note: { fontFamily: fonts.body, fontSize: 15, textAlign: 'center', marginBottom: 16 },
  btn: { paddingHorizontal: 20, paddingVertical: 12, borderRadius: 6 },
  btnText: { fontFamily: fonts.bodyBold, fontSize: 15 },
});
