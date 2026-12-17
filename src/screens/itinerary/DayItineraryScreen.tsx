import React, { useMemo, useState } from 'react';
import {
  Alert,
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  BedDouble,
  Check,
  ChevronRight,
  Clock,
  Pencil,
  Plus,
} from 'lucide-react-native';
import { AppBackground } from '../../components/AppBackground';
import { AdaptiveScenarioSection } from '../../components/itinerary/AdaptiveScenarioSection';
import { ActivityDetailModal } from '../../components/itinerary/ActivityDetailModal';
import { TripWorkspaceHeader } from '../../components/TripWorkspaceHeader';
import {
  buildAdaptiveScenarioPreview,
  type AdaptiveScenarioId,
} from '../../features/travel/adaptiveSchedule';
import { STAYS } from '../../features/travel/fixtures';
import type { LocatedItem } from '../../features/travel/model';
import { useTravel } from '../../features/travel/TravelContext';
import type { RootStackScreenProps } from '../../navigation/types';
import { Colors } from '../../theme/colors';
import { resolveImageSource } from '../../theme/imageHelper';

export const DayItineraryScreen: React.FC<RootStackScreenProps<'DayItinerary'>> = ({
  navigation,
  route,
}) => {
  const { plan, setPlan } = useTravel();
  const initialDay = route.params?.dayNumber || 1;
  const [activeDay, setActiveDay] = useState(initialDay);
  const [completedItems, setCompletedItems] = useState<Record<string, boolean>>({});
  const [selectedItem, setSelectedItem] = useState<LocatedItem | null>(null);
  const [activeScenario, setActiveScenario] = useState<AdaptiveScenarioId | null>(null);

  const currentDayData =
    plan.daysSchedule.find((d) => d.dayNumber === activeDay) || plan.daysSchedule[0];
  const currentActivities = useMemo(
    () => currentDayData?.items || [],
    [currentDayData]
  );
  const selectedStay = STAYS.find((s) => s.id === plan.stayId) || STAYS[0];

  const scenarioPreview = useMemo(() => {
    if (!activeScenario || !currentDayData) return null;
    return buildAdaptiveScenarioPreview(
      activeScenario,
      currentDayData.dayNumber,
      currentActivities,
      selectedStay
    );
  }, [activeScenario, currentActivities, currentDayData, selectedStay]);

  const handleApplyScenario = () => {
    if (!scenarioPreview || !currentDayData) return;
    const nextSchedule = plan.daysSchedule.map((day) =>
      day.dayNumber === currentDayData.dayNumber
        ? { ...day, items: scenarioPreview.updatedItems }
        : day
    );
    setPlan({ ...plan, daysSchedule: nextSchedule });
    setActiveScenario(null);
    Alert.alert('Đã cập nhật lịch trình! ✨', scenarioPreview.summary);
  };

  const toggleComplete = (id: string) => {
    setCompletedItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <AppBackground>
      <StatusBar barStyle="dark-content" />

      <TripWorkspaceHeader
        navigation={navigation}
        activeTab="itinerary"
        rightAction={
          <TouchableOpacity
            style={styles.editHeaderBtn}
            onPress={() => navigation.navigate('ItineraryEdit', { dayNumber: activeDay })}
            activeOpacity={0.8}
            accessibilityLabel="Chỉnh sửa lịch trình"
          >
            <Pencil size={17} color={Colors.primary} />
          </TouchableOpacity>
        }
      />

      {/* Days Rail */}
      <View style={styles.daysRailContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.daysRail}
        >
          {plan.daysSchedule.map((d) => {
            const isActive = d.dayNumber === activeDay;
            return (
              <TouchableOpacity
                key={d.dayNumber}
                style={[styles.dayTab, isActive && styles.dayTabActive]}
                onPress={() => {
                  setActiveDay(d.dayNumber);
                  setActiveScenario(null);
                }}
                activeOpacity={0.85}
              >
                <View style={[styles.dayTabDot, isActive && styles.dayTabDotActive]} />
                <Text style={[styles.dayTabText, isActive && styles.dayTabTextActive]}>
                  Ngày {d.dayNumber}
                </Text>
                <Text style={[styles.dayTabDate, isActive && styles.dayTabDateActive]}>
                  {d.dateText}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {currentDayData && (
          <View style={styles.daySummaryCard}>
            <View style={styles.daySummaryInfo}>
              <Text style={styles.dayNumberLabel}>NGÀY {currentDayData.dayNumber}</Text>
              <Text style={styles.dayTitleText}>{currentDayData.title}</Text>
            </View>
            <View style={styles.costBadge}>
              <Text style={styles.costBadgeText}>Dự chi {currentDayData.dayCost}</Text>
            </View>
          </View>
        )}

        <AdaptiveScenarioSection
          activeScenario={activeScenario}
          preview={scenarioPreview}
          onSelectScenario={(id) =>
            setActiveScenario((prev) => (prev === id ? null : id))
          }
          onKeepCurrent={() => setActiveScenario(null)}
          onApplyPreview={handleApplyScenario}
        />

        {/* Accommodation Anchor */}
        <TouchableOpacity
          style={styles.stayAnchor}
          onPress={() => navigation.navigate('StayDetail', { stayId: selectedStay.id })}
          activeOpacity={0.85}
        >
          <View style={styles.stayAnchorIconBg}>
            <BedDouble size={18} color={Colors.primary} />
          </View>
          <View style={styles.stayAnchorTextWrap}>
            <Text style={styles.stayAnchorLabel}>Chỗ nghỉ xuất phát</Text>
            <Text style={styles.stayAnchorName}>
              {selectedStay.name} · {selectedStay.area}
            </Text>
          </View>
          <ChevronRight size={17} color={Colors.secondary} />
        </TouchableOpacity>

        {/* Timeline Activities */}
        <View style={styles.timelineList}>
          {currentActivities.map((act, index) => {
            const isDone = !!completedItems[act.id];
            return (
              <View key={act.id} style={styles.timelineItemWrap}>
                <View style={styles.timelineTrack}>
                  <View style={[styles.timelineNode, isDone && styles.timelineNodeDone]} />
                  {index < currentActivities.length - 1 && (
                    <View style={styles.timelineLine} />
                  )}
                </View>

                <View style={styles.timelineCardWrap}>
                  <TouchableOpacity
                    style={[styles.activityCard, isDone && styles.activityCardDone]}
                    onPress={() => setSelectedItem(act)}
                    activeOpacity={0.85}
                  >
                    <Image
                      source={resolveImageSource(act.image)}
                      style={styles.activityImg}
                      resizeMode="cover"
                    />
                    <View style={styles.activityBody}>
                      <View style={styles.activityTopRow}>
                        <View style={styles.timeTag}>
                          <Clock size={12} color={Colors.primary} />
                          <Text style={styles.timeTagText}>{act.time}</Text>
                        </View>
                        {act.locked && (
                          <View style={styles.lockedBadge}>
                            <Text style={styles.lockedBadgeText}>Giữ giờ</Text>
                          </View>
                        )}
                      </View>

                      <Text style={styles.activityName} numberOfLines={1}>
                        {act.placeName}
                      </Text>
                      <Text style={styles.activityMeta}>
                        {act.category} · {act.duration} · {act.cost}
                      </Text>
                    </View>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.checkDoneRow}
                    onPress={() => toggleComplete(act.id)}
                    activeOpacity={0.8}
                  >
                    <View style={[styles.checkbox, isDone && styles.checkboxActive]}>
                      {isDone && <Check size={12} color={Colors.white} />}
                    </View>
                    <Text style={[styles.checkDoneText, isDone && styles.checkDoneTextActive]}>
                      {isDone ? 'Đã hoàn thành' : 'Đánh dấu hoàn thành'}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            );
          })}
        </View>

        <TouchableOpacity
          style={styles.addActBtn}
          onPress={() => navigation.navigate('ItineraryEdit', { dayNumber: activeDay })}
          activeOpacity={0.85}
        >
          <Plus size={18} color={Colors.primary} />
          <Text style={styles.addActBtnText}>Thêm hoặc chỉnh sửa thứ tự hoạt động</Text>
        </TouchableOpacity>
      </ScrollView>

      <ActivityDetailModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        onOpenMap={() => {
          setSelectedItem(null);
          navigation.replace('MapView', { fromWorkspace: true });
        }}
        onMarkComplete={(id) => {
          toggleComplete(id);
          setSelectedItem(null);
        }}
      />
    </AppBackground>
  );
};

const styles = StyleSheet.create({
  editHeaderBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: Colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  daysRailContainer: {
    backgroundColor: Colors.card,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderSoft,
  },
  daysRail: { paddingHorizontal: 16, gap: 8 },
  dayTab: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.surfaceMuted,
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  dayTabActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  dayTabDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.textSecondary,
  },
  dayTabDotActive: { backgroundColor: '#FBBF24' },
  dayTabText: { fontSize: 12.5, fontWeight: '700', color: Colors.text },
  dayTabTextActive: { color: Colors.white },
  dayTabDate: { fontSize: 11, color: Colors.textSecondary },
  dayTabDateActive: { color: Colors.secondaryLight },
  scroll: { flex: 1 },
  scrollContent: { padding: 16, gap: 14, paddingBottom: 40 },
  daySummaryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.card,
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: Colors.borderSoft,
    gap: 10,
  },
  daySummaryInfo: { flex: 1 },
  dayNumberLabel: {
    fontSize: 10.5,
    fontWeight: '800',
    color: Colors.secondary,
    letterSpacing: 0.7,
  },
  dayTitleText: {
    fontSize: 15,
    fontWeight: '800',
    color: Colors.primary,
    marginTop: 2,
  },
  costBadge: {
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
  },
  costBadgeText: { fontSize: 11.5, fontWeight: '800', color: Colors.primary },
  stayAnchor: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: Colors.card,
    borderRadius: 18,
    padding: 13,
    borderWidth: 1,
    borderColor: Colors.borderSoft,
  },
  stayAnchorIconBg: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: Colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stayAnchorTextWrap: { flex: 1 },
  stayAnchorLabel: { fontSize: 10.5, fontWeight: '700', color: Colors.textSecondary },
  stayAnchorName: {
    fontSize: 13.5,
    fontWeight: '800',
    color: Colors.primary,
    marginTop: 1,
  },
  timelineList: { gap: 14, marginTop: 4 },
  timelineItemWrap: { flexDirection: 'row', gap: 12 },
  timelineTrack: { alignItems: 'center', width: 18 },
  timelineNode: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.primary,
    marginTop: 18,
  },
  timelineNodeDone: { backgroundColor: Colors.success },
  timelineLine: {
    flex: 1,
    width: 2,
    backgroundColor: Colors.border,
    marginVertical: 4,
  },
  timelineCardWrap: { flex: 1, gap: 6 },
  activityCard: {
    flexDirection: 'row',
    backgroundColor: Colors.card,
    borderRadius: 18,
    padding: 12,
    borderWidth: 1,
    borderColor: Colors.borderSoft,
    gap: 12,
  },
  activityCardDone: { opacity: 0.72, backgroundColor: Colors.surfaceMuted },
  activityImg: { width: 68, height: 68, borderRadius: 14 },
  activityBody: { flex: 1, justifyContent: 'center' },
  activityTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  timeTag: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  timeTagText: { fontSize: 12, fontWeight: '800', color: Colors.primary },
  lockedBadge: {
    backgroundColor: Colors.amberSoft,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
  },
  lockedBadgeText: { fontSize: 9.5, fontWeight: '700', color: '#B45309' },
  activityName: { fontSize: 14, fontWeight: '800', color: Colors.text, marginBottom: 2 },
  activityMeta: { fontSize: 11.5, color: Colors.textSecondary },
  checkDoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingLeft: 4,
  },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: '#94A3B8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxActive: { backgroundColor: Colors.success, borderColor: Colors.success },
  checkDoneText: { fontSize: 11.5, color: Colors.textSecondary, fontWeight: '500' },
  checkDoneTextActive: { color: Colors.success, fontWeight: '700' },
  addActBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: Colors.card,
    borderWidth: 1.5,
    borderColor: Colors.primary,
    borderStyle: 'dashed',
    borderRadius: 18,
    paddingVertical: 14,
    marginTop: 6,
  },
  addActBtnText: { fontSize: 13, fontWeight: '700', color: Colors.primary },
});
