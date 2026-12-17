import React, { useState } from 'react';
import {
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowRight, Check, Minus, Plus, User, Users } from 'lucide-react-native';
import { LocalImages } from '../../assets/images';
import { AppBackground } from '../../components/AppBackground';
import { WizardHeader } from '../../components/WizardHeader';
import { useTravel } from '../../features/travel/TravelContext';
import { Colors } from '../../theme/colors';

const BUDGET_PRESETS = [
  { label: '1.500.000đ', value: 1500000, tier: 'Tiết kiệm' as const },
  { label: '2.500.000đ', value: 2500000, tier: 'Vừa túi tiền' as const },
  { label: '5.000.000đ', value: 5000000, tier: 'Thoải mái' as const },
];

interface WizardCompanionsScreenProps {
  navigation: any;
}

export const WizardCompanionsScreen: React.FC<WizardCompanionsScreenProps> = ({
  navigation,
}) => {
  const insets = useSafeAreaInsets();
  const { wizardData, setWizardData } = useTravel();
  const [type, setType] = useState<'solo' | 'group'>(wizardData.companionType || 'group');
  const [count, setCount] = useState<number>(wizardData.companionCount || 4);
  const [budget, setBudget] = useState<number>(wizardData.budgetAmount || 2500000);
  const [customBudget, setCustomBudget] = useState<string>(
    String(wizardData.budgetAmount || 2500000)
  );

  const handleSelectBudget = (val: number) => {
    setBudget(val);
    setCustomBudget(String(val));
  };

  const handleBudgetText = (raw: string) => {
    const digits = raw.replace(/\D/g, '');
    setCustomBudget(digits);
    const parsed = parseInt(digits, 10);
    if (parsed > 0) setBudget(parsed);
  };

  const handleNext = () => {
    const matched = BUDGET_PRESETS.find((p) => p.value === budget);
    setWizardData((prev) => ({
      ...prev,
      companionType: type,
      companionCount: type === 'solo' ? 1 : count,
      budgetAmount: budget,
      budgetTier: matched ? matched.tier : 'Tùy chỉnh',
    }));
    navigation.navigate('WizardStay');
  };

  return (
    <AppBackground>
      <StatusBar barStyle="dark-content" />
      <WizardHeader
        navigation={navigation}
        step={3}
        titleContext={wizardData.destination || 'Việt Nam'}
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.intro}>
          <Text style={styles.eyebrow}>NHÂN SỰ & NGÂN SÁCH</Text>
          <Text style={styles.title}>Đi cùng ai, chi bao nhiêu?</Text>
          <Text style={styles.subtitle}>
            Giúp Lumi đề xuất quán ăn, chỗ ở và hoạt động vừa vặn với cả đoàn.
          </Text>
        </View>

        {/* Card 1: Companions */}
        <View style={styles.card}>
          <Text style={styles.cardHeading}>Bạn đi cùng ai?</Text>
          <View style={styles.toggleRow}>
            <TouchableOpacity
              style={[styles.togglePill, type === 'solo' && styles.togglePillActive]}
              onPress={() => setType('solo')}
              activeOpacity={0.85}
            >
              <User size={16} color={type === 'solo' ? Colors.white : Colors.primary} />
              <Text
                style={[styles.toggleText, type === 'solo' && styles.toggleTextActive]}
              >
                Một mình
              </Text>
              {type === 'solo' && <Check size={14} color={Colors.secondary} strokeWidth={3} />}
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.togglePill, type === 'group' && styles.togglePillActive]}
              onPress={() => setType('group')}
              activeOpacity={0.85}
            >
              <Users size={16} color={type === 'group' ? Colors.white : Colors.primary} />
              <Text
                style={[styles.toggleText, type === 'group' && styles.toggleTextActive]}
              >
                Cùng nhóm
              </Text>
              {type === 'group' && (
                <Check size={14} color={Colors.secondary} strokeWidth={3} />
              )}
            </TouchableOpacity>
          </View>

          {type === 'group' && (
            <View style={styles.stepperRow}>
              <Text style={styles.stepperLabel}>Tổng số người</Text>
              <View style={styles.stepperControls}>
                <TouchableOpacity
                  style={styles.stepBtn}
                  onPress={() => setCount((c) => Math.max(2, c - 1))}
                >
                  <Minus size={16} color={Colors.primary} />
                </TouchableOpacity>
                <Text style={styles.stepValue}>{count}</Text>
                <TouchableOpacity
                  style={styles.stepBtn}
                  onPress={() => setCount((c) => Math.min(20, c + 1))}
                >
                  <Plus size={16} color={Colors.primary} />
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>

        {/* Card 2: Budget per person */}
        <View style={styles.card}>
          <Text style={styles.cardHeading}>Ngân sách mỗi người</Text>

          <View style={styles.presetRow}>
            {BUDGET_PRESETS.map((p) => {
              const active = budget === p.value;
              return (
                <TouchableOpacity
                  key={p.value}
                  style={[styles.presetPill, active && styles.presetPillActive]}
                  onPress={() => handleSelectBudget(p.value)}
                  activeOpacity={0.85}
                >
                  <Text
                    style={[styles.presetText, active && styles.presetTextActive]}
                  >
                    {p.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <View style={styles.inputRow}>
            <TextInput
              style={styles.budgetInput}
              value={customBudget}
              onChangeText={handleBudgetText}
              keyboardType="numeric"
              placeholder="2500000"
              placeholderTextColor={Colors.textSecondary}
            />
            <Text style={styles.currencyUnit}>đ / người</Text>
          </View>

          <View style={styles.lumiNoteRow}>
            <Image
              source={LocalImages.mascotSafari}
              style={styles.lumiImg}
              resizeMode="contain"
            />
            <Text style={styles.lumiNoteText}>
              Tổng ngân sách dự kiến cho {type === 'solo' ? 1 : count} người:{' '}
              <Text style={styles.lumiBold}>
                {(budget * (type === 'solo' ? 1 : count)).toLocaleString('vi-VN')}đ
              </Text>
              . Mức này rất thoải mái để chọn chỗ nghỉ đẹp và ăn uống đặc sản!
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 14) + 6 }]}>
        <TouchableOpacity
          style={styles.nextBtn}
          onPress={handleNext}
          activeOpacity={0.88}
        >
          <Text style={styles.nextBtnText}>Tiếp tục</Text>
          <ArrowRight size={18} color={Colors.white} />
        </TouchableOpacity>
        <Text style={styles.nextHint}>Tiếp theo: Chọn khách sạn</Text>
      </View>
    </AppBackground>
  );
};

const styles = StyleSheet.create({
  content: {
    padding: 18,
    gap: 14,
    paddingBottom: 130,
  },
  intro: {
    gap: 3,
  },
  eyebrow: {
    fontSize: 10.5,
    fontWeight: '800',
    color: Colors.secondary,
    letterSpacing: 0.9,
  },
  title: {
    fontSize: 23,
    fontWeight: '800',
    color: Colors.primary,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 12.5,
    color: Colors.textSecondary,
    lineHeight: 18,
  },
  card: {
    backgroundColor: Colors.card,
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 12,
  },
  cardHeading: {
    fontSize: 15,
    fontWeight: '800',
    color: Colors.primary,
  },
  toggleRow: {
    flexDirection: 'row',
    gap: 10,
  },
  togglePill: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    paddingVertical: 12,
    borderRadius: 999,
    backgroundColor: Colors.surfaceMuted,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  togglePillActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  toggleText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: Colors.primary,
  },
  toggleTextActive: {
    color: Colors.white,
  },
  stepperRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 6,
    borderTopWidth: 1,
    borderTopColor: Colors.borderSoft,
  },
  stepperLabel: {
    fontSize: 13.5,
    fontWeight: '700',
    color: Colors.text,
  },
  stepperControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  stepBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: Colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepValue: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.primary,
    minWidth: 24,
    textAlign: 'center',
  },
  presetRow: {
    flexDirection: 'row',
    gap: 8,
  },
  presetPill: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: 999,
    alignItems: 'center',
    backgroundColor: Colors.surfaceMuted,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  presetPillActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  presetText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.primary,
  },
  presetTextActive: {
    color: Colors.white,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surfaceMuted,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 14,
    height: 46,
  },
  budgetInput: {
    flex: 1,
    fontSize: 16,
    fontWeight: '800',
    color: Colors.primary,
  },
  currencyUnit: {
    fontSize: 12.5,
    fontWeight: '700',
    color: Colors.textSecondary,
  },
  lumiNoteRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: Colors.creamBg,
    borderRadius: 14,
    padding: 10,
    borderWidth: 1,
    borderColor: Colors.creamBorder,
  },
  lumiImg: {
    width: 38,
    height: 38,
  },
  lumiNoteText: {
    flex: 1,
    fontSize: 11.5,
    color: Colors.textSecondary,
    lineHeight: 16.5,
  },
  lumiBold: {
    fontWeight: '800',
    color: Colors.primary,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.96)',
    paddingHorizontal: 18,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.borderSoft,
    gap: 6,
  },
  nextBtn: {
    backgroundColor: Colors.primary,
    borderRadius: 999,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  nextBtnText: {
    color: Colors.white,
    fontSize: 15,
    fontWeight: '800',
  },
  nextHint: {
    textAlign: 'center',
    fontSize: 11.5,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
});
