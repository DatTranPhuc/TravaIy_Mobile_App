import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import { Colors } from '../theme/colors';

interface AppBackgroundProps {
  children: React.ReactNode;
  style?: ViewStyle;
}

/**
 * Shared soft sky-blue vertical gradient backdrop matching the TravAIy web prototype.
 */
export const AppBackground: React.FC<AppBackgroundProps> = ({ children, style }) => {
  return (
    <View style={[styles.root, style]}>
      <Svg style={StyleSheet.absoluteFill} width="100%" height="100%" preserveAspectRatio="none">
        <Defs>
          <LinearGradient id="travaiyBgGrad" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={Colors.skyTop} />
            <Stop offset="0.45" stopColor={Colors.skyMid} />
            <Stop offset="1" stopColor={Colors.skyBottom} />
          </LinearGradient>
        </Defs>
        <Rect width="100%" height="100%" fill="url(#travaiyBgGrad)" />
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
