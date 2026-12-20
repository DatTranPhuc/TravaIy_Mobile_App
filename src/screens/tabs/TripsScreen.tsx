import React, { useRef, useState } from 'react';
import {
  Alert,
  Image,
  Modal,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Defs, LinearGradient as SvgLinearGradient, Rect, Stop } from 'react-native-svg';
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  Plus,
  Users,
  X,
} from 'lucide-react-native';
import { currentTripDay } from '../../features/travel/coreLoop';
import { AppBackground } from '../../components/AppBackground';
import { LumiGuideModal } from '../../components/LumiGuideModal';
import { images } from '../../features/travel/fixtures';
import { TRIPS_GUIDE } from '../../features/travel/lumiGuides';
import type { ActivePlan } from '../../features/travel/model';
import { useTravel } from '../../features/travel/TravelContext';
import { Colors } from '../../theme/colors';
import { resolveImageSource } from '../../theme/imageHelper';

const FILTERS = [
  { key: 'all', label: 'Tất cả' },
  { key: 'planned', label: 'Sắp đi' },
  { key: 'active', label: 'Đang đi' },
  { key: 'completed', label: 'Đã kết thúc' },
] as const;

export const TripsScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { trips, setPlan, tripStatuses, setTripStatuses, wizardData, setWizardData } = useTravel();
  const [filter, setFilter] = useState<'all' | 'planned' | 'active' | 'completed'>('all');
  const [expandedManage, setExpandedManage] = useState<Record<string, boolean>>({});
  const [inviteModalVisible, setInviteModalVisible] = useState(false);
  const [inviteInput, setInviteInput] = useState('');
  const [guideVisible, setGuideVisible] = useState(false);

  const ctaRowRef = useRef<React.ComponentRef<typeof View> | null>(null);
  const filterRowRef = useRef<React.ComponentRef<typeof View> | null>(null);
  const tripsListRef = useRef<React.ComponentRef<typeof View> | null>(null);

  const shown = trips.filter((t) => filter === 'all' || (tripStatuses[t.id] || 'planned') === filter);

  const coverFor = (trip: ActivePlan) =>
    (
      {
        'TP. Hồ Chí Minh': images.town,
        'Vũng Tàu': images.beach,
        'Đà Nẵng': images.bridge,
        'Đà Lạt': images.dalatCabin,
        'Phú Quốc': images.resort,
        'Hội An': images.town,
        'Nha Trang': images.beach,
        'Ninh Bình': images.bay,
      } as Record<string, string>
    )[trip.destination] ||
    trip.coverImage ||
    images.hero;

  const handleJoinGroup = () => {
    const code = inviteInput.trim().toUpperCase();
    if (!code) {
      Alert.alert('Chưa nhập mã', 'Nhập mã mời nhóm (mẫu: TRAV123).');
      return;
    }
    setWizardData((prev) => ({ ...prev, inviteCode: code }));
    setInviteModalVisible(false);
    setInviteInput('');
    navigation.navigate('GroupSpace');
  };

  return (
    <AppBackground>
      <StatusBar barStyle="dark-content" />

      <View style={[styles.header, { paddingTop: Math.max(insets.top, 10) + 6 }]}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.navigate('HomeTab')}
        >
          <ArrowLeft size={20} color="#FFA62B" />
        </TouchableOpacity>
        <Text style={styles.title}>Chuyến đi của tôi</Text>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => setGuideVisible(true)}
          accessibilityLabel="Hướng dẫn Lumi"
        >
          <HelpCircle size={20} color="#FFA62B" />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Dual Quick Actions */}
        <View ref={ctaRowRef} collapsable={false} style={styles.ctaRow}>
          <TouchableOpacity
            style={styles.primaryCta}
            onPress={() => navigation.navigate('WizardDestination')}
            activeOpacity={0.88}
          >
            <Plus size={16} color={Colors.white} />
            <Text style={styles.primaryCtaText}>Tạo chuyến mới</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryCta}
            onPress={() => setInviteModalVisible(true)}
            activeOpacity={0.85}
          >
            <Users size={16} color="#0F2C59" />
            <Text style={styles.secondaryCtaText}>Nhập mã nhóm</Text>
          </TouchableOpacity>
        </View>

        {/* Draft Card */}
        {wizardData && (
          <TouchableOpacity
            style={styles.draftCard}
            onPress={() => navigation.navigate('WizardDestination')}
            activeOpacity={0.85}
          >
            <View>
              <Text style={styles.draftEyebrow}>Bản nháp</Text>
              <Text style={styles.draftTitle}>
                {wizardData.destination} · {wizardData.durationText}
              </Text>
            </View>
            <ArrowUpRight size={18} color="#0F2C59" />
          </TouchableOpacity>
        )}

        {/* Manual Empty-Canvas Bar */}
        <TouchableOpacity
          style={styles.manualEntry}
          onPress={() => {
            setWizardData((prev) => ({ ...prev, planningMode: 'manual' }));
            navigation.navigate('WizardDestination');
          }}
          activeOpacity={0.85}
        >
          <Text style={styles.manualEntryText}>✎ Tự lên lịch từ trang trống</Text>
          <Text style={styles.manualEntryArrow}>↗</Text>
        </TouchableOpacity>

        {/* Filter Chips */}
        <View ref={filterRowRef} collapsable={false}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterRow}
        >
          {FILTERS.map((f) => {
            const active = filter === f.key;
            return (
              <TouchableOpacity
                key={f.key}
                style={[styles.filterPill, active && styles.filterPillActive]}
                onPress={() => setFilter(f.key)}
              >
                <Text style={[styles.filterText, active && styles.filterTextActive]}>
                  {f.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
        </View>

        <View ref={tripsListRef} collapsable={false}>
        {shown.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>Chưa có chuyến đi</Text>
            <Text style={styles.emptySub}>Chọn mục khác hoặc tạo một chuyến mới.</Text>
          </View>
        ) : (
          <View style={styles.cardsList}>
            {shown.map((trip) => {
              const status = tripStatuses[trip.id] || 'planned';
              const statusLabel =
                status === 'active'
                  ? 'Đang đi'
                  : status === 'completed'
                  ? 'Đã kết thúc'
                  : 'Sắp đi';
              const manageOpen = !!expandedManage[trip.id];

              return (
                <View key={trip.id} style={styles.tripCard}>
                  <TouchableOpacity
                    activeOpacity={0.9}
                    onPress={() => {
                      setPlan(trip);
                      navigation.navigate(
                        currentTripDay(trip) !== null ? 'TodaySchedule' : 'TripOverview'
                      );
                    }}
                  >
                    <View style={styles.coverBox}>
                      <Image
                        source={resolveImageSource(coverFor(trip))}
                        style={styles.coverImage}
                        resizeMode="cover"
                      />
                      <Svg style={StyleSheet.absoluteFill} width="100%" height="100%">
                        <Defs>
                          <SvgLinearGradient id={`trip-${trip.id}`} x1="0" y1="0" x2="0" y2="1">
                            <Stop offset="0.3" stopColor="#0b1827" stopOpacity="0" />
                            <Stop offset="1" stopColor="#0b1827" stopOpacity="0.78" />
                          </SvgLinearGradient>
                        </Defs>
                        <Rect width="100%" height="100%" fill={`url(#trip-${trip.id})`} />
                      </Svg>

                      <View
                        style={[
                          styles.statusBadge,
                          status === 'active' && styles.statusActive,
                          status === 'completed' && styles.statusCompleted,
                        ]}
                      >
                        <Text
                          style={[
                            styles.statusText,
                            status === 'active' && { color: '#15624B' },
                            status === 'completed' && { color: '#0F2C59' },
                          ]}
                        >
                          {statusLabel}
                        </Text>
                      </View>

                      <View style={styles.durationBadge}>
                        <Text style={styles.durationText}>{trip.days} ngày</Text>
                      </View>

                      <Text style={styles.coverTitle}>{trip.destination}</Text>
                    </View>

                    <View style={styles.cardCaption}>
                      <View style={styles.captionDateRow}>
                        <CalendarDays size={14} color="#4A5F7A" />
                        <Text style={styles.captionDateText}>{trip.dates}</Text>
                      </View>
                      <View style={styles.openArrow}>
                        <ArrowUpRight size={17} color="#0F2C59" />
                      </View>
                    </View>
                  </TouchableOpacity>

                  <View style={styles.manageSection}>
                    <TouchableOpacity
                      style={styles.manageToggle}
                      onPress={() =>
                        setExpandedManage((p) => ({ ...p, [trip.id]: !p[trip.id] }))
                      }
                    >
                      <Text style={styles.manageSummary}>Quản lý chuyến đi</Text>
                      {manageOpen ? (
                        <ChevronUp size={15} color="#4A5F7A" />
                      ) : (
                        <ChevronDown size={15} color="#4A5F7A" />
                      )}
                    </TouchableOpacity>

                    {manageOpen && (
                      <View style={styles.manageActions}>
                        {status !== 'active' && (
                          <TouchableOpacity
                            style={styles.manageBtn}
                            onPress={() => {
                              setTripStatuses((p) => ({ ...p, [trip.id]: 'active' }));
                              setPlan(trip);
                              navigation.navigate('DayItinerary', { dayNumber: 1 });
                            }}
                          >
                            <Text style={styles.manageBtnText}>Bắt đầu chuyến đi</Text>
                          </TouchableOpacity>
                        )}
                        {status !== 'completed' && (
                          <TouchableOpacity
                            style={styles.manageBtn}
                            onPress={() =>
                              setTripStatuses((p) => ({ ...p, [trip.id]: 'completed' }))
                            }
                          >
                            <Text style={styles.manageBtnText}>Đánh dấu đã kết thúc</Text>
                          </TouchableOpacity>
                        )}
                        {status === 'completed' && (
                          <Text style={styles.manageDoneNote}>
                            Chuyến đi đã được lưu trong hồ sơ.
                          </Text>
                        )}
                      </View>
                    )}
                  </View>
                </View>
              );
            })}
          </View>
        )}
        </View>
      </ScrollView>

      {/* Invite Modal */}
      <Modal
        visible={inviteModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setInviteModalVisible(false)}
      >
        <Pressable
          style={styles.modalBackdrop}
          onPress={() => setInviteModalVisible(false)}
        >
          <Pressable style={styles.modalCard} onPress={(e) => e.stopPropagation()}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Tham gia chuyến đi nhóm</Text>
              <TouchableOpacity onPress={() => setInviteModalVisible(false)}>
                <X size={18} color="#64748B" />
              </TouchableOpacity>
            </View>
            <Text style={styles.modalSub}>
              Nhập mã mời do trưởng nhóm chia sẻ (ví dụ: TRAV123).
            </Text>
            <TextInput
              style={styles.modalInput}
              value={inviteInput}
              onChangeText={setInviteInput}
              placeholder="TRAV123"
              placeholderTextColor="#94A3B8"
              autoCapitalize="characters"
            />
            <TouchableOpacity style={styles.modalConfirmBtn} onPress={handleJoinGroup}>
              <Text style={styles.modalConfirmText}>Tham gia ngay</Text>
            </TouchableOpacity>
          </Pressable>
        </Pressable>
      </Modal>

      <LumiGuideModal
        visible={guideVisible}
        onClose={() => setGuideVisible(false)}
        guideTitle={TRIPS_GUIDE.title}
        steps={TRIPS_GUIDE.steps}
        targetRefs={[ctaRowRef, filterRowRef, tripsListRef]}
      />
    </AppBackground>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F4F8FD',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 14,
    backgroundColor: 'transparent',
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0F2C59',
  },
  headerSpacer: {
    width: 36,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 118,
  },
  ctaRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  primaryCta: {
    flex: 1,
    minHeight: 42,
    borderRadius: 14,
    backgroundColor: '#0F2C59',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  primaryCtaText: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: '700',
  },
  secondaryCta: {
    flex: 1,
    minHeight: 42,
    borderRadius: 14,
    backgroundColor: '#EFF3FF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  secondaryCtaText: {
    color: '#0F2C59',
    fontSize: 12,
    fontWeight: '700',
  },
  draftCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#CBD5E1',
    borderRadius: 14,
    padding: 13,
    marginBottom: 14,
    backgroundColor: Colors.white,
  },
  draftEyebrow: {
    fontSize: 10.5,
    color: '#4A5F7A',
    marginBottom: 2,
  },
  draftTitle: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#0F2C59',
  },
  manualEntry: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 16,
    backgroundColor: '#FFF9EB',
    borderWidth: 1,
    borderColor: '#EDD6A4',
    borderRadius: 12,
  },
  manualEntryText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#8B6B2D',
  },
  manualEntryArrow: {
    fontSize: 13,
    color: '#8B6B2D',
  },
  filterRow: {
    gap: 8,
    marginBottom: 16,
  },
  filterPill: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  filterPillActive: {
    backgroundColor: '#0F2C59',
    borderColor: '#0F2C59',
  },
  filterText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#4A5F7A',
  },
  filterTextActive: {
    color: Colors.white,
  },
  emptyCard: {
    backgroundColor: Colors.white,
    borderRadius: 18,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
  },
  emptyTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F2C59',
  },
  emptySub: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 4,
  },
  cardsList: {
    gap: 16,
  },
  tripCard: {
    borderRadius: 22,
    overflow: 'hidden',
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: '#C0D1F2',
  },
  coverBox: {
    height: 156,
    position: 'relative',
    backgroundColor: '#DBE4F0',
  },
  coverImage: {
    width: '100%',
    height: '100%',
  },
  statusBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: Colors.white,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  statusActive: {
    backgroundColor: '#D8F8E9',
  },
  statusCompleted: {
    backgroundColor: '#E9EDFF',
  },
  statusText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#374151',
  },
  durationBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'rgba(16,32,55,0.72)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  durationText: {
    fontSize: 10,
    fontWeight: '700',
    color: Colors.white,
  },
  coverTitle: {
    position: 'absolute',
    left: 16,
    bottom: 14,
    color: Colors.white,
    fontSize: 22,
    fontWeight: '800',
  },
  cardCaption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 11,
  },
  captionDateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  captionDateText: {
    fontSize: 11.5,
    color: '#4A5F7A',
    fontWeight: '600',
  },
  openArrow: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#EFF3FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  manageSection: {
    borderTopWidth: 1,
    borderTopColor: '#F1F4F8',
  },
  manageToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  manageSummary: {
    fontSize: 11,
    color: '#4A5F7A',
    fontWeight: '600',
  },
  manageActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    paddingHorizontal: 14,
    paddingBottom: 12,
  },
  manageBtn: {
    backgroundColor: '#EFF3FF',
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 9,
  },
  manageBtnText: {
    fontSize: 11,
    color: '#0F2C59',
    fontWeight: '600',
  },
  manageDoneNote: {
    fontSize: 11,
    color: '#4A5F7A',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(10,22,128,0.28)',
    justifyContent: 'center',
    paddingHorizontal: 22,
  },
  modalCard: {
    backgroundColor: Colors.white,
    borderRadius: 20,
    padding: 20,
    gap: 12,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F2C59',
  },
  modalSub: {
    fontSize: 12.5,
    color: '#64748B',
  },
  modalInput: {
    borderWidth: 1,
    borderColor: '#CBD8F6',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 15,
    fontWeight: '700',
    color: '#0F2C59',
  },
  modalConfirmBtn: {
    height: 46,
    borderRadius: 999,
    backgroundColor: '#0F2C59',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalConfirmText: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: '700',
  },
});
