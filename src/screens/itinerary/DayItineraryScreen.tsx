import React, { useMemo, useState } from 'react';
import {
  Alert,
  Image,
  Modal,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  ArrowRight,
  BedDouble,
  Check,
  ChevronRight,
  Clock,
  CloudRain,
  Coffee,
  Navigation,
  Pencil,
  Plus,
  Sparkles,
  X,
} from 'lucide-react-native';
import { LocalImages } from '../../assets/images';
import { AppBackground } from '../../components/AppBackground';
import { TripWorkspaceHeader } from '../../components/TripWorkspaceHeader';
import { STAYS } from '../../features/travel/fixtures';
import { useTravel } from '../../features/travel/TravelContext';
import type { LocatedItem } from '../../features/travel/model';
import { Colors } from '../../theme/colors';
import { resolveImageSource } from '../../theme/imageHelper';

interface Props {
  navigation: any;
  route?: any;
}

type ScenarioId = 'delay' | 'rain' | 'rest';

function shiftTimeString(time: string, deltaMinutes: number): string {
  const match = /^(\d{1,2}):(\d{2})$/.exec(time.trim());
  if (!match) return time;
  const total = Number(match[1]) * 60 + Number(match[2]) + deltaMinutes;
  const wrapped = Math.max(0, Math.min(23 * 60 + 55, total));
  const hh = String(Math.floor(wrapped / 60)).padStart(2, '0');
  const mm = String(wrapped % 60).padStart(2, '0');
  return `${hh}:${mm}`;
}

export const DayItineraryScreen: React.FC<Props> = ({ navigation, route }) => {
  const { plan, setPlan } = useTravel();
  const initialDay = route?.params?.dayNumber || 1;
  const [activeDay, setActiveDay] = useState(initialDay);
  const [completedItems, setCompletedItems] = useState<Record<string, boolean>>({});
  const [selectedItem, setSelectedItem] = useState<LocatedItem | null>(null);
  const [activeScenario, setActiveScenario] = useState<ScenarioId | null>(null);

  const currentDayData =
    plan.daysSchedule.find((d) => d.dayNumber === activeDay) || plan.daysSchedule[0];
  const currentActivities = useMemo(
    () => currentDayData?.items || [],
    [currentDayData]
  );
  const selectedStay = STAYS.find((s) => s.id === plan.stayId) || STAYS[0];

  const scenarioPreview = useMemo(() => {
    if (!activeScenario || !currentDayData) return null;

    if (activeScenario === 'delay') {
      const updatedItems = currentActivities.map((item) =>
        item.locked ? item : { ...item, time: shiftTimeString(item.time, 60) }
      );
      return {
        title: 'Khởi hành trễ 60 phút',
        summary: 'Lumi dời khung giờ các hoạt động chưa khóa thêm +60 phút để không bị gấp.',
        beforeLabel: `${currentActivities[0]?.time || '08:00'} · ${currentActivities[0]?.placeName || 'Hoạt động đầu ngày'}`,
        afterLabel: `${updatedItems[0]?.time || '09:00'} · ${updatedItems[0]?.placeName || 'Hoạt động đầu ngày'}`,
        updatedItems,
      };
    }

    if (activeScenario === 'rain') {
      const targetIndex = Math.max(
        0,
        currentActivities.findIndex((i) => !i.locked && i.category !== 'Ăn uống')
      );
      const original = currentActivities[targetIndex];
      const replacement: LocatedItem = {
        ...(original || {
          id: `rain-${Date.now()}`,
          time: '15:00',
          cost: '65.000đ',
          duration: '1.5 giờ',
        }),
        placeName: 'Bảo tàng & Cà phê Phố Cổ trong nhà',
        category: 'Trong nhà · Tránh mưa',
        note: 'Đề xuất bởi Lumi khi chiều có mưa: không gian ấm cúng, gần trung tâm.',
        image: LocalImages.dalatCabin as any,
      };
      const updatedItems = currentActivities.map((it, idx) =>
        idx === targetIndex ? replacement : it
      );
      return {
        title: 'Chiều nay có mưa',
        summary: 'Đổi điểm ngoài trời sang không gian trong nhà có mái che và đồ uống ấm.',
        beforeLabel: original ? `${original.time} · ${original.placeName}` : 'Hoạt động ngoài trời',
        afterLabel: `${replacement.time} · ${replacement.placeName}`,
        updatedItems,
      };
    }

    const restIndex = currentActivities.length > 2 ? currentActivities.length - 2 : 0;
    const removed = currentActivities[restIndex];
    const restItem: LocatedItem = {
      id: `rest-${activeDay}-${Date.now()}`,
      time: removed?.time || '14:30',
      placeName: `Nghỉ ngơi thư giãn tại ${selectedStay.name}`,
      category: 'Nghỉ ngơi',
      note: 'Giảm nhịp độ theo nhu cầu nhóm, nạp lại năng lượng trước buổi tối.',
      cost: 'Miễn phí',
      duration: '1.5 giờ',
      image: selectedStay.image,
    };
    const updatedItems = currentActivities.map((it, idx) =>
      idx === restIndex ? restItem : it
    );
    return {
      title: 'Nhóm muốn nghỉ ngơi',
      summary: 'Giảm bớt 1 điểm di chuyển để cả nhóm có thời gian nghỉ tại chỗ ở.',
      beforeLabel: removed ? `${removed.time} · ${removed.placeName}` : 'Hoạt động buổi chiều',
      afterLabel: `${restItem.time} · ${restItem.placeName}`,
      updatedItems,
    };
  }, [activeScenario, activeDay, currentActivities, currentDayData, selectedStay]);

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
        {/* Day Title Summary */}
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

        {/* Adaptive AI Inline Disruption Bar (matching web prototype) */}
        <View style={styles.adaptiveSection}>
          <View style={styles.adaptiveHeader}>
            <Sparkles size={14} color={Colors.secondary} />
            <Text style={styles.adaptiveEyebrow}>AI THÍCH ỨNG TẠI CHỖ</Text>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.scenarioChipsRow}
          >
            <TouchableOpacity
              style={[
                styles.scenarioChip,
                activeScenario === 'delay' && styles.scenarioChipActive,
              ]}
              onPress={() =>
                setActiveScenario(activeScenario === 'delay' ? null : 'delay')
              }
              activeOpacity={0.85}
            >
              <Clock
                size={14}
                color={activeScenario === 'delay' ? Colors.white : Colors.secondary}
              />
              <Text
                style={[
                  styles.scenarioChipText,
                  activeScenario === 'delay' && styles.scenarioChipTextActive,
                ]}
              >
                Khởi hành trễ 60 phút
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.scenarioChip,
                activeScenario === 'rain' && styles.scenarioChipActive,
              ]}
              onPress={() =>
                setActiveScenario(activeScenario === 'rain' ? null : 'rain')
              }
              activeOpacity={0.85}
            >
              <CloudRain
                size={14}
                color={activeScenario === 'rain' ? Colors.white : Colors.accent}
              />
              <Text
                style={[
                  styles.scenarioChipText,
                  activeScenario === 'rain' && styles.scenarioChipTextActive,
                ]}
              >
                Chiều nay có mưa
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.scenarioChip,
                activeScenario === 'rest' && styles.scenarioChipActive,
              ]}
              onPress={() =>
                setActiveScenario(activeScenario === 'rest' ? null : 'rest')
              }
              activeOpacity={0.85}
            >
              <Coffee
                size={14}
                color={activeScenario === 'rest' ? Colors.white : Colors.success}
              />
              <Text
                style={[
                  styles.scenarioChipText,
                  activeScenario === 'rest' && styles.scenarioChipTextActive,
                ]}
              >
                Nhóm muốn nghỉ ngơi
              </Text>
            </TouchableOpacity>
          </ScrollView>

          {/* Inline Diff Preview Card */}
          {scenarioPreview && (
            <View style={styles.diffCard}>
              <Text style={styles.diffTitle}>
                Đề xuất Lumi: {scenarioPreview.title}
              </Text>
              <Text style={styles.diffSummary}>{scenarioPreview.summary}</Text>

              <View style={styles.diffBox}>
                <View style={styles.diffBefore}>
                  <Text style={styles.diffTagOld}>TRƯỚC</Text>
                  <Text style={styles.diffTextOld} numberOfLines={1}>
                    {scenarioPreview.beforeLabel}
                  </Text>
                </View>
                <ArrowRight size={14} color={Colors.secondary} />
                <View style={styles.diffAfter}>
                  <Text style={styles.diffTagNew}>MỚI</Text>
                  <Text style={styles.diffTextNew} numberOfLines={1}>
                    {scenarioPreview.afterLabel}
                  </Text>
                </View>
              </View>

              <View style={styles.diffActions}>
                <TouchableOpacity
                  style={styles.diffKeepBtn}
                  onPress={() => setActiveScenario(null)}
                  activeOpacity={0.85}
                >
                  <Text style={styles.diffKeepText}>Giữ lịch hiện tại</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.diffApplyBtn}
                  onPress={handleApplyScenario}
                  activeOpacity={0.88}
                >
                  <Text style={styles.diffApplyText}>Áp dụng đề xuất</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>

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
                  {index < currentActivities.length - 1 && <View style={styles.timelineLine} />}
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

        {/* Add Activity Button */}
        <TouchableOpacity
          style={styles.addActBtn}
          onPress={() => navigation.navigate('ItineraryEdit', { dayNumber: activeDay })}
          activeOpacity={0.85}
        >
          <Plus size={18} color={Colors.primary} />
          <Text style={styles.addActBtnText}>Thêm hoặc chỉnh sửa thứ tự hoạt động</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Activity Details Modal */}
      <Modal
        visible={!!selectedItem}
        transparent
        animationType="slide"
        onRequestClose={() => setSelectedItem(null)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            {selectedItem && (
              <>
                <View style={styles.modalHeader}>
                  <Text style={styles.modalTitle}>{selectedItem.placeName}</Text>
                  <TouchableOpacity onPress={() => setSelectedItem(null)}>
                    <X size={20} color={Colors.textSecondary} />
                  </TouchableOpacity>
                </View>

                <Image
                  source={resolveImageSource(selectedItem.image)}
                  style={styles.modalImg}
                  resizeMode="cover"
                />

                <View style={styles.modalDetailsRow}>
                  <View style={styles.modalBadge}>
                    <Clock size={13} color={Colors.primary} />
                    <Text style={styles.modalBadgeText}>
                      {selectedItem.time} · {selectedItem.duration}
                    </Text>
                  </View>
                  <View style={styles.modalBadge}>
                    <Text style={styles.modalBadgeText}>{selectedItem.cost || 'Miễn phí'}</Text>
                  </View>
                </View>

                <Text style={styles.modalNote}>{selectedItem.note}</Text>

                <View style={styles.modalActionButtons}>
                  <TouchableOpacity
                    style={styles.modalDirectBtn}
                    onPress={() => {
                      setSelectedItem(null);
                      navigation.replace('MapView', { fromWorkspace: true });
                    }}
                  >
                    <Navigation size={16} color={Colors.primary} />
                    <Text style={styles.modalDirectBtnText}>Xem bản đồ</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.modalNavBtn}
                    onPress={() => {
                      toggleComplete(selectedItem.id);
                      setSelectedItem(null);
                    }}
                  >
                    <Check size={16} color={Colors.white} />
                    <Text style={styles.modalNavBtnText}>Hoàn thành</Text>
                  </TouchableOpacity>
                </View>
              </>
            )}
          </View>
        </View>
      </Modal>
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
  daysRail: {
    paddingHorizontal: 16,
    gap: 8,
  },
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
  dayTabActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  dayTabDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.textSecondary,
  },
  dayTabDotActive: {
    backgroundColor: '#FBBF24',
  },
  dayTabText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: Colors.text,
  },
  dayTabTextActive: {
    color: Colors.white,
  },
  dayTabDate: {
    fontSize: 11,
    color: Colors.textSecondary,
  },
  dayTabDateActive: {
    color: Colors.secondaryLight,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    gap: 14,
    paddingBottom: 40,
  },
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
  daySummaryInfo: {
    flex: 1,
  },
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
  costBadgeText: {
    fontSize: 11.5,
    fontWeight: '800',
    color: Colors.primary,
  },
  adaptiveSection: {
    gap: 10,
  },
  adaptiveHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  adaptiveEyebrow: {
    fontSize: 11,
    fontWeight: '800',
    color: Colors.primary,
    letterSpacing: 0.6,
  },
  scenarioChipsRow: {
    gap: 8,
  },
  scenarioChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.card,
    borderRadius: 999,
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderWidth: 1,
    borderColor: Colors.borderSoft,
  },
  scenarioChipActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  scenarioChipText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: Colors.text,
  },
  scenarioChipTextActive: {
    color: Colors.white,
  },
  diffCard: {
    backgroundColor: Colors.card,
    borderRadius: 20,
    padding: 14,
    borderWidth: 1.5,
    borderColor: Colors.amberBorder,
    gap: 10,
  },
  diffTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: Colors.primary,
  },
  diffSummary: {
    fontSize: 12,
    color: Colors.textSecondary,
    lineHeight: 17,
  },
  diffBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Colors.surfaceMuted,
    padding: 10,
    borderRadius: 14,
  },
  diffBefore: {
    flex: 1,
    gap: 2,
  },
  diffAfter: {
    flex: 1,
    gap: 2,
  },
  diffTagOld: {
    fontSize: 9.5,
    fontWeight: '800',
    color: Colors.textSecondary,
  },
  diffTextOld: {
    fontSize: 11.5,
    color: Colors.textSecondary,
    textDecorationLine: 'line-through',
  },
  diffTagNew: {
    fontSize: 9.5,
    fontWeight: '800',
    color: Colors.success,
  },
  diffTextNew: {
    fontSize: 11.5,
    fontWeight: '700',
    color: Colors.primary,
  },
  diffActions: {
    flexDirection: 'row',
    gap: 10,
  },
  diffKeepBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 14,
    alignItems: 'center',
    backgroundColor: Colors.surfaceMuted,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  diffKeepText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: Colors.textSecondary,
  },
  diffApplyBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 14,
    alignItems: 'center',
    backgroundColor: Colors.success,
  },
  diffApplyText: {
    fontSize: 12.5,
    fontWeight: '800',
    color: Colors.white,
  },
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
  stayAnchorTextWrap: {
    flex: 1,
  },
  stayAnchorLabel: {
    fontSize: 10.5,
    fontWeight: '700',
    color: Colors.textSecondary,
  },
  stayAnchorName: {
    fontSize: 13.5,
    fontWeight: '800',
    color: Colors.primary,
    marginTop: 1,
  },
  timelineList: {
    gap: 14,
    marginTop: 4,
  },
  timelineItemWrap: {
    flexDirection: 'row',
    gap: 12,
  },
  timelineTrack: {
    alignItems: 'center',
    width: 18,
  },
  timelineNode: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.primary,
    marginTop: 18,
  },
  timelineNodeDone: {
    backgroundColor: Colors.success,
  },
  timelineLine: {
    flex: 1,
    width: 2,
    backgroundColor: Colors.border,
    marginVertical: 4,
  },
  timelineCardWrap: {
    flex: 1,
    gap: 6,
  },
  activityCard: {
    flexDirection: 'row',
    backgroundColor: Colors.card,
    borderRadius: 18,
    padding: 12,
    borderWidth: 1,
    borderColor: Colors.borderSoft,
    gap: 12,
  },
  activityCardDone: {
    opacity: 0.72,
    backgroundColor: Colors.surfaceMuted,
  },
  activityImg: {
    width: 68,
    height: 68,
    borderRadius: 14,
  },
  activityBody: {
    flex: 1,
    justifyContent: 'center',
  },
  activityTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  timeTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  timeTagText: {
    fontSize: 12,
    fontWeight: '800',
    color: Colors.primary,
  },
  lockedBadge: {
    backgroundColor: Colors.amberSoft,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
  },
  lockedBadgeText: {
    fontSize: 9.5,
    fontWeight: '700',
    color: '#B45309',
  },
  activityName: {
    fontSize: 14,
    fontWeight: '800',
    color: Colors.text,
    marginBottom: 2,
  },
  activityMeta: {
    fontSize: 11.5,
    color: Colors.textSecondary,
  },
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
  checkboxActive: {
    backgroundColor: Colors.success,
    borderColor: Colors.success,
  },
  checkDoneText: {
    fontSize: 11.5,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  checkDoneTextActive: {
    color: Colors.success,
    fontWeight: '700',
  },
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
  addActBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.primary,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(7, 21, 51, 0.5)',
    justifyContent: 'flex-end',
  },
  modalCard: {
    backgroundColor: Colors.card,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    gap: 14,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  modalTitle: {
    fontSize: 17.5,
    fontWeight: '800',
    color: Colors.primary,
    flex: 1,
  },
  modalImg: {
    width: '100%',
    height: 160,
    borderRadius: 16,
  },
  modalDetailsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  modalBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
  },
  modalBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.primary,
  },
  modalNote: {
    fontSize: 12.5,
    color: '#475569',
    lineHeight: 18,
  },
  modalActionButtons: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 4,
  },
  modalNavBtn: {
    flex: 1,
    backgroundColor: Colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 13,
    borderRadius: 16,
  },
  modalNavBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.white,
  },
  modalDirectBtn: {
    flex: 1,
    backgroundColor: Colors.primaryLight,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 13,
    borderRadius: 16,
  },
  modalDirectBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.primary,
  },
});
