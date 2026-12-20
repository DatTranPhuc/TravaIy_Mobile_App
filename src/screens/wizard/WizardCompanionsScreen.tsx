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
import { ArrowRight, Check, Minus, Plus, Users, Wallet } from 'lucide-react-native';
import { LocalImages } from '../../assets/images';
import { AppBackground } from '../../components/AppBackground';
import { WizardHeader } from '../../components/WizardHeader';
import { money } from '../../features/travel/format';
import { useTravel } from '../../features/travel/TravelContext';
import { Colors } from '../../theme/colors';

const BUDGET_PRESETS = [
  { value: 1500000, tier: 'Tiết kiệm' as const },
  { value: 2500000, tier: 'Vừa túi tiền' as const },
  { value: 5000000, tier: 'Thoải mái' as const },
];

export const WizardCompanionsScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { wizardData, setWizardData } = useTravel();
  const [type, setType] = useState<'solo' | 'group'>(wizardData.companionType || 'group');
  const [count, setCount] = useState<number>(wizardData.companionCount || 4);
  const [budget, setBudget] = useState<number>(wizardData.budgetAmount || 2500000);

  const valid =
    Number.isSafeInteger(budget) &&
    budget > 0 &&
    budget <= 100000000000 &&
    (type === 'solo' || (Number.isInteger(count) && count >= 2 && count <= 20));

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
        totalSteps={6}
        titleContext={wizardData.destination || 'Việt Nam'}
      />

      <ScrollView
        contentContainerStyle={styles.body}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.intro}>
          <Text style={styles.eyebrow}>Một chút về chuyến đi</Text>
          <Text style={styles.title}>Đi cùng ai, chi bao nhiêu?</Text>
          <Text style={styles.subtitle}>
            Chọn người đi và ngân sách, rồi chọn chỗ ở phù hợp.
          </Text>
        </View>

        {/* Companion Selector */}
        <View style={styles.section}>
          <View style={styles.sectionHeading}>
            <Users size={18} color="#E59A28" />
            <Text style={styles.headingText}>Bạn đi cùng ai?</Text>
          </View>

          <View style={styles.partyRow}>
            {(['solo', 'group'] as const).map((partyType) => {
              const active = type === partyType;
              return (
                <TouchableOpacity
                  key={partyType}
                  style={[styles.partyBtn, active && styles.partyBtnActive]}
                  onPress={() => {
                    setType(partyType);
                    if (partyType === 'group' && count < 2) setCount(2);
                  }}
                  activeOpacity={0.85}
                >
                  <Text style={[styles.partyText, active && styles.partyTextActive]}>
                    {partyType === 'solo' ? 'Một mình' : 'Cùng nhóm'}
                  </Text>
                  {active && <Check size={15} color="#173C70" strokeWidth={2.5} />}
                </TouchableOpacity>
              );
            })}
          </View>

          {type === 'group' && (
            <View style={styles.counterRow}>
              <View>
                <Text style={styles.counterLabel}>Tổng số người</Text>
                <Text style={styles.counterSub}>Bao gồm cả bạn</Text>
              </View>
              <View style={styles.counterControls}>
                <TouchableOpacity
                  style={[styles.counterBtn, count <= 2 && styles.counterBtnDisabled]}
                  disabled={count <= 2}
                  onPress={() => setCount((c) => Math.max(2, c - 1))}
                  accessibilityLabel="Giảm số người"
                >
                  <Minus size={17} color="#0F2C59" />
                </TouchableOpacity>
                <Text style={styles.counterNum}>{count}</Text>
                <TouchableOpacity
                  style={[styles.counterBtn, count >= 20 && styles.counterBtnDisabled]}
                  disabled={count >= 20}
                  onPress={() => setCount((c) => Math.min(20, c + 1))}
                  accessibilityLabel="Tăng số người"
                >
                  <Plus size={17} color="#0F2C59" />
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>

        {/* Budget Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeading}>
            <Wallet size={18} color="#E59A28" />
            <Text style={styles.headingText}>Ngân sách mỗi người</Text>
          </View>
          <Text style={styles.helpText}>
            Dự tính cho toàn bộ chuyến đi, có thể đổi sau.
          </Text>

          <View style={styles.presetRow}>
            {BUDGET_PRESETS.map((preset) => {
              const active = budget === preset.value;
              return (
                <TouchableOpacity
                  key={preset.value}
                  style={[styles.presetBtn, active && styles.presetBtnActive]}
                  onPress={() => setBudget(preset.value)}
                >
                  <Text style={[styles.presetText, active && styles.presetTextActive]}>
                    {money(preset.value)}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <Text style={styles.moneyInputLabel}>Số tiền dự kiến</Text>
          <View style={styles.moneyInputBox}>
            <TextInput
              style={styles.moneyInput}
              keyboardType="numeric"
              value={budget ? budget.toLocaleString('vi-VN') : ''}
              onChangeText={(raw) => {
                const parsed = Number(raw.replace(/\D/g, ''));
                setBudget(Number.isFinite(parsed) ? parsed : 0);
              }}
            />
            <Text style={styles.moneyUnit}>đ/người</Text>
          </View>
        </View>

        {/* Lumi Safari Note */}
        <View style={styles.lumiNote}>
          <Image
            source={LocalImages.mascotSafari}
            style={styles.lumiImg}
            resizeMode="contain"
          />
          <Text style={styles.lumiNoteText}>
            Tiếp theo, mình sẽ gợi ý khách sạn theo ngân sách. Sở thích và gói chuyến đi bạn có thể tinh chỉnh sau.
          </Text>
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 14) + 6 }]}>
        <TouchableOpacity
          style={[styles.nextBtn, !valid && styles.nextBtnDisabled]}
          disabled={!valid}
          onPress={handleNext}
          activeOpacity={0.88}
        >
          <Text style={styles.nextBtnText}>Tiếp tục</Text>
          <ArrowRight size={18} color={Colors.white} />
        </TouchableOpacity>
        <Text style={styles.footerNote}>Tiếp theo: Chọn khách sạn</Text>
      </View>
    </AppBackground>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F4F8FD',
  },
  body: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 28,
    gap: 20,
  },
  intro: {},
  eyebrow: {
    fontSize: 11,
    color: '#677E9C',
    fontWeight: '600',
  },
  title: {
    fontSize: 25,
    fontWeight: '800',
    color: '#0F2C59',
    letterSpacing: -0.6,
    marginTop: 5,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 12.5,
    lineHeight: 19,
    color: '#607897',
  },
  section: {
    backgroundColor: Colors.white,
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E8EEFB',
  },
  sectionHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  headingText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F2C59',
  },
  partyRow: {
    flexDirection: 'row',
    gap: 10,
  },
  partyBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#DCE5F3',
    backgroundColor: '#F8FAFF',
  },
  partyBtnActive: {
    borderColor: '#244C80',
    backgroundColor: '#EDF3FE',
  },
  partyText: {
    fontSize: 13.5,
    color: '#0F2C59',
    fontWeight: '500',
  },
  partyTextActive: {
    color: '#173C70',
    fontWeight: '700',
  },
  counterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  counterLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#0F2C59',
  },
  counterSub: {
    fontSize: 10.5,
    color: '#6A7E98',
    marginTop: 3,
  },
  counterControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  counterBtn: {
    width: 34,
    height: 34,
    borderRadius: 11,
    backgroundColor: '#EDF3FC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  counterBtnDisabled: {
    opacity: 0.35,
  },
  counterNum: {
    fontSize: 17,
    fontWeight: '800',
    color: '#0F2C59',
    minWidth: 20,
    textAlign: 'center',
  },
  helpText: {
    fontSize: 11.5,
    color: '#657D9A',
    marginBottom: 14,
  },
  presetRow: {
    flexDirection: 'row',
    gap: 7,
  },
  presetBtn: {
    flex: 1,
    paddingVertical: 11,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#DBE5F3',
    alignItems: 'center',
  },
  presetBtnActive: {
    borderColor: '#284F84',
    backgroundColor: '#EDF3FF',
  },
  presetText: {
    fontSize: 11.5,
    color: '#0F2C59',
  },
  presetTextActive: {
    color: '#163C70',
    fontWeight: '700',
  },
  moneyInputLabel: {
    marginTop: 18,
    fontSize: 11.5,
    color: '#637C9B',
  },
  moneyInputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 11,
    marginTop: 7,
    backgroundColor: '#F5F8FD',
    borderWidth: 1,
    borderColor: '#DBE5F3',
    borderRadius: 14,
  },
  moneyInput: {
    flex: 1,
    fontSize: 20,
    fontWeight: '800',
    color: '#153B6B',
  },
  moneyUnit: {
    fontSize: 12,
    color: '#4A5F7A',
  },
  lumiNote: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: 20,
    backgroundColor: '#FFF5E4',
  },
  lumiImg: {
    width: 46,
    height: 46,
  },
  lumiNoteText: {
    flex: 1,
    fontSize: 11.5,
    lineHeight: 18,
    color: '#715C3B',
  },
  footer: {
    backgroundColor: '#FCFDFF',
    borderTopWidth: 1,
    borderTopColor: '#E8EEFB',
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  nextBtn: {
    height: 48,
    borderRadius: 999,
    backgroundColor: '#0F2C59',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  nextBtnDisabled: {
    opacity: 0.45,
  },
  nextBtnText: {
    color: Colors.white,
    fontSize: 14.5,
    fontWeight: '700',
  },
  footerNote: {
    fontSize: 10.5,
    textAlign: 'center',
    color: '#6B7E99',
    marginTop: 8,
  },
});
