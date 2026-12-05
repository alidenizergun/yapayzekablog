import { useCallback, useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { fetchFeed, readCachedFeed, type Feed, type ListItem } from '@/api';
import { NewsCard } from '@/components/NewsCard';
import { fonts, useColors } from '@/theme';

export default function Gundem() {
  const c = useColors();
  const [feed, setFeed] = useState<Feed | null>(null);
  const [error, setError] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [cat, setCat] = useState<string | null>(null);

  const load = useCallback(async () => {
    try { setFeed(await fetchFeed()); setError(false); } catch { setError(true); }
  }, []);
  useEffect(() => {
    // Önce telefondaki son liste (varsa) hemen gösterilir, ağdan gelen sonra yerine geçer.
    let fresh = false;
    readCachedFeed().then((cached) => { if (cached && !fresh) setFeed(cached); });
    fetchFeed().then((f) => { fresh = true; setFeed(f); setError(false); }, () => { fresh = true; setError(true); });
  }, []);
  const refresh = async () => { setRefreshing(true); await load(); setRefreshing(false); };

  const cats = useMemo(() => {
    const m = new Map<string, string>();
    feed?.items.forEach((i) => m.set(i.categorySlug, i.category));
    return [...m];
  }, [feed]);
  const lead = !cat && feed ? feed.items.find((i) => i.id === feed.leadId) ?? feed.items[0] : undefined;
  const list = (feed?.items ?? []).filter((i) => i !== lead && (!cat || i.categorySlug === cat));
  const open = (i: ListItem) => router.push(`/haber/${i.id}`);

  if (error && !feed) {
    return (
      <SafeAreaView style={[s.center, { backgroundColor: c.bg }]}>
        <Text style={[s.h, { color: c.fg }]}>Haberler yüklenemedi</Text>
        <Text style={[s.p, { color: c.muted }]}>İnternet bağlantını kontrol edip tekrar dene.</Text>
        <Pressable onPress={load} style={[s.btn, { backgroundColor: c.fg }]} accessibilityRole="button">
          <Text style={[s.btnText, { color: c.bg }]}>Tekrar dene</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: c.bg }}>
      <FlatList
        data={list}
        keyExtractor={(i) => i.id}
        contentContainerStyle={s.content}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} tintColor={c.muted} />}
        ListHeaderComponent={
          <View>
            <Text style={[s.logo, { color: c.fg }]}>YZ <Text style={{ color: c.accent }}>Gündemi</Text></Text>
            {feed?.fromCache ? <Text style={[s.offline, { backgroundColor: c.soft, color: c.muted }]}>Bağlantı yok, kayıtlı liste gösteriliyor</Text> : null}
            {cats.length > 1 ? (
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.chips}>
                {[[null, 'Tümü'] as const, ...cats].map(([slug, name]) => {
                  const on = cat === slug;
                  return (
                    <Pressable key={slug ?? 'all'} onPress={() => setCat(slug)} accessibilityRole="button" accessibilityState={{ selected: on }}
                      style={[s.chip, { borderColor: on ? c.fg : c.line, backgroundColor: on ? c.fg : 'transparent' }]}>
                      <Text style={[s.chipText, { color: on ? c.bg : c.fg }]}>{name.toLocaleUpperCase('tr-TR')}</Text>
                    </Pressable>
                  );
                })}
              </ScrollView>
            ) : null}
            {lead ? <NewsCard item={lead} lead onPress={() => open(lead)} /> : null}
          </View>
        }
        renderItem={({ item }) => <NewsCard item={item} onPress={() => open(item)} />}
        ListEmptyComponent={!feed ? <ActivityIndicator testID="loading" color={c.muted} style={{ marginTop: 40 }} />
          : !lead ? <Text style={[s.p, { color: c.muted }]}>{cat ? 'Bu kategoride haber yok.' : 'Henüz haber yok.'}</Text> : undefined}
      />
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  content: { paddingHorizontal: 16, paddingBottom: 24 },
  logo: { fontFamily: fonts.displayHeavy, fontSize: 26, paddingTop: 8, paddingBottom: 12 },
  offline: { fontFamily: fonts.bodyMedium, fontSize: 13, padding: 10, borderRadius: 6, marginBottom: 12, overflow: 'hidden' },
  chips: { gap: 8, paddingBottom: 14 },
  chip: { borderWidth: 1, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 6 },
  chipText: { fontFamily: fonts.bodyBold, fontSize: 11, letterSpacing: 0.5 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  h: { fontFamily: fonts.display, fontSize: 20, marginBottom: 8 },
  p: { fontFamily: fonts.body, fontSize: 15, textAlign: 'center', marginBottom: 16 },
  btn: { paddingHorizontal: 20, paddingVertical: 12, borderRadius: 6 },
  btnText: { fontFamily: fonts.bodyBold, fontSize: 15 },
});
