// Renkler ve yazı tipleri sitenin DESIGN.md dosyasından.
import { useColorScheme } from 'react-native';

const palette = {
  light: { bg: '#FFFFFF', fg: '#141414', muted: '#5A5753', soft: '#F4F3F0', line: '#E6E4E0', accent: '#CF2E13', accentText: '#B32610' },
  dark: { bg: '#121212', fg: '#F2F1EE', muted: '#A9A6A0', soft: '#1D1C1B', line: '#2E2D2B', accent: '#E5452A', accentText: '#FF7A62' },
} as const;

export type Palette = { [K in keyof typeof palette.light]: string };
export const colors = (scheme: 'light' | 'dark'): Palette => palette[scheme];
export const useColors = (): Palette => colors(useColorScheme() === 'dark' ? 'dark' : 'light');

export const fonts = {
  display: 'SchibstedGrotesk_700Bold',
  displayHeavy: 'SchibstedGrotesk_800ExtraBold',
  body: 'Inter_400Regular',
  bodyMedium: 'Inter_500Medium',
  bodyBold: 'Inter_700Bold',
  serif: 'SourceSerif4_400Regular',
  serifBold: 'SourceSerif4_600SemiBold',
} as const;
