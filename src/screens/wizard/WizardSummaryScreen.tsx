import React, { useState } from 'react';
import {
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Check,
  ChevronRight,
  Pencil,
  Sparkles,
} from 'lucide-react-native';
import { AppBackground } from '../../components/AppBackground';
import { WizardHeader } from '../../components/WizardHeader';
import { STAYS } from '../../features/travel/fixtures';
import { useTravel } from '../../features/travel/TravelContext';
import { tripService } from '../../services';
import { Colors } from '../../theme/colors';
import { resolveImageSource } from '../../theme/imageHelper';

export const WizardSummaryScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { wizardData, setWizardData, setPlan, preferences } = useTravel();
  const [mode, setMode] = useState<'ai' | 'manual'>(wizardData.planningMode || 'ai');

  const selectedStay = STAYS.find((s) => s.id === wizardData.stayId);
  const count = wizardData.companionType === 'solo' ? 1 : wizardData.companionCount || 4;

  const handleConfirm = async () => {
    const nextWizard = { ...wizardData, planningMode: mode };
    setWizardData(nextWizard);

    if (mode === 'ai') {
      navigation.navigate('AIGenerating');
      return;
    }

    const manualPlan = await tripService.generateTripPlan(nextWizard);
    setPlan({ ...manualPlan, planningMode: 'manual', stayId: wizardData.stayId });
    navigation.navigate('TripOverview');
  };

  return (
    <AppBackground>
      <StatusBar barStyle="dark-content" />
      <WizardHeader
        navigation={navigation}
        step={5}
        titleContext={wizardData.destination || 'Việt Nam'}
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.intro}>
          <Text style={styles.eyebrow}>HOÀN TẤT THIẾT LẬP</Text>
          <Text style={styles.title}>Chọn cách lên lịch</Text>
          <Text style={styles.subtitle}>
            Để Bé Sao Lumi tự động sắp xếp lịch trình thông minh hoặc tự xếp theo ý bạn.
          </Text>
        </View>

        {/* Trip Summary Card */}
        <TouchableOpacity
          style={styles.summaryCard}
          onPress={() => navigation.navigate('WizardDestination')}
          activeOpacity={0.85}
        >
          <Image
            source={resolveImageSource(wizardData.destinationImage || 'bridge')}
            style={styles.summaryThumb}
            resizeMode="cover"
          />
          <View style={styles.summaryBody}>
            <Text style={styles.summaryTitle}>
              {wizardData.destination} · {wizardData.durationText || '3 ngày 2 đêm'}
            </Text>
            <Text style={styles.summaryMeta}>
              {wizardData.companionType === 'solo' ? 'Đi một mình' : `Nhóm ${count} người`} ·{' '}
              {(wizardData.budgetAmount || 2500000).toLocaleString('vi-VN')}đ/người
            </Text>
            {selectedStay && (
              <Text style={styles.summaryStay}>Chỗ ở: {selectedStay.name}</Text>
            )}
          </View>
          <ChevronRight size={18} color={Colors.secondary} />
        </TouchableOpacity>

        {/* 2 Mode Cards */}
        <TouchableOpacity
          style={[styles.modeCard, mode === 'ai' && styles.modeCardAiActive]}
          onPress={() => setMode('ai')}
          activeOpacity={0.88}
        >
          <View style={styles.modeIconAi}>
            <Sparkles size={20} color={Colors.primary} />
          </View>
          <View style={styles.modeBody}>
            <View style={styles.modeTitleRow}>
              <Text style={styles.modeTitle}>Để AI xếp lịch</Text>
              <View style={styles.aiTag}>
                <Text style={styles.aiTagText}>Tối ưu lộ trình</Text>
              </View>
            </View>
            <Text style={styles.modeSub}>
              Lumi tự ghép địa điểm đã chọn, quán ăn ngon và giờ giấc di chuyển hợp lý nhất.
            </Text>
          </View>
          <View style={[styles.checkCircle, mode === 'ai' && styles.checkCircleActive]}>
            {mode === 'ai' && <Check size={14} color={Colors.white} strokeWidth={3} />}
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.modeCard, styles.modeCardManual, mode === 'manual' && styles.modeCardManualActive]}
          onPress={() => setMode('manual')}
          activeOpacity={0.88}
        >
          <View style={styles.modeIconManual}>
            <Pencil size={18} color={Colors.warning} />
          </View>
          <View style={styles.modeBody}>
            <View style={styles.modeTitleRow}>
              <Text style={styles.modeTitle}>Tự xếp lịch</Text>
              <View style={styles.freeTag}>
                <Text style={styles.freeTagText}>Không trừ lượt AI</Text>
              </View>
            </View>
            <Text style={styles.modeSub}>
              Tự do thêm, sắp xếp thứ tự các điểm đến theo sở thích riêng của đoàn.
            </Text>
          </View>
          <View style={[styles.checkCircle, mode === 'manual' && styles.checkCircleActive]}>
            {mode === 'manual' && <Check size={14} color={Colors.white} strokeWidth={3} />}
          </View>
        </TouchableOpacity>

        {/* DNA Summary Link */}
        <TouchableOpacity
          style={styles.dnaLinkCard}
          onPress={() => navigation.navigate('WizardPreferences')}
          activeOpacity={0.85}
        >
          <View style={styles.dnaTextWrap}>
            <Text style={styles.dnaTitle}>Xem / sửa thông tin & sở thích chuyến đi</Text>
            <Text style={styles.dnaSub}>
              Sở thích từ DNA du lịch: {preferences.interests.join(', ')}
            </Text>
          </View>
          <ChevronRight size={17} color={Colors.primary} />
        </TouchableOpacity>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 14) + 6 }]}>
        <TouchableOpacity
          style={styles.nextBtn}
          onPress={handleConfirm}
          activeOpacity={0.88}
        >
          <Text style={styles.nextBtnText}>
            {mode === 'ai' ? 'Tạo lịch trình với Lumi ›' : 'Mở lịch trình & tự chỉnh ›'}
          </Text>
        </TouchableOpacity>
      </View>
    </AppBackground>
  );
};

const styles = StyleSheet.create({
  content: {
    padding: 18,
    gap: 14,
    paddingBottom: 110,
  },
  intro: {
    gap: 4,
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
  summaryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: Colors.card,
    borderRadius: 20,
    padding: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  summaryThumb: {
    width: 58,
    height: 58,
    borderRadius: 14,
  },
  summaryBody: {
    flex: 1,
    gap: 2,
  },
  summaryTitle: {
    fontSize: 14.5,
    fontWeight: '800',
    color: Colors.primary,
  },
  summaryMeta: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  summaryStay: {
    fontSize: 11.5,
    fontWeight: '700',
    color: Colors.success,
  },
  modeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: Colors.card,
    borderRadius: 20,
    padding: 15,
    borderWidth: 1.5,
    borderColor: Colors.border,
  },
  modeCardAiActive: {
    backgroundColor: Colors.primaryLight,
    borderColor: Colors.primary,
  },
  modeCardManual: {
    backgroundColor: Colors.creamBg,
    borderColor: Colors.creamBorder,
  },
  modeCardManualActive: {
    borderColor: Colors.primary,
  },
  modeIconAi: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modeIconManual: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: Colors.amberSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modeBody: {
    flex: 1,
    gap: 3,
  },
  modeTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexWrap: 'wrap',
  },
  modeTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: Colors.primary,
  },
  aiTag: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999,
  },
  aiTagText: {
    fontSize: 10,
    fontWeight: '700',
    color: Colors.white,
  },
  freeTag: {
    backgroundColor: Colors.amberSoft,
    borderWidth: 1,
    borderColor: Colors.amberBorder,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999,
  },
  freeTagText: {
    fontSize: 10,
    fontWeight: '700',
    color: Colors.warning,
  },
  modeSub: {
    fontSize: 12,
    color: Colors.textSecondary,
    lineHeight: 17,
  },
  checkCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: Colors.border,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkCircleActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  dnaLinkCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: Colors.borderSoft,
  },
  dnaTextWrap: {
    flex: 1,
    gap: 2,
  },
  dnaTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.primary,
  },
  dnaSub: {
    fontSize: 11.5,
    color: Colors.textSecondary,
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
  },
  nextBtn: {
    backgroundColor: Colors.primary,
    borderRadius: 999,
    paddingVertical: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextBtnText: {
    color: Colors.white,
    fontSize: 15,
    fontWeight: '800',
  },
});
