import React, { useState } from 'react';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowRight, Check } from 'lucide-react-native';
import { WizardHeader } from '../../components/WizardHeader';
import { useTravel } from '../../features/travel/TravelContext';
import { Colors } from '../../theme/colors';

type TripAccessTier = 'free' | 'solo' | 'group';

const PLANS: {
  id: TripAccessTier;
  name: string;
  price: string;
  description: string;
  features: string[];
}[] = [
  {
    id: 'free',
    name: 'Miễn phí',
    price: '0đ',
    description: 'Bắt đầu lên kế hoạch cho chuyến đi',
    features: [
      '3 lượt tạo hoặc tạo lại plan bằng AI / chuyến đi',
      'Xem, lưu và chỉnh sửa lịch trình thủ công',
    ],
  },
  {
    id: 'solo',
    name: 'Solo',
    price: '39.000đ',
    description: 'Dành cho chuyến đi cá nhân',
    features: [
      '12 lượt lập kế hoạch AI / chuyến trong bản demo',
      'Vé, giấy tờ và checklist cá nhân',
    ],
  },
  {
    id: 'group',
    name: 'Group',
    price: '79.000đ',
    description: 'Cả nhóm cùng lên kế hoạch',
    features: [
      '30 lượt lập kế hoạch AI / chuyến trong bản demo',
      'Cộng tác và điều phối chuyến đi',
    ],
  },
];

export const TripSubscriptionScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { plan, wizardData, accessFor, selectAccess } = useTravel();
  const companionType = wizardData.companionType || 'group';
  const currentTier = accessFor(plan.id).tier;
  const availablePlans = PLANS.filter(
    (p) => p.id === 'free' || p.id === companionType
  );
  const [selected, setSelected] = useState<TripAccessTier>(
    currentTier === 'free' || currentTier === companionType ? currentTier : 'free'
  );
  const used = accessFor(plan.id).used;

  const handleContinue = () => {
    selectAccess(plan.id, selected);
    if (wizardData.planningMode === 'manual') {
      navigation.navigate('TripOverview');
    } else {
      navigation.navigate('AIGenerating');
    }
  };

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="dark-content" />
      <WizardHeader
        navigation={navigation}
        step={6}
        totalSteps={6}
        titleContext={wizardData.destination || plan.destination}
      />

      <ScrollView
        contentContainerStyle={styles.body}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Chọn gói chuyến đi</Text>
        <Text style={styles.subtitle}>
          {wizardData.durationText || `${plan.days} ngày`} ·{' '}
          {wizardData.planningMode === 'manual' ? 'Tự xếp lịch' : 'AI xếp lịch'}
        </Text>
        <Text style={styles.helper}>
          {wizardData.planningMode === 'manual'
            ? 'Tự xếp lịch không trừ lượt AI. Có thể bắt đầu với gói Miễn phí.'
            : `Chọn gói để tạo lịch trình. Đã dùng ${used} lượt AI.`}
        </Text>

        <View style={styles.list}>
          {availablePlans.map((tier) => {
            const isSelected = selected === tier.id;
            return (
              <TouchableOpacity
                key={tier.id}
                style={[styles.planCard, isSelected && styles.planCardSelected]}
                onPress={() => setSelected(tier.id)}
                activeOpacity={0.86}
              >
                <View style={styles.planTop}>
                  <View style={styles.planInfo}>
                    <Text style={styles.planName}>{tier.name}</Text>
                    <Text style={styles.planDesc}>{tier.description}</Text>
                  </View>
                  <View style={[styles.radioOuter, isSelected && styles.radioOuterActive]}>
                    {isSelected && <View style={styles.radioInner} />}
                  </View>
                </View>

                <Text style={styles.planPrice}>
                  {tier.price} <Text style={styles.planPeriod}>/ chuyến đi</Text>
                </Text>

                <View style={styles.featureList}>
                  {tier.features.map((feature) => (
                    <View key={feature} style={styles.featureRow}>
                      <Check size={15} color="#0F2C59" />
                      <Text style={styles.featureText}>{feature}</Text>
                    </View>
                  ))}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        <Text style={styles.footnote}>
          Gói được áp dụng ngay trong bản xem trước, không thu tiền.
        </Text>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 14) + 6 }]}>
        <Text style={styles.footerMeta}>
          {selected === 'free'
            ? `Còn ${Math.max(0, 3 - used)}/3 lượt AI miễn phí cho chuyến đi này`
            : 'Bạn có thể đổi gói bằng cách quay lại'}
        </Text>
        <TouchableOpacity
          style={styles.ctaBtn}
          onPress={handleContinue}
          activeOpacity={0.88}
        >
          <Text style={styles.ctaText}>
            {wizardData.planningMode === 'manual'
              ? 'Mở lịch trình thủ công'
              : 'Tạo lịch trình AI'}
          </Text>
          <ArrowRight size={18} color={Colors.white} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#FCFDFF',
  },
  body: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 28,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#0F2C59',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 12.5,
    color: '#4A5F7A',
    marginTop: 4,
  },
  helper: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 10,
    marginBottom: 16,
  },
  list: {
    gap: 12,
  },
  planCard: {
    borderRadius: 24,
    borderWidth: 2,
    borderColor: '#E2E8F0',
    backgroundColor: Colors.white,
    padding: 16,
  },
  planCardSelected: {
    borderColor: '#0F2C59',
    backgroundColor: '#F1F4FF',
  },
  planTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 12,
  },
  planInfo: {
    flex: 1,
  },
  planName: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F172A',
  },
  planDesc: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 3,
  },
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#94A3B8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOuterActive: {
    borderColor: '#0F2C59',
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#0F2C59',
  },
  planPrice: {
    fontSize: 21,
    fontWeight: '800',
    color: '#0F2C59',
    marginTop: 12,
  },
  planPeriod: {
    fontSize: 12,
    fontWeight: '400',
    color: '#64748B',
  },
  featureList: {
    marginTop: 12,
    gap: 8,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  featureText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 18,
    color: '#334155',
  },
  footnote: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 16,
  },
  footer: {
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    paddingHorizontal: 20,
    paddingTop: 12,
    gap: 8,
  },
  footerMeta: {
    fontSize: 12,
    color: '#64748B',
    textAlign: 'center',
  },
  ctaBtn: {
    height: 48,
    borderRadius: 999,
    backgroundColor: '#0F2C59',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  ctaText: {
    color: Colors.white,
    fontSize: 14.5,
    fontWeight: '700',
  },
});
