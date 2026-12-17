import React from 'react';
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
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Pencil,
  RefreshCw,
  Sparkles,
} from 'lucide-react-native';
import { LocalImages } from '../../assets/images';
import { AppBackground } from '../../components/AppBackground';
import { STAYS } from '../../features/travel/fixtures';
import { useTravel } from '../../features/travel/TravelContext';
import { Colors } from '../../theme/colors';
import { resolveImageSource } from '../../theme/imageHelper';

interface Props {
  navigation: any;
}

export const AIItineraryProposalScreen: React.FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { plan, wizardData } = useTravel();

  const selectedStay = STAYS.find((s) => s.id === (plan.stayId || wizardData.stayId)) || STAYS[0];
  const totalActivities = plan.daysSchedule.reduce((sum, d) => sum + d.items.length, 0);

  return (
    <AppBackground>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View style={[styles.header, { paddingTop: Math.max(insets.top, 10) + 6 }]}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
          activeOpacity={0.8}
        >
          <ChevronLeft size={21} color={Colors.primary} />
        </TouchableOpacity>

        <View style={styles.headerTitleWrap}>
          <Text style={styles.headerTitle}>Lịch trình đề xuất</Text>
          <Text style={styles.headerSub}>Xem lại trước khi áp dụng vào chuyến đi</Text>
        </View>

        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Mascot Tip Card */}
        <View style={styles.mascotBanner}>
          <Image
            source={LocalImages.mascotRoute}
            style={styles.mascotImg}
            resizeMode="contain"
          />
          <View style={styles.mascotTextWrap}>
            <View style={styles.mascotHeader}>
              <Sparkles size={13} color={Colors.secondary} />
              <Text style={styles.mascotTitle}>GỢI Ý TỪ LUMI</Text>
            </View>
            <Text style={styles.mascotBody}>
              Mình đã tối ưu các điểm đến và thời gian di chuyển phù hợp với sở thích và ngân sách của bạn!
            </Text>
          </View>
        </View>

        {/* Draft Hero Card with Dark Navy Bottom Panel (matching web prototype) */}
        <View style={styles.summaryCard}>
          <Image
            source={resolveImageSource(plan.coverImage)}
            style={styles.summaryCover}
            resizeMode="cover"
          />
          <View style={styles.summaryBody}>
            <Text style={styles.summaryEyebrow}>BẢN NHÁP CHUYẾN ĐI</Text>
            <Text style={styles.summaryTitle}>
              {plan.destination} · {plan.days} ngày
            </Text>
            <Text style={styles.summaryDates}>{plan.dates}</Text>
            <Text style={styles.summaryCost}>
              {totalActivities} hoạt động mẫu · {plan.estimatedCostPerPerson}
            </Text>
          </View>
        </View>

        {/* Stay Card */}
        <TouchableOpacity
          style={styles.stayCard}
          onPress={() => navigation.navigate('StayDetail', { stayId: selectedStay.id })}
          activeOpacity={0.85}
        >
          <View style={styles.stayIconBg}>
            <BedDouble size={20} color={Colors.primary} />
          </View>
          <View style={styles.stayTextWrap}>
            <Text style={styles.stayName}>{selectedStay.name}</Text>
            <Text style={styles.stayDates}>{selectedStay.area}</Text>
            <Text style={styles.stayNote}>Lộ trình các ngày được tối ưu xuất phát từ đây</Text>
          </View>
          <ChevronRight size={17} color={Colors.secondary} />
        </TouchableOpacity>

        {/* Daily Accordions */}
        {plan.daysSchedule.map((d) => (
          <View key={d.dayNumber} style={styles.dayCard}>
            <View style={styles.dayHeader}>
              <Text style={styles.dayBadge}>
                NGÀY {d.dayNumber} · {d.dateText}
              </Text>
              <Text style={styles.dayTitle}>{d.title}</Text>
            </View>

            <View style={styles.itemList}>
              {d.items.map((item) => (
                <View key={item.id} style={styles.itemRow}>
                  <View style={styles.itemTimeTag}>
                    <Clock size={12} color={Colors.primary} />
                    <Text style={styles.itemTimeText}>{item.time}</Text>
                  </View>
                  <View style={styles.itemInfo}>
                    <Text style={styles.itemName}>{item.placeName}</Text>
                    <Text style={styles.itemCat}>
                      {item.category} · {item.duration}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          </View>
        ))}

        {/* Refine Button */}
        <TouchableOpacity
          style={styles.refineBtn}
          onPress={() => navigation.navigate('WizardPreferences')}
          activeOpacity={0.85}
        >
          <Text style={styles.refineBtnText}>Tinh chỉnh sở thích & điểm đến ›</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Sticky Footer */}
      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 14) + 4 }]}>
        <TouchableOpacity
          style={styles.regenRow}
          onPress={() => navigation.replace('AIGenerating')}
          activeOpacity={0.75}
        >
          <RefreshCw size={13} color={Colors.textSecondary} />
          <Text style={styles.regenText}>Tạo phương án khác · Còn 3 lượt AI</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.approveBtn}
          onPress={() => navigation.navigate('TripOverview')}
          activeOpacity={0.88}
        >
          <Check size={18} color={Colors.white} />
          <Text style={styles.approveBtnText}>Dùng lịch trình này</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.adjustBtn}
          onPress={() => navigation.navigate('ItineraryEdit', { dayNumber: 1 })}
          activeOpacity={0.8}
        >
          <Pencil size={14} color={Colors.primary} />
          <Text style={styles.adjustBtnText}>Lưu và chỉnh lịch trình</Text>
          <ChevronRight size={15} color={Colors.primary} />
        </TouchableOpacity>
      </View>
    </AppBackground>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingBottom: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.94)',
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderSoft,
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: Colors.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitleWrap: {
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.primary,
  },
  headerSub: {
    fontSize: 11,
    color: Colors.textSecondary,
    marginTop: 1,
  },
  headerSpacer: {
    width: 38,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: 18,
    gap: 14,
    paddingBottom: 24,
  },
  mascotBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: Colors.creamBg,
    borderWidth: 1,
    borderColor: Colors.creamBorder,
    borderRadius: 20,
    padding: 13,
  },
  mascotImg: {
    width: 48,
    height: 48,
  },
  mascotTextWrap: {
    flex: 1,
  },
  mascotHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginBottom: 2,
  },
  mascotTitle: {
    fontSize: 10.5,
    fontWeight: '800',
    color: Colors.warning,
    letterSpacing: 0.7,
  },
  mascotBody: {
    fontSize: 12,
    color: Colors.textSecondary,
    lineHeight: 17,
  },
  summaryCard: {
    borderRadius: 22,
    overflow: 'hidden',
    backgroundColor: Colors.primary,
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  summaryCover: {
    width: '100%',
    height: 138,
  },
  summaryBody: {
    padding: 15,
    gap: 3,
    backgroundColor: Colors.primary,
  },
  summaryEyebrow: {
    fontSize: 10,
    fontWeight: '800',
    color: Colors.secondary,
    letterSpacing: 0.8,
  },
  summaryTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.white,
  },
  summaryDates: {
    fontSize: 12.5,
    color: 'rgba(255, 255, 255, 0.82)',
  },
  summaryCost: {
    fontSize: 12.5,
    fontWeight: '700',
    color: Colors.secondaryLight,
    marginTop: 2,
  },
  stayCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: Colors.card,
    borderRadius: 18,
    padding: 13,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  stayIconBg: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: Colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stayTextWrap: {
    flex: 1,
  },
  stayName: {
    fontSize: 14.5,
    fontWeight: '800',
    color: Colors.primary,
  },
  stayDates: {
    fontSize: 11.5,
    color: Colors.textSecondary,
  },
  stayNote: {
    fontSize: 11,
    color: Colors.success,
    fontWeight: '600',
    marginTop: 2,
  },
  dayCard: {
    backgroundColor: Colors.card,
    borderRadius: 20,
    padding: 14,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 12,
  },
  dayHeader: {
    gap: 2,
  },
  dayBadge: {
    fontSize: 10.5,
    fontWeight: '800',
    color: Colors.secondary,
    letterSpacing: 0.7,
  },
  dayTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: Colors.primary,
  },
  itemList: {
    gap: 10,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  itemTimeTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 10,
  },
  itemTimeText: {
    fontSize: 11.5,
    fontWeight: '800',
    color: Colors.primary,
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 13.5,
    fontWeight: '700',
    color: Colors.text,
  },
  itemCat: {
    fontSize: 11,
    color: Colors.textSecondary,
  },
  refineBtn: {
    alignItems: 'center',
    paddingVertical: 10,
    backgroundColor: Colors.card,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  refineBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.primary,
  },
  footer: {
    backgroundColor: 'rgba(255, 255, 255, 0.96)',
    paddingHorizontal: 18,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: Colors.borderSoft,
    gap: 8,
  },
  regenRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  regenText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: Colors.textSecondary,
  },
  approveBtn: {
    backgroundColor: Colors.primary,
    borderRadius: 999,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  approveBtnText: {
    color: Colors.white,
    fontSize: 14.5,
    fontWeight: '800',
  },
  adjustBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 4,
  },
  adjustBtnText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: Colors.primary,
  },
});
