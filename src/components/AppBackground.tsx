import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import Svg, {
  Defs,
  LinearGradient,
  RadialGradient,
  Rect,
  Stop,
} from 'react-native-svg';
import { Colors } from '../theme/colors';

interface AppBackgroundProps {
  children: React.ReactNode;
  style?: ViewStyle;
}

/**
 * Multi-layer pastel sky-blue radial mesh gradient matching the web prototype's
 * `.home-scroll` / `.travel-scroll` / `.wizard-body` canvas.
 */
export const AppBackground: React.FC<AppBackgroundProps> = ({ children, style }) => {
  return (
    <View style={[styles.root, style]}>
      <Svg
        style={StyleSheet.absoluteFill}
        width="100%"
        height="100%"
        preserveAspectRatio="none"
      >
        <Defs>
          <LinearGradient id="travaiyBaseGrad" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={Colors.skyTop} />
            <Stop offset="0.5" stopColor={Colors.skyMid} />
            <Stop offset="1" stopColor={Colors.skyBottom} />
          </LinearGradient>
          <RadialGradient id="glowTopLeft" cx="10%" cy="28%" r="55%">
            <Stop offset="0" stopColor="#86C5FF" stopOpacity="0.45" />
            <Stop offset="1" stopColor="#86C5FF" stopOpacity="0" />
          </RadialGradient>
          <RadialGradient id="glowMidLeft" cx="15%" cy="72%" r="55%">
            <Stop offset="0" stopColor="#86C5FF" stopOpacity="0.4" />
            <Stop offset="1" stopColor="#86C5FF" stopOpacity="0" />
          </RadialGradient>
          <RadialGradient id="glowBottomRight" cx="88%" cy="88%" r="50%">
            <Stop offset="0" stopColor="#C8E6FF" stopOpacity="0.5" />
            <Stop offset="1" stopColor="#C8E6FF" stopOpacity="0" />
          </RadialGradient>
        </Defs>
        <Rect width="100%" height="100%" fill="url(#travaiyBaseGrad)" />
        <Rect width="100%" height="100%" fill="url(#glowTopLeft)" />
        <Rect width="100%" height="100%" fill="url(#glowMidLeft)" />
        <Rect width="100%" height="100%" fill="url(#glowBottomRight)" />
      </Svg>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.background,
  },
});
