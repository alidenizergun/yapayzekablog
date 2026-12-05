import { useCallback, useState } from 'react';
import { FlatList, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useFocusEffect } from 'expo-router';
import type { Detail } from '@/api';
import { listSaved } from '@/saved';
import { NewsCard } from '@/components/NewsCard';
import { fonts, useColors } from '@/theme';

export default function Kaydedilenler() {
  const c = useColors();
  const [items, setItems] = useState<Detail[] | null>(null);
  useFocusEffect(useCallback(() => { listSaved().then(setItems); }, []));
  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: c.bg }}>
      <FlatList
        data={items ?? []}
        keyExtractor={(i) => i.id}
        contentContainerStyle={s.content}
        ListHeaderComponent={<Text style={[s.h, { color: c.fg }]}>Kaydedilenler</Text>}
        renderItem={({ item }) => <NewsCard item={item} onPress={() => router.push(`/haber/${item.id}`)} />}
        ListEmptyComponent={items ? <Text style={[s.empty, { color: c.muted }]}>Henüz kaydettiğin haber yok. Bir haberi okurken "Kaydet"e dokun, internet olmadan da okuyabilirsin.</Text> : undefined}
      />
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  content: { paddingHorizontal: 16, paddingBottom: 24 },
  h: { fontFamily: fonts.displayHeavy, fontSize: 26, paddingTop: 8, paddingBottom: 12 },
  empty: { fontFamily: fonts.body, fontSize: 15, lineHeight: 22 },
});
