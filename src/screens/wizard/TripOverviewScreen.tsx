import React, { useRef, useState } from 'react';
import {
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Svg, { Defs, LinearGradient as SvgLinearGradient, Rect, Stop } from 'react-native-svg';
import {
  Building,
  Camera,
  ChevronRight,
  Clock,
  CreditCard,
  HelpCircle,
  Sparkles,
  Wallet,
} from 'lucide-react-native';
import { LocalImages } from '../../assets/images';
import { AppBackground } from '../../components/AppBackground';
import { LumiGuideModal } from '../../components/LumiGuideModal';
import { TripWorkspaceHeader } from '../../components/TripWorkspaceHeader';
import { STAYS } from '../../features/travel/fixtures';
import { TRIP_OVERVIEW_GUIDE } from '../../features/travel/lumiGuides';
import { useTravel } from '../../features/travel/TravelContext';
import { Colors } from '../../theme/colors';
import { resolveImageSource } from '../../theme/imageHelper';

interface TripOverviewScreenProps {
  navigation: any;
}

export const TripOverviewScreen: React.FC<TripOverviewScreenProps> = ({ navigation }) => {
  const { plan } = useTravel();
  const [selectedDay, setSelectedDay] = useState(1);
  const [guideVisible, setGuideVisible] = useState(false);

  const scrollRef = useRef<React.ComponentRef<typeof ScrollView> | null>(null);
  const quickTilesRef = useRef<React.ComponentRef<typeof View> | null>(null);
  const dayTabsRef = useRef<React.ComponentRef<typeof View> | null>(null);

  const handleGuideStepChange = (stepIndex: number) => {
    scrollRef.current?.scrollTo({ y: stepIndex === 1 ? 300 : 0, animated: false });
  };

  const currentDayData =
    plan.daysSchedule.find((d) => d.dayNumber === selectedDay) || plan.daysSchedule[0];

  const selectedStay = STAYS.find((s) => s.id === plan.stayId);
  const totalItems = plan.daysSchedule.reduce((sum, d) => sum + d.items.length, 0);
  const journeyProgress = plan.stayId ? 68 : 42;

  return (
    <AppBackground>
      <StatusBar barStyle="dark-content" />

      <TripWorkspaceHeader
        navigation={navigation}
        activeTab="overview"
        rightAction={
          <TouchableOpacity
            onPress={() => setGuideVisible(true)}
            activeOpacity={0.8}
            accessibilityLabel="Hướng dẫn Lumi"
            style={{
              width: 34,
              height: 34,
              borderRadius: 17,
              backgroundColor: '#F8FAFC',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <HelpCircle size={18} color="#FFA62B" />
          </TouchableOpacity>
        }
      />

      <ScrollView
        ref={scrollRef}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Trip Banner Card */}
        <View style={styles.bannerCard}>
          <Image source={resolveImageSource(plan.coverImage)} style={styles.bannerImage} />
          <Svg style={StyleSheet.absoluteFill} width="100%" height="100%">
            <Defs>
              <SvgLinearGradient id="tripOverviewGrad" x1="0" y1="0" x2="0" y2="1">
                <Stop offset="0" stopColor={Colors.primaryDark} stopOpacity="0.15" />
                <Stop offset="1" stopColor={Colors.primaryDark} stopOpacity="0.88" />
              </SvgLinearGradient>
            </Defs>
            <Rect width="100%" height="100%" fill="url(#tripOverviewGrad)" />
          </Svg>

          <View style={styles.bannerTopPill}>
            <Sparkles size={11} color="#FBBF24" />
            <Text style={styles.bannerTopPillText}>
              {plan.planningMode === 'manual' ? 'Lịch trình tự chọn' : 'Lịch trình AI tối ưu'}
            </Text>
          </View>

          <View style={styles.bannerBottom}>
            <Text style={styles.bannerTitle}>{plan.title || plan.destination}</Text>
            <Text style={styles.bannerMeta}>
              {plan.dates} · {totalItems} hoạt động · {plan.estimatedCostPerPerson}
            </Text>
          </View>
        </View>

        {/* 3 Pastel Quick Tiles (matching web prototype: Hôm nay | Chi tiêu | Camera) */}
        <View ref={quickTilesRef} collapsable={false} style={styles.pastelGrid}>
          <TouchableOpacity
            style={[styles.pastelTile, { backgroundColor: Colors.mintSoft, borderColor: '#A7F3D0' }]}
            onPress={() => navigation.navigate('TodaySchedule')}
            activeOpacity={0.85}
          >
            <View style={[styles.pastelIconWrap, { backgroundColor: '#D1FAE5' }]}>
              <Clock size={19} color={Colors.success} />
            </View>
            <Text style={[styles.pastelTitle, { color: '#065F46' }]}>Hôm nay</Text>
            <Text style={styles.pastelSub}>Live mode</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.pastelTile, { backgroundColor: Colors.indigoSoft, borderColor: '#C7D2FE' }]}
            onPress={() => navigation.navigate('TripExpenses')}
            activeOpacity={0.85}
          >
            <View style={[styles.pastelIconWrap, { backgroundColor: '#E0E7FF' }]}>
              <Wallet size={19} color={Colors.primary} />
            </View>
            <Text style={[styles.pastelTitle, { color: Colors.primary }]}>Chi tiêu</Text>
            <Text style={styles.pastelSub}>Quỹ & chia tiền</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.pastelTile, { backgroundColor: Colors.roseSoft, borderColor: '#FECDD3' }]}
            onPress={() => navigation.navigate('Photobooth')}
            activeOpacity={0.85}
          >
            <View style={[styles.pastelIconWrap, { backgroundColor: '#FFE4E6' }]}>
              <Camera size={19} color="#E11D48" />
            </View>
            <Text style={[styles.pastelTitle, { color: '#9F1239' }]}>Camera</Text>
            <Text style={styles.pastelSub}>Photobooth</Text>
          </TouchableOpacity>
        </View>

        {/* Journey Progress Card */}
        <View style={styles.progressCard}>
          <View style={styles.progressHeader}>
            <Text style={styles.progressLabel}>TIẾN ĐỘ CHUẨN BỊ CHUYẾN ĐI</Text>
            <Text style={styles.progressValue}>{journeyProgress}%</Text>
          </View>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${journeyProgress}%` }]} />
          </View>
          <Text style={styles.progressNote}>
            {selectedStay
              ? `Đã chốt chỗ ở ${selectedStay.name}. Hãy kiểm tra ví giấy tờ & hành lý trước ngày đi!`
              : 'Chọn chỗ ở để Lumi tối ưu điểm xuất phát cho lịch trình từng ngày.'}
          </Text>
        </View>

        {/* Stay Switcher Card */}
        <TouchableOpacity
          style={styles.stayCard}
          onPress={() => navigation.navigate('Stays')}
          activeOpacity={0.86}
        >
          <View style={styles.stayIconBox}>
            <Building size={22} color={Colors.primary} />
          </View>
          <View style={styles.stayBody}>
            <Text style={styles.stayLabel}>ĐIỂM LƯU TRÚ</Text>
            <Text style={styles.stayTitle}>
              {selectedStay ? selectedStay.name : 'Tìm & chọn khách sạn / homestay'}
            </Text>
            <Text style={styles.staySub}>
              {selectedStay
                ? `${selectedStay.area} · ${selectedStay.price.toLocaleString('vi-VN')}đ/đêm`
                : 'Gợi ý chỗ nghỉ gần các điểm tham quan'}
            </Text>
          </View>
          <ChevronRight size={20} color={Colors.secondary} />
        </TouchableOpacity>

        {/* Quick Links: Album & Travel Wallet */}
        <View style={styles.secondaryLinks}>
          <TouchableOpacity
            style={styles.secLinkBtn}
            onPress={() => navigation.navigate('TravelWallet')}
            activeOpacity={0.85}
          >
            <CreditCard size={18} color={Colors.primary} />
            <Text style={styles.secLinkText}>Ví giấy tờ</Text>
            <ChevronRight size={16} color={Colors.secondary} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secLinkBtn}
            onPress={() => navigation.replace('JournalAlbum')}
            activeOpacity={0.85}
          >
            <Camera size={18} color={Colors.secondary} />
            <Text style={styles.secLinkText}>Album kỷ niệm</Text>
            <ChevronRight size={16} color={Colors.secondary} />
          </TouchableOpacity>
        </View>

        {/* Day Selector Tabs */}
        <View ref={dayTabsRef} collapsable={false} style={styles.dayTabsWrapper}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Lịch trình từng ngày</Text>
            <TouchableOpacity onPress={() => navigation.replace('DayItinerary')}>
              <Text style={styles.seeMoreText}>Mở chi tiết & AI ›</Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.dayTabsList}
          >
            {plan.daysSchedule.map((day) => {
              const isSelected = day.dayNumber === selectedDay;
              return (
                <TouchableOpacity
                  key={day.dayNumber}
                  style={[styles.dayTab, isSelected && styles.selectedDayTab]}
                  onPress={() => setSelectedDay(day.dayNumber)}
                  activeOpacity={0.85}
                >
                  <Text style={[styles.dayTabNumber, isSelected && styles.selectedDayTabNumber]}>
                    Ngày {day.dayNumber}
                  </Text>
                  <Text style={[styles.dayTabDate, isSelected && styles.selectedDayTabDate]}>
                    {day.dateText}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* Current Day Summary + Timeline */}
        {currentDayData && (
          <View style={styles.scheduleContainer}>
            <TouchableOpacity
              style={styles.dayInfoBanner}
              onPress={() => navigation.replace('DayItinerary')}
              activeOpacity={0.85}
            >
              <View style={styles.dayInfoText}>
                <Text style={styles.dayInfoTitle}>{currentDayData.title}</Text>
                <Text style={styles.dayInfoCost}>
                  Dự kiến: {currentDayData.dayCost} · {currentDayData.items.length} điểm dừng
                </Text>
              </View>
              <ChevronRight size={18} color={Colors.secondary} />
            </TouchableOpacity>

            <View style={styles.timelineList}>
              {currentDayData.items.map((item, idx) => {
                const isLast = idx === currentDayData.items.length - 1;
                return (
                  <View key={item.id} style={styles.timelineRow}>
                    <View style={styles.timelineLeft}>
                      <Text style={styles.itemTime}>{item.time}</Text>
                      <View style={styles.timelineLine}>
                        <View style={styles.timelineDot} />
                        {!isLast && <View style={styles.verticalBar} />}
                      </View>
                    </View>

                    <TouchableOpacity
                      style={styles.activityCard}
                      onPress={() => navigation.replace('DayItinerary')}
                      activeOpacity={0.86}
                    >
                      {item.image && (
                        <Image
                          source={resolveImageSource(item.image)}
                          style={styles.activityThumb}
                        />
                      )}
                      <View style={styles.activityBody}>
                        <View style={styles.categoryBadge}>
                          <Text style={styles.categoryBadgeText}>{item.category}</Text>
                        </View>
                        <Text style={styles.activityName}>{item.placeName}</Text>
                        <Text style={styles.activityNote} numberOfLines={2}>
                          {item.note}
                        </Text>
                        <View style={styles.activityMetaRow}>
                          <View style={styles.metaWithIcon}>
                            <Clock size={12} color={Colors.textSecondary} />
                            <Text style={styles.metaSmallText}>{item.duration}</Text>
                          </View>
                          <Text style={styles.costBadge}>{item.cost}</Text>
                        </View>
                      </View>
                    </TouchableOpacity>
                  </View>
                );
              })}
            </View>
          </View>
        )}

        {/* Bé Sao Lumi Tip Box */}
        <View style={styles.mascotOverviewTip}>
          <Image
            source={LocalImages.mascotLocalGuide}
            style={styles.mascotOverviewImg}
            resizeMode="contain"
          />
          <View style={styles.mascotOverviewTextWrap}>
            <Text style={styles.mascotOverviewTitle}>LỜI NHẮC TỪ BÉ SAO LUMI ✨</Text>
            <Text style={styles.mascotOverviewDesc}>
              Chuyển qua tab Lịch trình để thử AI Thích ứng (đổi lịch khi mưa hoặc trễ giờ) hoặc qua tab Nhóm để chia tiền nhé!
            </Text>
          </View>
        </View>

        <View style={styles.secondaryLinksCard}>
          <TouchableOpacity
            style={styles.secondaryLinkRow}
            onPress={() => navigation.navigate('JournalAlbum')}
            activeOpacity={0.8}
          >
            <Camera size={16} color="#405271" />
            <Text style={styles.secondaryLinkText}>Album chuyến đi</Text>
            <ChevronRight size={15} color="#4A5F7A" />
          </TouchableOpacity>
          <View style={styles.secondaryDivider} />
          <TouchableOpacity
            style={styles.secondaryLinkRow}
            onPress={() => navigation.navigate('TravelWallet')}
            activeOpacity={0.8}
          >
            <CreditCard size={16} color="#405271" />
            <Text style={styles.secondaryLinkText}>Ví giấy tờ · Mô phỏng</Text>
            <ChevronRight size={15} color="#4A5F7A" />
          </TouchableOpacity>
        </View>
      </ScrollView>

      <LumiGuideModal
        visible={guideVisible}
        onClose={() => setGuideVisible(false)}
        guideTitle={TRIP_OVERVIEW_GUIDE.title}
        steps={TRIP_OVERVIEW_GUIDE.steps}
        targetRefs={[quickTilesRef, dayTabsRef]}
        onStepChange={handleGuideStepChange}
      />
    </AppBackground>
  );
};

const styles = StyleSheet.create({
  scrollContent: {
    padding: 16,
    gap: 14,
    paddingBottom: 36,
  },
  bannerCard: {
    height: 196,
    borderRadius: 24,
    overflow: 'hidden',
    position: 'relative',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: Colors.primaryDark,
  },
  bannerImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
  },
  bannerTopPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(14, 35, 78, 0.72)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  bannerTopPillText: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.secondaryLight,
  },
  bannerBottom: {
    gap: 4,
  },
  bannerTitle: {
    fontSize: 24,
    fontWeight: '900',
    color: Colors.white,
  },
  bannerMeta: {
    fontSize: 12.5,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.9)',
  },
  pastelGrid: {
    flexDirection: 'row',
    gap: 10,
  },
  pastelTile: {
    flex: 1,
    borderRadius: 18,
    padding: 12,
    borderWidth: 1,
    alignItems: 'center',
    gap: 5,
  },
  pastelIconWrap: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pastelTitle: {
    fontSize: 13,
    fontWeight: '800',
  },
  pastelSub: {
    fontSize: 10.5,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
  progressCard: {
    backgroundColor: Colors.card,
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: Colors.borderSoft,
    gap: 8,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressLabel: {
    fontSize: 10.5,
    fontWeight: '800',
    color: Colors.textSecondary,
    letterSpacing: 0.7,
  },
  progressValue: {
    fontSize: 13.5,
    fontWeight: '800',
    color: Colors.success,
  },
  progressTrack: {
    height: 8,
    borderRadius: 999,
    backgroundColor: Colors.surfaceMuted,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 999,
    backgroundColor: Colors.success,
  },
  progressNote: {
    fontSize: 12,
    color: Colors.textSecondary,
    lineHeight: 17,
  },
  stayCard: {
    backgroundColor: Colors.card,
    borderRadius: 18,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderColor: Colors.borderSoft,
  },
  stayIconBox: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: Colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stayBody: {
    flex: 1,
  },
  stayLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: Colors.secondary,
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  stayTitle: {
    fontSize: 14.5,
    fontWeight: '800',
    color: Colors.primary,
    marginBottom: 2,
  },
  staySub: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  secondaryLinks: {
    flexDirection: 'row',
    gap: 10,
  },
  secLinkBtn: {
    flex: 1,
    backgroundColor: Colors.card,
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: Colors.borderSoft,
  },
  secLinkText: {
    flex: 1,
    fontSize: 12.5,
    fontWeight: '700',
    color: Colors.primary,
  },
  dayTabsWrapper: {
    marginTop: 4,
    gap: 10,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: Colors.primary,
  },
  seeMoreText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: Colors.primary,
  },
  dayTabsList: {
    gap: 10,
  },
  dayTab: {
    backgroundColor: Colors.card,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 9,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  selectedDayTab: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  dayTabNumber: {
    fontSize: 13.5,
    fontWeight: '700',
    color: Colors.text,
  },
  selectedDayTabNumber: {
    color: Colors.white,
  },
  dayTabDate: {
    fontSize: 11,
    color: Colors.textSecondary,
    marginTop: 1,
  },
  selectedDayTabDate: {
    color: '#FBBF24',
  },
  scheduleContainer: {
    gap: 12,
  },
  dayInfoBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.borderSoft,
    gap: 10,
  },
  dayInfoText: {
    flex: 1,
  },
  dayInfoTitle: {
    fontSize: 14.5,
    fontWeight: '800',
    color: Colors.primary,
    marginBottom: 2,
  },
  dayInfoCost: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  timelineList: {
    gap: 12,
  },
  timelineRow: {
    flexDirection: 'row',
    gap: 10,
  },
  timelineLeft: {
    alignItems: 'center',
    width: 46,
  },
  itemTime: {
    fontSize: 12.5,
    fontWeight: '800',
    color: Colors.primary,
    marginBottom: 6,
  },
  timelineLine: {
    flex: 1,
    alignItems: 'center',
  },
  timelineDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.secondary,
  },
  verticalBar: {
    flex: 1,
    width: 2,
    backgroundColor: Colors.border,
    marginTop: 4,
  },
  activityCard: {
    flex: 1,
    backgroundColor: Colors.card,
    borderRadius: 18,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.borderSoft,
  },
  activityThumb: {
    width: '100%',
    height: 112,
  },
  activityBody: {
    padding: 12,
  },
  categoryBadge: {
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    alignSelf: 'flex-start',
    marginBottom: 5,
  },
  categoryBadgeText: {
    fontSize: 10.5,
    fontWeight: '700',
    color: Colors.primary,
  },
  activityName: {
    fontSize: 15,
    fontWeight: '800',
    color: Colors.text,
    marginBottom: 3,
  },
  activityNote: {
    fontSize: 12,
    color: Colors.textSecondary,
    lineHeight: 17,
    marginBottom: 8,
  },
  activityMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  metaWithIcon: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaSmallText: {
    fontSize: 11.5,
    color: Colors.textSecondary,
  },
  costBadge: {
    fontSize: 12,
    fontWeight: '800',
    color: Colors.primary,
  },
  mascotOverviewTip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.amberSoft,
    borderWidth: 1,
    borderColor: Colors.amberBorder,
    borderRadius: 20,
    padding: 14,
    gap: 12,
  },
  mascotOverviewImg: {
    width: 50,
    height: 50,
  },
  mascotOverviewTextWrap: {
    flex: 1,
  },
  mascotOverviewTitle: {
    fontSize: 10.5,
    fontWeight: '800',
    color: '#B45309',
    letterSpacing: 0.5,
  },
  mascotOverviewDesc: {
    fontSize: 11.5,
    color: '#475569',
    lineHeight: 17,
    marginTop: 2,
  },
  secondaryLinksCard: {
    borderWidth: 1,
    borderColor: '#D4DEF0',
    borderRadius: 16,
    paddingHorizontal: 14,
    backgroundColor: Colors.white,
  },
  secondaryLinkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 14,
  },
  secondaryLinkText: {
    flex: 1,
    fontSize: 13,
    fontWeight: '600',
    color: '#405271',
  },
  secondaryDivider: {
    height: 1,
    backgroundColor: '#EDF1FA',
  },
});
