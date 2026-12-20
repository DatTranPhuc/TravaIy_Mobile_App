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
  BedDouble,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronRight,
  MapPin,
  PencilLine,
  SlidersHorizontal,
  Sparkles,
  Users,
  Wallet,
} from 'lucide-react-native';
import { AppBackground } from '../../components/AppBackground';
import { WizardHeader } from '../../components/WizardHeader';
import { STAYS } from '../../features/travel/fixtures';
import { isoDate } from '../../features/travel/model';
import { createManualPlan } from '../../features/travel/manualPlan';
import { useTravel } from '../../features/travel/TravelContext';
import { Colors } from '../../theme/colors';
import { resolveImageSource } from '../../theme/imageHelper';

export const WizardSummaryScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { wizardData, setWizardData, setPlan } = useTravel();
  const [mode, setMode] = useState<'ai' | 'manual'>(wizardData.planningMode || 'ai');
  const [detailsOpen, setDetailsOpen] = useState(false);

  const stay = STAYS.find((s) => s.id === wizardData.stayId);

  const rows = [
    {
      icon: MapPin,
      title: 'Địa điểm muốn ghé',
      value: wizardData.mustVisitPlaces.length
        ? `${wizardData.mustVisitPlaces.length} điểm đã chọn`
        : 'Để AI gợi ý địa điểm',
      screen: 'WizardPlaces' as const,
    },
    {
      icon: CalendarDays,
      title: 'Ngày & giờ',
      value: `${wizardData.startDate} → ${wizardData.endDate} · ${wizardData.departureTime} – ${wizardData.returnTime}`,
      screen: 'WizardDestination' as const,
    },
    {
      icon: Users,
      title: 'Đồng hành',
      value:
        wizardData.companionType === 'solo'
          ? 'Một mình'
          : `Nhóm ${wizardData.companionCount} người`,
      screen: 'WizardCompanions' as const,
    },
    {
      icon: Wallet,
      title: 'Ngân sách',
      value: `${wizardData.budgetAmount.toLocaleString('vi-VN')}đ / người`,
      screen: 'WizardCompanions' as const,
    },
    {
      icon: BedDouble,
      title: 'Chỗ ở',
      value: stay?.name || 'Chưa chọn chỗ ở',
      screen: 'WizardStay' as const,
    },
  ];

  const handleConfirm = () => {
    setWizardData((prev) => ({ ...prev, planningMode: mode }));
    if (mode === 'ai') {
      navigation.navigate('TripSubscription');
      return;
    }

    const start = isoDate(wizardData.startDate) || '2026-10-17';
    const end = isoDate(wizardData.endDate) || '2026-10-19';
    try {
      const manual = createManualPlan(
        wizardData.destination,
        start,
        end,
        wizardData.stayId
      );
      setPlan({
        ...manual,
        companionType: wizardData.companionType,
        companionCount: wizardData.companionCount,
        budgetAmount: wizardData.budgetAmount,
        placeSelection: [...new Set(wizardData.mustVisitPlaces)],
        placesChosen: true,
      });
    } catch {
      // Fallback safely to TripOverview with current plan
    }
    navigation.navigate('TripOverview');
  };

  return (
    <AppBackground>
      <StatusBar barStyle="dark-content" />
      <WizardHeader
        navigation={navigation}
        step={5}
        totalSteps={6}
        titleContext={wizardData.destination || 'Việt Nam'}
      />

      <ScrollView
        contentContainerStyle={styles.body}
        showsVerticalScrollIndicator={false}
      >
        <View>
          <Text style={styles.title}>Chọn cách lên lịch</Text>
          <Text style={styles.subtitle}>Thông tin chuyến đi đã sẵn sàng</Text>
        </View>

        {/* Trip Context Banner */}
        <TouchableOpacity
          style={styles.contextCard}
          onPress={() => navigation.navigate('WizardDestination')}
          activeOpacity={0.85}
        >
          <Image
            source={resolveImageSource(wizardData.destinationImage)}
            style={styles.contextImg}
            resizeMode="cover"
          />
          <View style={styles.contextCopy}>
            <Text style={styles.contextDest}>{wizardData.destination}</Text>
            <Text style={styles.contextMeta}>
              {wizardData.durationText} ·{' '}
              {wizardData.companionType === 'solo'
                ? 'Solo'
                : `Nhóm ${wizardData.companionCount} người`}
            </Text>
          </View>
          <ChevronRight size={17} color="#0F2C59" />
        </TouchableOpacity>

        {/* Mode Options */}
        <View style={styles.options}>
          <TouchableOpacity
            style={[
              styles.optionCard,
              styles.optionAI,
              mode === 'ai' && styles.optionAIActive,
            ]}
            onPress={() => setMode('ai')}
            activeOpacity={0.88}
          >
            <View style={[styles.optionIconBox, styles.optionIconAI]}>
              <Sparkles size={23} color="#0F2C59" />
            </View>
            <View style={styles.optionCopy}>
              <Text style={styles.optionTitle}>Để AI xếp lịch</Text>
              <Text style={styles.optionText}>
                Sắp xếp các điểm đã chọn theo từng ngày.
              </Text>
            </View>
            <View style={[styles.checkCircle, mode === 'ai' && styles.checkAI]}>
              {mode === 'ai' && <Check size={13} color={Colors.white} strokeWidth={3} />}
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.optionCard,
              styles.optionManual,
              mode === 'manual' && styles.optionManualActive,
            ]}
            onPress={() => setMode('manual')}
            activeOpacity={0.88}
          >
            <View style={[styles.optionIconBox, styles.optionIconManual]}>
              <PencilLine size={23} color="#AF7C24" />
            </View>
            <View style={styles.optionCopy}>
              <Text style={styles.optionTitle}>Tự xếp lịch</Text>
              <Text style={styles.optionText}>
                Lịch trống theo ngày, bạn tự thêm giờ và điểm ghé.
              </Text>
              <Text style={styles.optionNote}>Không trừ lượt AI</Text>
            </View>
            <View style={[styles.checkCircle, mode === 'manual' && styles.checkManual]}>
              {mode === 'manual' && <Check size={13} color={Colors.white} strokeWidth={3} />}
            </View>
          </TouchableOpacity>
        </View>

        {/* Collapsible Details */}
        <View style={styles.detailsCard}>
          <TouchableOpacity
            style={styles.detailsSummary}
            onPress={() => setDetailsOpen((v) => !v)}
            activeOpacity={0.8}
          >
            <Text style={styles.detailsTitle}>Xem / sửa thông tin chuyến đi</Text>
            {detailsOpen ? (
              <ChevronDown size={16} color="#4A5F7A" />
            ) : (
              <ChevronRight size={16} color="#4A5F7A" />
            )}
          </TouchableOpacity>

          {detailsOpen && (
            <View style={styles.detailsList}>
              {rows.map((row) => {
                const Icon = row.icon;
                return (
                  <TouchableOpacity
                    key={row.title}
                    style={styles.detailRow}
                    onPress={() => navigation.navigate(row.screen)}
                  >
                    <Icon size={17} color="#4A5F7A" />
                    <View style={styles.detailRowCopy}>
                      <Text style={styles.detailRowTitle}>{row.title}</Text>
                      <Text style={styles.detailRowValue}>{row.value}</Text>
                    </View>
                    <ChevronRight size={14} color="#4A5F7A" />
                  </TouchableOpacity>
                );
              })}
              {wizardData.mustVisitPlaces.length > 0 && (
                <Text style={styles.selectedPlacesLine}>
                  {wizardData.mustVisitPlaces.join(' · ')}
                </Text>
              )}
            </View>
          )}
        </View>

        {/* Travel DNA Button */}
        <TouchableOpacity
          style={styles.dnaRow}
          onPress={() => navigation.navigate('WizardPreferences')}
          activeOpacity={0.85}
        >
          <SlidersHorizontal size={18} color="#4A5F7A" />
          <View style={styles.dnaCopy}>
            <Text style={styles.dnaTitle}>Sở thích từ DNA du lịch</Text>
            <Text style={styles.dnaSub} numberOfLines={2}>
              {wizardData.interests.length
                ? wizardData.interests.join(' · ')
                : 'Có thể tùy chỉnh nếu muốn'}
            </Text>
          </View>
          <ChevronRight size={15} color="#4A5F7A" />
        </TouchableOpacity>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 14) + 6 }]}>
        <Text style={styles.footerHint}>
          {mode === 'manual'
            ? 'Tự xếp lịch miễn phí, không cần chọn gói.'
            : 'Bước tiếp theo: chọn gói cho lịch trình AI.'}
        </Text>
        <TouchableOpacity
          style={styles.nextBtn}
          onPress={handleConfirm}
          activeOpacity={0.88}
        >
          <Text style={styles.nextBtnText}>
            {mode === 'manual' ? 'Bắt đầu tự xếp lịch' : 'Chọn gói và tiếp tục'}
          </Text>
          <ChevronRight size={17} color={Colors.white} />
        </TouchableOpacity>
      </View>
    </AppBackground>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#FBFCFF',
  },
  body: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 28,
    gap: 14,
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
  contextCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    padding: 10,
    borderWidth: 1,
    borderColor: '#CFDBF1',
    backgroundColor: Colors.white,
    borderRadius: 17,
  },
  contextImg: {
    width: 48,
    height: 48,
    borderRadius: 10,
  },
  contextCopy: {
    flex: 1,
    gap: 3,
  },
  contextDest: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#0F2C59',
  },
  contextMeta: {
    fontSize: 10.5,
    color: '#4A5F7A',
  },
  options: {
    gap: 11,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 17,
    paddingHorizontal: 14,
    borderRadius: 20,
    borderWidth: 1.5,
  },
  optionAI: {
    backgroundColor: '#F7F9FF',
    borderColor: '#D0DCF4',
  },
  optionAIActive: {
    backgroundColor: '#EDF2FF',
    borderColor: '#0F2C59',
  },
  optionManual: {
    backgroundColor: '#FFFCF4',
    borderColor: '#E5D4B0',
  },
  optionManualActive: {
    backgroundColor: '#FFF6DF',
    borderColor: '#C79941',
  },
  optionIconBox: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionIconAI: {
    backgroundColor: '#E4ECFF',
  },
  optionIconManual: {
    backgroundColor: '#FFF0CB',
  },
  optionCopy: {
    flex: 1,
  },
  optionTitle: {
    fontSize: 15.5,
    fontWeight: '800',
    color: '#243858',
    marginBottom: 4,
  },
  optionText: {
    fontSize: 11.5,
    color: '#4A5F7A',
    lineHeight: 17,
  },
  optionNote: {
    fontSize: 10,
    fontWeight: '700',
    color: '#79571D',
    marginTop: 5,
  },
  checkCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: '#BAC8DE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkAI: {
    backgroundColor: '#0F2C59',
    borderColor: '#0F2C59',
  },
  checkManual: {
    backgroundColor: '#BD8B30',
    borderColor: '#BD8B30',
  },
  detailsCard: {
    borderWidth: 1,
    borderColor: '#D2DEF1',
    borderRadius: 15,
    backgroundColor: Colors.white,
  },
  detailsSummary: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
  },
  detailsTitle: {
    fontSize: 12,
    color: '#4A5F7A',
    fontWeight: '600',
  },
  detailsList: {
    paddingHorizontal: 14,
    paddingBottom: 14,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderTopWidth: 1,
    borderTopColor: '#EDF2FA',
    paddingVertical: 12,
  },
  detailRowCopy: {
    flex: 1,
  },
  detailRowTitle: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#566C8C',
  },
  detailRowValue: {
    fontSize: 11,
    color: '#4A5F7A',
    marginTop: 2,
  },
  selectedPlacesLine: {
    fontSize: 10.5,
    color: '#4A5F7A',
    marginTop: 6,
    lineHeight: 16,
  },
  dnaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#CCD9ED',
    borderRadius: 15,
    padding: 13,
  },
  dnaCopy: {
    flex: 1,
  },
  dnaTitle: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#4A5F7A',
  },
  dnaSub: {
    fontSize: 10.5,
    color: '#4A5F7A',
    marginTop: 3,
    lineHeight: 16,
  },
  footer: {
    backgroundColor: '#FCFDFF',
    borderTopWidth: 1,
    borderTopColor: '#E8EEFB',
    paddingHorizontal: 20,
    paddingTop: 10,
    gap: 8,
  },
  footerHint: {
    fontSize: 11,
    color: '#4A5F7A',
    textAlign: 'center',
  },
  nextBtn: {
    height: 48,
    borderRadius: 999,
    backgroundColor: '#0F2C59',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  nextBtnText: {
    color: Colors.white,
    fontSize: 14.5,
    fontWeight: '700',
  },
});
