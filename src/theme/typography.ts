import { Platform, TextStyle } from 'react-native';
import { Colors } from './colors';

const fontBase = Platform.select({
  ios: 'System',
  android: 'sans-serif',
  default: 'sans-serif',
});

export const Typography: Record<string, TextStyle> = {
  heroTitle: {
    fontFamily: fontBase,
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: -0.9,
    lineHeight: 37,
    color: Colors.white,
  },
  h1: {
    fontFamily: fontBase,
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: -0.6,
    color: Colors.primary,
  },
  h2: {
    fontFamily: fontBase,
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: -0.4,
    color: Colors.primary,
  },
  eyebrow: {
    fontFamily: fontBase,
    fontSize: 10.5,
    fontWeight: '800',
    letterSpacing: 0.9,
    textTransform: 'uppercase',
    color: Colors.textSecondary,
  },
  body: {
    fontFamily: fontBase,
    fontSize: 13.5,
    fontWeight: '500',
    lineHeight: 19,
    color: Colors.text,
  },
  caption: {
    fontFamily: fontBase,
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  price: {
    fontFamily: fontBase,
    fontSize: 13.5,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
    color: Colors.primary,
  },
};
