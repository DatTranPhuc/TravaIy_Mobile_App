import React, { useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, ArrowRight } from 'lucide-react-native';
import { LocalImages } from '../../assets/images';
import { AppBackground } from '../../components/AppBackground';
import { useTravel } from '../../features/travel/TravelContext';
import { Colors } from '../../theme/colors';

export const ProfileNameScreen: React.FC<{ navigation: any; route?: any }> = ({
  navigation,
  route,
}) => {
  const insets = useSafeAreaInsets();
  const { userName, setUserName } = useTravel();
  const fromProfile = !!route?.params?.fromProfile;
  const [value, setValue] = useState(userName === 'Hoàng Nam' ? '' : userName);
  const [error, setError] = useState('');

  const handleSubmit = () => {
    const text = value.trim();
    if (!text) {
      setError('Bạn nhập tên muốn được gọi nhé.');
      return;
    }
    setError('');
    setUserName(text);
    if (fromProfile) {
      navigation.goBack();
    } else {
      navigation.navigate('Onboarding');
    }
  };

  return (
    <AppBackground>
      <StatusBar barStyle="dark-content" />
      <View style={[styles.header, { paddingTop: Math.max(insets.top, 10) + 6 }]}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
          accessibilityLabel="Quay lại"
        >
          <ArrowLeft size={20} color="#FFA62B" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Làm quen một chút nhé</Text>
        <View style={styles.headerSpacer} />
      </View>

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.body}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Image
            source={LocalImages.mascotWaving}
            style={styles.mascot}
            resizeMode="contain"
          />

          <Text style={styles.greetingEyebrow}>XIN CHÀO, MÌNH LÀ LUMI</Text>
          <Text style={styles.title}>Mình gọi bạn là gì?</Text>
          <Text style={styles.subtitle}>
            Cùng tạo một hành trình mang dấu ấn của bạn.
          </Text>

          <View style={styles.form}>
            <Text style={styles.inputLabel}>Tên của bạn</Text>
            <TextInput
              style={styles.input}
              value={value}
              onChangeText={(t) => {
                setValue(t);
                if (error) setError('');
              }}
              placeholder="Ví dụ: Minh Anh"
              placeholderTextColor="#94A3B8"
              maxLength={40}
              returnKeyType="done"
              onSubmitEditing={handleSubmit}
            />
            {!!error && <Text style={styles.errorText}>{error}</Text>}

            <TouchableOpacity
              style={styles.submitBtn}
              onPress={handleSubmit}
              activeOpacity={0.88}
            >
              <Text style={styles.submitText}>Rất vui được gặp bạn</Text>
              <ArrowRight size={17} color="#FFA62B" />
            </TouchableOpacity>
          </View>

          <Text style={styles.footnote}>
            Tên chỉ lưu trong bản demo trên thiết bị này.
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </AppBackground>
  );
};

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingBottom: 12,
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  headerTitle: {
    fontSize: 17.5,
    fontWeight: '800',
    color: '#0F2C59',
  },
  headerSpacer: {
    width: 38,
  },
  body: {
    paddingHorizontal: 22,
    paddingTop: 28,
    paddingBottom: 32,
    alignItems: 'center',
  },
  mascot: {
    width: 88,
    height: 88,
    marginBottom: 16,
  },
  greetingEyebrow: {
    color: '#79571D',
    fontSize: 10,
    letterSpacing: 1.5,
    fontWeight: '800',
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#0F2C59',
    marginTop: 10,
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 12.5,
    lineHeight: 19,
    color: '#4A5F7A',
    maxWidth: 250,
    textAlign: 'center',
  },
  form: {
    width: '100%',
    marginTop: 28,
    marginBottom: 20,
    gap: 12,
  },
  inputLabel: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#0F2C59',
  },
  input: {
    width: '100%',
    minHeight: 48,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 14,
    backgroundColor: Colors.white,
    fontSize: 14,
    color: '#0F2C59',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  errorText: {
    fontSize: 12,
    color: '#BA1A1A',
    fontWeight: '600',
  },
  submitBtn: {
    minHeight: 48,
    borderRadius: 999,
    backgroundColor: '#0F2C59',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 6,
    shadowColor: '#0F2C59',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.22,
    shadowRadius: 10,
    elevation: 4,
  },
  submitText: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: '700',
  },
  footnote: {
    fontSize: 10,
    color: '#4A5F7A',
    textAlign: 'center',
  },
});
