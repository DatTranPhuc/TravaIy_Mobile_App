import React from 'react';
import {
  Image,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, {
  Circle,
  Defs,
  Ellipse,
  LinearGradient,
  Path,
  RadialGradient,
  Rect,
  Stop,
} from 'react-native-svg';
import { ArrowRight } from 'lucide-react-native';
import { LocalImages } from '../../assets/images';
import { Colors } from '../../theme/colors';

interface WelcomeScreenProps {
  navigation: any;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ navigation }) => {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* Light Sky-Blue Ambient Gradient Backdrop matching /welcome */}
      <Svg
        style={StyleSheet.absoluteFill}
        width="100%"
        height="100%"
        preserveAspectRatio="none"
      >
        <Defs>
          <LinearGradient id="welcomeLightBg" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor="#FFFFFF" />
            <Stop offset="0.52" stopColor="#F4F8FD" />
            <Stop offset="1" stopColor="#E8F1FC" />
          </LinearGradient>
          <RadialGradient id="welcomeGlowTop" cx="50%" cy="18%" r="48%">
            <Stop offset="0" stopColor="#FFA62B" stopOpacity="0.16" />
            <Stop offset="0.55" stopColor="#86C5FF" stopOpacity="0.15" />
            <Stop offset="1" stopColor="#86C5FF" stopOpacity="0" />
          </RadialGradient>
          <RadialGradient id="welcomeGlowCenter" cx="50%" cy="42%" r="44%">
            <Stop offset="0" stopColor="#86C5FF" stopOpacity="0.28" />
            <Stop offset="0.6" stopColor="#FFA62B" stopOpacity="0.12" />
            <Stop offset="1" stopColor="#86C5FF" stopOpacity="0" />
          </RadialGradient>
        </Defs>
        <Rect width="100%" height="100%" fill="url(#welcomeLightBg)" />
        <Rect width="100%" height="100%" fill="url(#welcomeGlowTop)" />
        <Rect width="100%" height="100%" fill="url(#welcomeGlowCenter)" />

        {/* Subtle dashed orbit paths & pastel stars */}
        <Path
          d="M 24 275 Q 195 210 366 285"
          stroke="#93B2F8"
          strokeWidth="1.2"
          strokeDasharray="4 6"
          opacity="0.35"
          fill="none"
        />
        <Path
          d="M 48 415 Q 200 455 348 395"
          stroke="#FFA62B"
          strokeWidth="1.2"
          strokeDasharray="4 6"
          opacity="0.28"
          fill="none"
        />
        <Circle cx="18%" cy="28%" r="2.2" fill="#FFA62B" opacity="0.45" />
        <Circle cx="84%" cy="32%" r="2.4" fill="#86C5FF" opacity="0.7" />
        <Circle cx="16%" cy="54%" r="2" fill="#FFA62B" opacity="0.4" />
        <Circle cx="82%" cy="53%" r="2.2" fill="#93B2F8" opacity="0.6" />
      </Svg>

      <View
        style={[
          styles.inner,
          {
            paddingTop: Math.max(insets.top, 12) + 10,
            paddingBottom: Math.max(insets.bottom, 16) + 12,
          },
        ]}
      >
        {/* Top Centered Logo Pill + Speech Bubble */}
        <View style={styles.topSection}>
          <View style={styles.logoPill}>
            <Image
              source={LocalImages.logoFull}
              style={styles.logoFull}
              resizeMode="contain"
            />
          </View>

          <View style={styles.bubbleWrap}>
            <View style={styles.greetingPill}>
              <View style={styles.greetingDot} />
              <Text style={styles.greetingText}>Chào bạn! Hôm nay mình đi đâu ta?</Text>
            </View>
            <View style={styles.bubblePointer} />
          </View>
        </View>

        {/* Center Mascot with Soft Floor Shadow */}
        <View style={styles.mascotStage}>
          <Image
            source={LocalImages.mascotHero}
            style={styles.mascotHero}
            resizeMode="contain"
          />
          <Svg width={150} height={22} style={styles.floorShadow}>
            <Ellipse cx="75" cy="11" rx="58" ry="7" fill="#0F2C59" opacity="0.1" />
          </Svg>
        </View>

        {/* Bottom Copy & Actions */}
        <View style={styles.bottomSection}>
          <View style={styles.eyebrowPill}>
            <Text style={styles.eyebrowText}>ĐỒNG HÀNH DU LỊCH THÔNG MINH</Text>
          </View>

          <Text style={styles.titleLine1}>Lên lịch cho</Text>
          <Text style={styles.titleLine2}>
            <Text style={styles.titleNavy}>chuyến đi </Text>
            <Text style={styles.titleMid}>của </Text>
            <Text style={styles.titleGold}>bạn</Text>
          </Text>

          <Text style={styles.subtitle}>
            Chọn điểm đến, sắp xếp lịch trình tối ưu và rủ bạn bè cùng vi vu.
          </Text>

          <TouchableOpacity
            style={styles.primaryBtn}
            onPress={() => navigation.navigate('Onboarding')}
            activeOpacity={0.88}
          >
            <Text style={styles.primaryBtnText}>Bắt đầu lên lịch trình</Text>
            <ArrowRight size={18} color={Colors.secondary} strokeWidth={2.4} />
          </TouchableOpacity>

          <View style={styles.authRow}>
            <Text style={styles.authPrompt}>Đã có tài khoản?</Text>
            <TouchableOpacity
              onPress={() => navigation.navigate('Login')}
              activeOpacity={0.75}
            >
              <Text style={styles.authLoginLink}>
                Đăng nhập <Text style={styles.authChevron}>›</Text>
              </Text>
            </TouchableOpacity>
            <Text style={styles.authDot}>•</Text>
            <TouchableOpacity
              onPress={() => navigation.navigate('Register')}
              activeOpacity={0.75}
            >
              <Text style={styles.authSignupLink}>Đăng ký</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  inner: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  topSection: {
    alignItems: 'center',
    gap: 10,
  },
  logoPill: {
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.85)',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  logoFull: {
    height: 26,
    width: 96,
  },
  bubbleWrap: {
    alignItems: 'center',
  },
  greetingPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.96)',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: Colors.amberBorder,
    shadowColor: Colors.secondary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.14,
    shadowRadius: 10,
    elevation: 3,
  },
  greetingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.secondary,
  },
  greetingText: {
    color: Colors.primary,
    fontSize: 12.5,
    fontWeight: '800',
  },
  bubblePointer: {
    width: 10,
    height: 10,
    backgroundColor: Colors.white,
    borderRightWidth: 1,
    borderBottomWidth: 1,
    borderColor: Colors.amberBorder,
    transform: [{ rotate: '45deg' }],
    marginTop: -6,
  },
  mascotStage: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
  },
  mascotHero: {
    width: 212,
    height: 212,
  },
  floorShadow: {
    marginTop: -8,
  },
  bottomSection: {
    width: '100%',
    alignItems: 'center',
  },
  eyebrowPill: {
    backgroundColor: 'rgba(134, 197, 255, 0.25)',
    borderWidth: 1,
    borderColor: 'rgba(134, 197, 255, 0.45)',
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: 999,
    marginBottom: 12,
  },
  eyebrowText: {
    fontSize: 10,
    fontWeight: '800',
    color: Colors.primary,
    letterSpacing: 1,
  },
  titleLine1: {
    fontSize: 31,
    fontWeight: '900',
    color: Colors.primary,
    letterSpacing: -0.7,
    lineHeight: 37,
    textAlign: 'center',
  },
  titleLine2: {
    fontSize: 31,
    fontWeight: '900',
    letterSpacing: -0.7,
    lineHeight: 38,
    textAlign: 'center',
    marginBottom: 8,
  },
  titleNavy: {
    color: Colors.primary,
  },
  titleMid: {
    color: '#4B6B94',
  },
  titleGold: {
    color: Colors.secondary,
  },
  subtitle: {
    fontSize: 13.5,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 20,
    maxWidth: 290,
    marginBottom: 20,
  },
  primaryBtn: {
    width: '100%',
    height: 52,
    backgroundColor: Colors.primary,
    borderRadius: 999,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 14,
    elevation: 5,
    marginBottom: 16,
  },
  primaryBtnText: {
    color: Colors.white,
    fontSize: 15.5,
    fontWeight: '800',
  },
  authRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },
  authPrompt: {
    fontSize: 12.5,
    color: '#475569',
  },
  authLoginLink: {
    fontSize: 12.5,
    fontWeight: '800',
    color: Colors.primary,
  },
  authChevron: {
    color: Colors.secondary,
    fontWeight: '900',
  },
  authDot: {
    fontSize: 12,
    color: '#CBD5E1',
  },
  authSignupLink: {
    fontSize: 12.5,
    fontWeight: '700',
    color: Colors.primary,
  },
});
