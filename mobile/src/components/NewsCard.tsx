import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { formatDay, type ListItem } from '@/api';
import { fonts, useColors } from '@/theme';

type Props = { item: ListItem; lead?: boolean; onPress: () => void };

export function NewsCard({ item, lead, onPress }: Props) {
  const c = useColors();
  return (
    <Pressable testID={lead ? 'lead' : undefined} onPress={onPress} accessibilityRole="link"
      style={({ pressed }) => [lead ? s.lead : s.row, { borderColor: c.line, opacity: pressed ? 0.7 : 1 }]}>
      {item.image ? (
        <Image source={item.image} style={lead ? s.leadImg : s.thumb} contentFit="cover" transition={150} accessibilityIgnoresInvertColors />
      ) : null}
      <View style={lead ? undefined : s.text}>
        {lead ? <Text style={[s.cat, { color: c.accentText }]}>{item.category.toLocaleUpperCase('tr-TR')}</Text> : null}
        <Text style={[lead ? s.leadTitle : s.title, { color: c.fg }]} numberOfLines={lead ? 4 : 3}>{item.title}</Text>
        {lead && item.spot ? <Text style={[s.spot, { color: c.muted }]} numberOfLines={3}>{item.spot}</Text> : null}
        <Text style={[s.date, { color: c.muted }]}>{formatDay(item.date)}</Text>
      </View>
    </Pressable>
  );
}

const s = StyleSheet.create({
  lead: { paddingBottom: 16, marginBottom: 8, borderBottomWidth: StyleSheet.hairlineWidth },
  leadImg: { width: '100%', aspectRatio: 1200 / 630, borderRadius: 6, marginBottom: 12 },
  leadTitle: { fontFamily: fonts.displayHeavy, fontSize: 24, lineHeight: 29 },
  row: { flexDirection: 'row', gap: 12, paddingVertical: 14, borderBottomWidth: StyleSheet.hairlineWidth },
  thumb: { width: 104, height: 72, borderRadius: 4 },
  text: { flex: 1 },
  cat: { fontFamily: fonts.bodyBold, fontSize: 11, letterSpacing: 0.6, marginBottom: 4 },
  title: { fontFamily: fonts.display, fontSize: 16, lineHeight: 21 },
  spot: { fontFamily: fonts.body, fontSize: 15, lineHeight: 21, marginTop: 6 },
  date: { fontFamily: fonts.body, fontSize: 12, marginTop: 6 },
});
