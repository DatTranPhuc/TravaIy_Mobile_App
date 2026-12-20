import React, { useState } from 'react';
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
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
import { ArrowRight, Check, Eye, EyeOff, Mail, X } from 'lucide-react-native';
import { LocalImages } from '../../assets/images';
import { useTravel } from '../../features/travel/TravelContext';
import { authService } from '../../services';
import { Colors } from '../../theme/colors';

interface WelcomeScreenProps {
  navigation: any;
}

const LUMI_GREETINGS = [
  'Chào bạn! Hôm nay mình đi đâu ta?',
  'Mình đã sẵn sàng lên lịch cho bạn!',
  'Khám phá các điểm check-in cực xịn!',
  'Cùng tạo một chuyến đi đáng nhớ nhé!',
];

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { setUserName, setAutoGuidePending } = useTravel();
  const [greetingIndex, setGreetingIndex] = useState(0);
  const [activeSheet, setActiveSheet] = useState<'none' | 'login' | 'signup'>('none');
  const [showPassword, setShowPassword] = useState(false);
  const [showSignupPassword, setShowSignupPassword] = useState(false);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(true);

  const cycleGreeting = () => {
    setGreetingIndex((prev) => (prev + 1) % LUMI_GREETINGS.length);
  };

  const handleLoginSubmit = async () => {
    if (!loginEmail.trim()) {
      Alert.alert('Thiếu thông tin', 'Vui lòng nhập email hoặc số điện thoại.');
      return;
    }
    const nameGuess = loginEmail.split('@')[0] || 'Hoàng Nam';
    await authService.login(loginEmail.trim(), loginPassword || '123456');
    setUserName(nameGuess);
    setActiveSheet('none');
    navigation.replace('MainTabs');
  };

  const handleSignupSubmit = async () => {
    if (!agreeTerms) {
      Alert.alert('Điều khoản sử dụng', 'Vui lòng đồng ý với điều khoản sử dụng.');
      return;
    }
    if (!signupName.trim() || !signupEmail.trim() || signupPassword.length < 6) {
      Alert.alert('Thông tin chưa đầy đủ', 'Vui lòng nhập tên, email và mật khẩu ít nhất 6 ký tự.');
      return;
    }
    await authService.register(signupName.trim(), signupEmail.trim(), signupPassword);
    setUserName(signupName.trim());
    setAutoGuidePending(true);
    setActiveSheet('none');
    navigation.replace('MainTabs');
  };

  const handleSocialLogin = async (provider: string) => {
    const name = provider === 'Google' ? 'Minh Anh' : 'Quốc Bảo';
    await authService.login(`${name.toLowerCase().replace(/\s+/g, '')}@travaiy.app`, 'social');
    setUserName(name);
    setActiveSheet('none');
    navigation.replace('MainTabs');
  };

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
          <RadialGradient id="welcomeGlowTop" cx="50%" cy="16%" r="48%">
            <Stop offset="0" stopColor="#FFA62B" stopOpacity="0.18" />
            <Stop offset="0.55" stopColor="#86C5FF" stopOpacity="0.15" />
            <Stop offset="1" stopColor="#86C5FF" stopOpacity="0" />
          </RadialGradient>
          <RadialGradient id="welcomeGlowCenter" cx="50%" cy="40%" r="44%">
            <Stop offset="0" stopColor="#86C5FF" stopOpacity="0.25" />
            <Stop offset="0.6" stopColor="#FFA62B" stopOpacity="0.12" />
            <Stop offset="1" stopColor="#86C5FF" stopOpacity="0" />
          </RadialGradient>
        </Defs>
        <Rect width="100%" height="100%" fill="url(#welcomeLightBg)" />
        <Rect width="100%" height="100%" fill="url(#welcomeGlowTop)" />
        <Rect width="100%" height="100%" fill="url(#welcomeGlowCenter)" />

        <Path
          d="M -10 220 Q 95 140 200 230 T 410 260"
          stroke="#93B2F8"
          strokeWidth="1.4"
          strokeDasharray="4 6"
          opacity="0.35"
          fill="none"
        />
        <Path
          d="M 20 420 Q 180 340 370 410"
          stroke="#FFA62B"
          strokeWidth="1.2"
          strokeDasharray="3 5"
          opacity="0.3"
          fill="none"
        />
        <Circle cx="18%" cy="22%" r="2.2" fill="#FFA62B" opacity="0.45" />
        <Circle cx="84%" cy="26%" r="2.4" fill="#86C5FF" opacity="0.65" />
        <Circle cx="14%" cy="48%" r="2" fill="#FFA62B" opacity="0.35" />
        <Circle cx="85%" cy="45%" r="2.2" fill="#93B2F8" opacity="0.5" />
      </Svg>

      <View
        style={[
          styles.inner,
          {
            paddingTop: Math.max(insets.top, 12) + 12,
            paddingBottom: Math.max(insets.bottom, 16) + 14,
          },
        ]}
      >
        {/* Top Brand Pill */}
        <View style={styles.logoPill}>
          <Image
            source={LocalImages.logoFull}
            style={styles.logoFull}
            resizeMode="contain"
          />
        </View>

        {/* Center Hero Stage */}
        <View style={styles.centerStage}>
          <TouchableOpacity
            style={styles.bubbleWrap}
            onPress={cycleGreeting}
            activeOpacity={0.88}
          >
            <View style={styles.greetingPill}>
              <View style={styles.greetingDot} />
              <Text style={styles.greetingText}>{LUMI_GREETINGS[greetingIndex]}</Text>
            </View>
            <View style={styles.bubblePointer} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.mascotStage}
            onPress={cycleGreeting}
            activeOpacity={0.9}
          >
            <Image
              source={LocalImages.mascotHero}
              style={styles.mascotHero}
              resizeMode="contain"
            />
            <Svg width={150} height={20} style={styles.floorShadow}>
              <Ellipse cx="75" cy="10" rx="58" ry="6.5" fill="#0F2C59" opacity="0.12" />
            </Svg>
          </TouchableOpacity>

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
        </View>

        {/* Footer Actions */}
        <View style={styles.bottomSection}>
          <TouchableOpacity
            style={styles.primaryBtn}
            onPress={() => navigation.navigate('ProfileName')}
            activeOpacity={0.88}
          >
            <Text style={styles.primaryBtnText}>Bắt đầu lên lịch trình</Text>
            <ArrowRight size={17} color="#FFA62B" strokeWidth={2.5} />
          </TouchableOpacity>

          <View style={styles.authRow}>
            <Text style={styles.authPrompt}>Đã có tài khoản?</Text>
            <TouchableOpacity onPress={() => setActiveSheet('login')} activeOpacity={0.75}>
              <Text style={styles.authLoginLink}>
                Đăng nhập <Text style={styles.authChevron}>›</Text>
              </Text>
            </TouchableOpacity>
            <Text style={styles.authDot}>•</Text>
            <TouchableOpacity onPress={() => setActiveSheet('signup')} activeOpacity={0.75}>
              <Text style={styles.authSignupLink}>Đăng ký</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* LOGIN & SIGNUP BOTTOM SHEET MODAL */}
      <Modal
        visible={activeSheet !== 'none'}
        transparent
        animationType="slide"
        statusBarTranslucent
        onRequestClose={() => setActiveSheet('none')}
      >
        <KeyboardAvoidingView
          style={styles.modalBackdrop}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <Pressable style={StyleSheet.absoluteFill} onPress={() => setActiveSheet('none')} />
          <View
            style={[
              styles.modalSheet,
              { paddingBottom: Math.max(insets.bottom, 16) + 16 },
            ]}
          >
            <View style={styles.modalTopRow}>
              <View style={styles.modalHandle} />
              <TouchableOpacity
                style={styles.modalCloseBtn}
                onPress={() => setActiveSheet('none')}
                accessibilityLabel="Đóng"
              >
                <X size={18} color="#64748B" />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
              {activeSheet === 'login' ? (
                <>
                  <View style={styles.modalTitleRow}>
                    <View style={styles.modalTitleTextWrap}>
                      <Text style={styles.modalTitle}>Chào mừng trở lại!</Text>
                      <Text style={styles.modalSubtitle}>
                        Đăng nhập để tiếp tục hành trình cùng TravAly
                      </Text>
                    </View>
                    <Image
                      source={LocalImages.mascotWaving}
                      style={styles.modalMascot}
                      resizeMode="contain"
                    />
                  </View>

                  <Text style={styles.inputLabel}>Email hoặc Số điện thoại</Text>
                  <View style={styles.inputBox}>
                    <TextInput
                      style={styles.textInput}
                      value={loginEmail}
                      onChangeText={setLoginEmail}
                      placeholder="example@travaiy.com"
                      placeholderTextColor="#94A3B8"
                      autoCapitalize="none"
                      keyboardType="email-address"
                    />
                    <Mail size={18} color="#94A3B8" />
                  </View>

                  <View style={styles.passwordLabelRow}>
                    <Text style={styles.inputLabel}>Mật khẩu</Text>
                    <TouchableOpacity
                      onPress={() => {
                        setActiveSheet('none');
                        navigation.navigate('ForgotPassword');
                      }}
                    >
                      <Text style={styles.forgotLink}>Quên mật khẩu?</Text>
                    </TouchableOpacity>
                  </View>
                  <View style={styles.inputBox}>
                    <TextInput
                      style={styles.textInput}
                      value={loginPassword}
                      onChangeText={setLoginPassword}
                      placeholder="Nhập mật khẩu của bạn"
                      placeholderTextColor="#94A3B8"
                      secureTextEntry={!showPassword}
                    />
                    <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                      {showPassword ? (
                        <EyeOff size={18} color="#64748B" />
                      ) : (
                        <Eye size={18} color="#94A3B8" />
                      )}
                    </TouchableOpacity>
                  </View>

                  <TouchableOpacity
                    style={styles.submitBtn}
                    onPress={handleLoginSubmit}
                    activeOpacity={0.88}
                  >
                    <Text style={styles.submitBtnText}>Đăng nhập</Text>
                    <ArrowRight size={17} color={Colors.white} />
                  </TouchableOpacity>

                  <View style={styles.dividerRow}>
                    <View style={styles.dividerLine} />
                    <Text style={styles.dividerText}>Hoặc tiếp tục với</Text>
                    <View style={styles.dividerLine} />
                  </View>

                  <View style={styles.socialRow}>
                    <TouchableOpacity
                      style={styles.socialBtn}
                      onPress={() => handleSocialLogin('Google')}
                    >
                      <Text style={styles.socialGoogle}>G</Text>
                      <Text style={styles.socialLabel}>Google</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.socialBtn}
                      onPress={() => handleSocialLogin('Apple')}
                    >
                      <Text style={styles.socialApple}></Text>
                      <Text style={styles.socialLabel}>Apple</Text>
                    </TouchableOpacity>
                  </View>

                  <View style={styles.switchModeRow}>
                    <Text style={styles.switchModePrompt}>Chưa có tài khoản? </Text>
                    <TouchableOpacity onPress={() => setActiveSheet('signup')}>
                      <Text style={styles.switchModeLink}>Đăng ký ngay</Text>
                    </TouchableOpacity>
                  </View>
                </>
              ) : (
                <>
                  <View style={styles.modalTitleRow}>
                    <View style={styles.modalTitleTextWrap}>
                      <Text style={styles.modalTitle}>Tạo tài khoản mới</Text>
                      <Text style={styles.modalSubtitle}>
                        Cùng Lumi kiến tạo những chuyến du lịch đáng nhớ
                      </Text>
                    </View>
                    <Image
                      source={LocalImages.mascotLaptopHappy}
                      style={styles.modalMascot}
                      resizeMode="contain"
                    />
                  </View>

                  <Text style={styles.inputLabel}>Họ và tên</Text>
                  <View style={styles.inputBox}>
                    <TextInput
                      style={styles.textInput}
                      value={signupName}
                      onChangeText={setSignupName}
                      placeholder="Nguyễn Văn A"
                      placeholderTextColor="#94A3B8"
                    />
                  </View>

                  <Text style={styles.inputLabel}>Email hoặc Số điện thoại</Text>
                  <View style={styles.inputBox}>
                    <TextInput
                      style={styles.textInput}
                      value={signupEmail}
                      onChangeText={setSignupEmail}
                      placeholder="traveller@travaiy.com"
                      placeholderTextColor="#94A3B8"
                      autoCapitalize="none"
                      keyboardType="email-address"
                    />
                  </View>

                  <Text style={styles.inputLabel}>Mật khẩu</Text>
                  <View style={styles.inputBox}>
                    <TextInput
                      style={styles.textInput}
                      value={signupPassword}
                      onChangeText={setSignupPassword}
                      placeholder="Tối thiểu 6 ký tự"
                      placeholderTextColor="#94A3B8"
                      secureTextEntry={!showSignupPassword}
                    />
                    <TouchableOpacity onPress={() => setShowSignupPassword(!showSignupPassword)}>
                      {showSignupPassword ? (
                        <EyeOff size={18} color="#64748B" />
                      ) : (
                        <Eye size={18} color="#94A3B8" />
                      )}
                    </TouchableOpacity>
                  </View>

                  <TouchableOpacity
                    style={styles.termsRow}
                    onPress={() => setAgreeTerms(!agreeTerms)}
                    activeOpacity={0.8}
                  >
                    <View style={[styles.checkbox, agreeTerms && styles.checkboxChecked]}>
                      {agreeTerms && <Check size={12} color={Colors.white} strokeWidth={3} />}
                    </View>
                    <Text style={styles.termsText}>
                      Tôi đồng ý với{' '}
                      <Text style={styles.termsLink}>Điều khoản du lịch an toàn</Text> và chính sách
                      bảo mật dữ liệu của TravAIy.
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.submitBtn}
                    onPress={handleSignupSubmit}
                    activeOpacity={0.88}
                  >
                    <Text style={styles.submitBtnText}>Đăng ký tài khoản</Text>
                    <Check size={17} color={Colors.white} />
                  </TouchableOpacity>

                  <View style={styles.switchModeRow}>
                    <Text style={styles.switchModePrompt}>Đã có tài khoản? </Text>
                    <TouchableOpacity onPress={() => setActiveSheet('login')}>
                      <Text style={styles.switchModeLink}>Đăng nhập</Text>
                    </TouchableOpacity>
                  </View>
                </>
              )}
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </Modal>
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
  logoPill: {
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    paddingHorizontal: 18,
    paddingVertical: 7,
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
  centerStage: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  bubbleWrap: {
    alignItems: 'center',
    marginBottom: 8,
  },
  greetingPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.96)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: Colors.amberBorder,
    shadowColor: '#FFA62B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.14,
    shadowRadius: 10,
    elevation: 3,
  },
  greetingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FFA62B',
  },
  greetingText: {
    color: '#0F2C59',
    fontSize: 12.5,
    fontWeight: '700',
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
    marginBottom: 14,
  },
  mascotHero: {
    width: 210,
    height: 210,
  },
  floorShadow: {
    marginTop: -8,
  },
  eyebrowPill: {
    backgroundColor: 'rgba(134, 197, 255, 0.25)',
    borderWidth: 1,
    borderColor: 'rgba(134, 197, 255, 0.45)',
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: 999,
    marginBottom: 10,
  },
  eyebrowText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#0F2C59',
    letterSpacing: 1.4,
  },
  titleLine1: {
    fontSize: 28,
    fontWeight: '900',
    color: '#0F2C59',
    letterSpacing: -0.6,
    lineHeight: 34,
    textAlign: 'center',
  },
  titleLine2: {
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: -0.6,
    lineHeight: 35,
    textAlign: 'center',
    marginBottom: 8,
  },
  titleNavy: {
    color: '#0F2C59',
  },
  titleMid: {
    color: '#1C4E8A',
  },
  titleGold: {
    color: '#FFA62B',
  },
  subtitle: {
    fontSize: 13,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 20,
    maxWidth: 285,
  },
  bottomSection: {
    width: '100%',
    maxWidth: 340,
    alignItems: 'center',
  },
  primaryBtn: {
    width: '100%',
    height: 52,
    backgroundColor: '#0F2C59',
    borderRadius: 999,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    shadowColor: '#0F2C59',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 14,
    elevation: 5,
    marginBottom: 14,
  },
  primaryBtnText: {
    color: Colors.white,
    fontSize: 15.5,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  authRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  authPrompt: {
    fontSize: 13,
    color: '#475569',
    fontWeight: '500',
  },
  authLoginLink: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0F2C59',
  },
  authChevron: {
    color: '#FFA62B',
    fontWeight: '900',
  },
  authDot: {
    fontSize: 12,
    color: '#CBD5E1',
    marginHorizontal: 2,
  },
  authSignupLink: {
    fontSize: 13,
    fontWeight: '600',
    color: '#0F2C59',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(10, 22, 128, 0.3)',
    justifyContent: 'flex-end',
  },
  modalSheet: {
    backgroundColor: Colors.white,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 24,
    paddingTop: 14,
    maxHeight: '90%',
  },
  modalTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  modalHandle: {
    width: 48,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#E2E8F0',
    marginLeft: 'auto',
    marginRight: 'auto',
  },
  modalCloseBtn: {
    position: 'absolute',
    right: 0,
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F8FAFC',
  },
  modalTitleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  modalTitleTextWrap: {
    flex: 1,
    paddingRight: 10,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0F2C59',
  },
  modalSubtitle: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 4,
  },
  modalMascot: {
    width: 38,
    height: 38,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 6,
  },
  passwordLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 2,
  },
  forgotLink: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0F2C59',
    marginBottom: 6,
  },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 48,
    borderRadius: 16,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 14,
    marginBottom: 14,
  },
  textInput: {
    flex: 1,
    fontSize: 14,
    color: '#1E293B',
  },
  submitBtn: {
    height: 48,
    borderRadius: 999,
    backgroundColor: '#0F2C59',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 6,
  },
  submitBtnText: {
    color: Colors.white,
    fontSize: 15,
    fontWeight: '700',
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 16,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E2E8F0',
  },
  dividerText: {
    fontSize: 12,
    color: '#94A3B8',
    paddingHorizontal: 10,
  },
  socialRow: {
    flexDirection: 'row',
    gap: 10,
  },
  socialBtn: {
    flex: 1,
    height: 44,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  socialGoogle: {
    fontSize: 16,
    fontWeight: '900',
    color: '#4285F4',
  },
  socialApple: {
    fontSize: 16,
    color: '#0F172A',
  },
  socialLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#334155',
  },
  switchModeRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 18,
    paddingBottom: 6,
  },
  switchModePrompt: {
    fontSize: 13,
    color: '#475569',
  },
  switchModeLink: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0F2C59',
  },
  termsRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    marginBottom: 14,
  },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 5,
    borderWidth: 1.5,
    borderColor: '#CBD5E1',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  checkboxChecked: {
    backgroundColor: '#0F2C59',
    borderColor: '#0F2C59',
  },
  termsText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 17,
    color: '#475569',
  },
  termsLink: {
    color: '#0F2C59',
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
});
