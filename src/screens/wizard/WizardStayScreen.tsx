import React, { useMemo, useState } from 'react';
import {
  Image,
  Modal,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  ArrowRight,
  BedDouble,
  Check,
  ChevronRight,
  MapPin,
  SlidersHorizontal,
  Star,
  X,
} from 'lucide-react-native';
import { AppBackground } from '../../components/AppBackground';
import { WizardHeader } from '../../components/WizardHeader';
import { STAYS } from '../../features/travel/fixtures';
import { dayCount, isoDate, lodgingError } from '../../features/travel/model';
import { useTravel } from '../../features/travel/TravelContext';
import { lodgingBudget, rankStays } from '../../features/travel/wizardPlan';
import { Colors } from '../../theme/colors';
import { resolveImageSource } from '../../theme/imageHelper';

const formatVnd = (v: number) => `${v.toLocaleString('vi-VN')}đ`;

export const WizardStayScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { wizardData, setWizardData } = useTravel();
  const [showDates, setShowDates] = useState(false);
  const [sameDates, setSameDates] = useState(wizardData.stayDatesMode !== 'custom');
  const [arrival, setArrival] = useState('');
  const [departure, setDeparture] = useState('');

  const budget = useMemo(() => lodgingBudget(wizardData), [wizardData]);
  const ranked = useMemo(() => rankStays(STAYS, wizardData), [wizardData]);
  const selected = ranked.find((r) => r.stay.id === wizardData.stayId);

  const start = isoDate(wizardData.startDate);
  const end = isoDate(wizardData.endDate);
  const stayStart = wizardData.stayDatesMode === 'custom' ? isoDate(wizardData.checkIn) : start;
  const stayEnd = wizardData.stayDatesMode === 'custom' ? isoDate(wizardData.checkOut) : end;
  const dateErr = lodgingError(
    start,
    end,
    sameDates ? start : arrival,
    sameDates ? end : departure
  );

  const openDates = () => {
    setSameDates(wizardData.stayDatesMode !== 'custom');
    setArrival(stayStart || start);
    setDeparture(stayEnd || end);
    setShowDates(true);
  };

  const selectStay = (id?: string) => {
    const stayObj = STAYS.find((s) => s.id === id);
    setWizardData((prev) => ({
      ...prev,
      stayId: id,
      stayDatesMode: prev.stayDatesMode || 'trip',
      checkIn: prev.stayDatesMode === 'custom' ? prev.checkIn : prev.startDate,
      checkOut: prev.stayDatesMode === 'custom' ? prev.checkOut : prev.endDate,
      accommodation: stayObj?.type || prev.accommodation,
      stayRoomCount: budget.rooms,
      hotelBudgetPerNight: budget.nightly,
    }));
  };

  const handleNext = () => {
    navigation.navigate('WizardSummary');
  };

  return (
    <AppBackground>
      <StatusBar barStyle="dark-content" />
      <WizardHeader
        navigation={navigation}
        step={4}
        totalSteps={6}
        titleContext={`${wizardData.destination || 'Việt Nam'} · ${budget.people} người · ${budget.nights} đêm`}
      />

      <ScrollView
        contentContainerStyle={styles.body}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.intro}>
          <Text style={styles.pageTitle}>Khách sạn hợp ngân sách</Text>
          <Text style={styles.pageSub}>
            {wizardData.destination} · {budget.people} người · {budget.nights} đêm
          </Text>
        </View>

        {/* Budget Summary */}
        <View style={styles.budgetCard}>
          <View style={styles.budgetCopy}>
            <Text style={styles.budgetEyebrow}>NGÂN SÁCH CHỖ Ở</Text>
            <Text style={styles.budgetMain}>
              {formatVnd(budget.nightly)}
              <Text style={styles.budgetUnit}>/phòng/đêm</Text>
            </Text>
            <Text style={styles.budgetMeta}>
              {budget.rooms} phòng · tối đa {formatVnd(budget.nightly * budget.rooms * budget.nights)} cho toàn chuyến
            </Text>
          </View>
          <TouchableOpacity
            style={styles.budgetFilterBtn}
            onPress={() => navigation.goBack()}
            accessibilityLabel="Sửa ngân sách khách sạn"
          >
            <SlidersHorizontal size={18} color="#0F2C59" />
          </TouchableOpacity>
        </View>

        {/* Lodging Dates Toggle */}
        {budget.nights > 0 && (
          <TouchableOpacity style={styles.periodBtn} onPress={openDates} activeOpacity={0.85}>
            <BedDouble size={19} color="#0F2C59" />
            <View style={styles.periodCopy}>
              <Text style={styles.periodTitle}>
                {wizardData.stayDatesMode === 'custom'
                  ? 'Ngày ở riêng'
                  : 'Ở theo ngày chuyến đi'}
              </Text>
              <Text style={styles.periodSub}>
                {stayStart.split('-').reverse().join('/')} → {stayEnd.split('-').reverse().join('/')} ·{' '}
                {Math.max(0, dayCount(stayStart, stayEnd) - 1)} đêm
              </Text>
            </View>
            <ChevronRight size={17} color="#4A5F7A" />
          </TouchableOpacity>
        )}

        {/* Explore All Stays Link */}
        <TouchableOpacity
          style={styles.exploreLink}
          onPress={() => navigation.navigate('Stays')}
          activeOpacity={0.85}
        >
          <View style={styles.exploreCopy}>
            <Text style={styles.exploreTitle}>Khám phá thêm chỗ ở</Text>
            <Text style={styles.exploreSub}>Xem danh sách và bộ lọc theo chuyến đi</Text>
          </View>
          <ArrowRight size={19} color="#0F2C59" />
        </TouchableOpacity>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Gợi ý cho chuyến đi</Text>
          <Text style={styles.sectionCount}>
            {ranked.filter((r) => r.withinBudget).length} trong ngân sách
          </Text>
        </View>

        {ranked.length > 0 && !ranked.some((r) => r.withinBudget) && (
          <Text style={styles.warnText}>
            Chưa có chỗ ở mẫu trong mức này. Bạn có thể đổi ngân sách hoặc xem các lựa chọn bên dưới.
          </Text>
        )}

        {ranked.map(({ stay: s, withinBudget, over, estimatedTotal }, index) => {
          const isSelected = wizardData.stayId === s.id;
          return (
            <View
              key={s.id}
              style={[styles.stayCard, isSelected && styles.stayCardSelected]}
            >
              <TouchableOpacity
                style={styles.stayImageWrap}
                onPress={() => navigation.navigate('StayDetail', { stayId: s.id })}
                activeOpacity={0.9}
              >
                <Image
                  source={resolveImageSource(s.image)}
                  style={styles.stayImg}
                  resizeMode="cover"
                />
                <View style={styles.stayBadge}>
                  <Text style={styles.stayBadgeText}>
                    {withinBudget && index === 0 ? 'Gợi ý phù hợp' : s.type}
                  </Text>
                </View>
              </TouchableOpacity>

              <View style={styles.stayCopy}>
                <View style={styles.stayTitleRow}>
                  <Text style={styles.stayName}>{s.name}</Text>
                  <View style={styles.ratingRow}>
                    <Star size={12} color="#97733B" fill="#F1B94C" />
                    <Text style={styles.ratingVal}>{s.rating}</Text>
                  </View>
                </View>

                <View style={styles.areaRow}>
                  <MapPin size={12} color="#4A5F7A" />
                  <Text style={styles.areaText}>{s.area}</Text>
                </View>

                <View style={[styles.fitPill, withinBudget ? styles.fitWithin : styles.fitOver]}>
                  {withinBudget ? (
                    <>
                      <Check size={12} color="#15624B" />
                      <Text style={styles.fitWithinText}>Trong ngân sách</Text>
                    </>
                  ) : (
                    <Text style={styles.fitOverText}>
                      Vượt {formatVnd(over)}/phòng/đêm
                    </Text>
                  )}
                </View>

                <View style={styles.priceRow}>
                  <View>
                    <Text style={styles.refLabel}>Giá tham khảo</Text>
                    <Text style={styles.priceMain}>
                      Từ {formatVnd(s.price)} <Text style={styles.priceNight}>/đêm</Text>
                    </Text>
                  </View>

                  <TouchableOpacity
                    style={[styles.selectBtn, isSelected && styles.selectBtnActive]}
                    onPress={() => selectStay(isSelected ? undefined : s.id)}
                  >
                    {isSelected ? (
                      <>
                        <Check size={15} color={Colors.white} />
                        <Text style={styles.selectTextActive}>Đã chọn</Text>
                      </>
                    ) : (
                      <>
                        <Text style={styles.selectText}>Chọn</Text>
                        <ArrowRight size={15} color="#0F2C59" />
                      </>
                    )}
                  </TouchableOpacity>
                </View>

                <Text style={styles.estimateNote}>
                  Ước tính tham khảo {formatVnd(estimatedTotal)} · {budget.rooms} phòng ·{' '}
                  {wizardData.stayDatesMode === 'custom'
                    ? Math.max(0, dayCount(stayStart, stayEnd) - 1)
                    : budget.nights}{' '}
                  đêm
                </Text>
              </View>
            </View>
          );
        })}

        {ranked.length === 0 && (
          <View style={styles.emptyBox}>
            <BedDouble size={30} color="#0F2C59" />
            <Text style={styles.emptyTitle}>
              {budget.nights === 0 ? 'Chuyến đi trong ngày' : 'Chưa có chỗ ở phù hợp'}
            </Text>
            <Text style={styles.emptySub}>
              {budget.nights === 0
                ? 'Bạn có thể tiếp tục mà không cần chỗ ở qua đêm.'
                : `Chưa có chỗ ở mẫu tại ${wizardData.destination}.`}
            </Text>
          </View>
        )}

        <Text style={styles.footnote}>
          Giá khách sạn cập nhật và biến động liên tục theo thời điểm. Mức giá hiển thị mang tính chất tham khảo để xếp hạng và cân đối ngân sách.
        </Text>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 14) + 6 }]}>
        {selected && (
          <Text
            style={[
              styles.footerSummary,
              !selected.withinBudget && { color: '#9A5B13' },
            ]}
          >
            {selected.withinBudget
              ? `Đã chọn ${selected.stay.name}`
              : `${selected.stay.name} vượt mức ${formatVnd(selected.over)}/phòng/đêm`}
          </Text>
        )}
        <TouchableOpacity
          style={[styles.nextBtn, budget.nights > 0 && !selected && styles.nextBtnDisabled]}
          disabled={budget.nights > 0 && !selected}
          onPress={handleNext}
          activeOpacity={0.88}
        >
          <Text style={styles.nextBtnText}>
            {selected || budget.nights === 0 ? 'Tiếp tục' : 'Chọn một chỗ ở để tiếp tục'}
          </Text>
          <ArrowRight size={17} color={Colors.white} />
        </TouchableOpacity>
        {!selected && budget.nights > 0 && (
          <TouchableOpacity style={styles.skipBtn} onPress={handleNext}>
            <Text style={styles.skipBtnText}>Để sau, chọn cách lên lịch</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Stay Dates Modal */}
      <Modal
        visible={showDates}
        transparent
        animationType="slide"
        onRequestClose={() => setShowDates(false)}
      >
        <Pressable style={styles.modalBackdrop} onPress={() => setShowDates(false)}>
          <Pressable
            style={[styles.modalSheet, { paddingBottom: Math.max(insets.bottom, 16) + 12 }]}
            onPress={(e) => e.stopPropagation()}
          >
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Ngày ở khách sạn</Text>
              <TouchableOpacity onPress={() => setShowDates(false)}>
                <X size={20} color="#4A5F7A" />
              </TouchableOpacity>
            </View>

            <View style={styles.switchRow}>
              <Text style={styles.switchLabel}>Ở theo ngày chuyến đi</Text>
              <Switch
                value={sameDates}
                onValueChange={setSameDates}
                trackColor={{ false: '#CBD5E1', true: '#0F2C59' }}
                thumbColor={Colors.white}
              />
            </View>

            <View style={styles.modalInputsRow}>
              <View style={styles.modalInputCol}>
                <Text style={styles.modalInputLbl}>Nhận phòng (YYYY-MM-DD)</Text>
                <TextInput
                  style={[styles.modalInput, sameDates && styles.modalInputDisabled]}
                  editable={!sameDates}
                  value={sameDates ? start : arrival}
                  onChangeText={setArrival}
                />
              </View>
              <View style={styles.modalInputCol}>
                <Text style={styles.modalInputLbl}>Trả phòng (YYYY-MM-DD)</Text>
                <TextInput
                  style={[styles.modalInput, sameDates && styles.modalInputDisabled]}
                  editable={!sameDates}
                  value={sameDates ? end : departure}
                  onChangeText={setDeparture}
                />
              </View>
            </View>

            <Text style={styles.modalNote}>
              Ngày ở nằm trong chuyến đi. Chưa kiểm tra phòng trống.
            </Text>

            {dateErr ? <Text style={styles.modalError}>{dateErr}</Text> : null}

            <TouchableOpacity
              style={[styles.modalConfirmBtn, !!dateErr && { opacity: 0.45 }]}
              disabled={!!dateErr}
              onPress={() => {
                setWizardData((prev) => ({
                  ...prev,
                  stayDatesMode: sameDates ? 'trip' : 'custom',
                  checkIn: sameDates ? start : arrival,
                  checkOut: sameDates ? end : departure,
                }));
                setShowDates(false);
              }}
            >
              <Text style={styles.modalConfirmText}>Dùng ngày ở này</Text>
              <Check size={17} color={Colors.white} />
            </TouchableOpacity>
          </Pressable>
        </Pressable>
      </Modal>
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
    gap: 14,
  },
  intro: {},
  pageTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#191C1E',
    letterSpacing: -0.6,
  },
  pageSub: {
    fontSize: 12,
    color: '#4A5F7A',
    marginTop: 4,
  },
  budgetCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#EFF3FF',
    borderRadius: 19,
    padding: 16,
  },
  budgetCopy: {
    flex: 1,
  },
  budgetEyebrow: {
    fontSize: 9.5,
    fontWeight: '800',
    letterSpacing: 1,
    color: '#4A5F7A',
  },
  budgetMain: {
    fontSize: 21,
    fontWeight: '800',
    color: '#0F2C59',
    marginTop: 3,
  },
  budgetUnit: {
    fontSize: 12,
    fontWeight: '500',
  },
  budgetMeta: {
    fontSize: 11,
    color: '#4A5F7A',
    marginTop: 4,
  },
  budgetFilterBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  periodBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: '#E8EEFB',
    borderRadius: 16,
    padding: 14,
  },
  periodCopy: {
    flex: 1,
  },
  periodTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#0F2C59',
  },
  periodSub: {
    fontSize: 11,
    color: '#4A5F7A',
    marginTop: 2,
  },
  exploreLink: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#EDF3FF',
    borderRadius: 16,
    padding: 14,
  },
  exploreCopy: {
    flex: 1,
  },
  exploreTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#0F2C59',
  },
  exploreSub: {
    fontSize: 11,
    color: '#4A5F7A',
    marginTop: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 16.5,
    fontWeight: '800',
    color: '#0F2C59',
  },
  sectionCount: {
    fontSize: 11,
    color: '#4A5F7A',
  },
  warnText: {
    fontSize: 12,
    color: '#9A5B13',
    backgroundColor: '#FFF5DE',
    padding: 12,
    borderRadius: 12,
  },
  stayCard: {
    borderRadius: 23,
    overflow: 'hidden',
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: '#E8EEFB',
  },
  stayCardSelected: {
    borderWidth: 2,
    borderColor: '#0F2C59',
  },
  stayImageWrap: {
    height: 170,
    position: 'relative',
  },
  stayImg: {
    width: '100%',
    height: '100%',
  },
  stayBadge: {
    position: 'absolute',
    left: 13,
    bottom: 13,
    backgroundColor: 'rgba(252,253,255,0.93)',
    borderRadius: 20,
    paddingHorizontal: 11,
    paddingVertical: 6,
  },
  stayBadgeText: {
    fontSize: 10.5,
    fontWeight: '700',
    color: '#0F2C59',
  },
  stayCopy: {
    padding: 15,
  },
  stayTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  stayName: {
    flex: 1,
    fontSize: 16,
    fontWeight: '800',
    color: '#0F2C59',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingVal: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#97733B',
  },
  areaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 6,
    marginBottom: 10,
  },
  areaText: {
    fontSize: 11,
    color: '#4A5F7A',
  },
  fitPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    marginBottom: 10,
  },
  fitWithin: {
    backgroundColor: '#D8F8E9',
  },
  fitWithinText: {
    fontSize: 10.5,
    fontWeight: '700',
    color: '#15624B',
  },
  fitOver: {
    backgroundColor: '#FFF5DE',
  },
  fitOverText: {
    fontSize: 10.5,
    fontWeight: '700',
    color: '#805B1E',
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  refLabel: {
    fontSize: 10,
    color: '#D97706',
    fontWeight: '600',
  },
  priceMain: {
    fontSize: 14.5,
    fontWeight: '800',
    color: '#191C1E',
  },
  priceNight: {
    fontSize: 11,
    fontWeight: '400',
    color: '#4A5F7A',
  },
  selectBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderRadius: 24,
    backgroundColor: '#EFF3FF',
    minWidth: 94,
    minHeight: 42,
    paddingHorizontal: 14,
  },
  selectBtnActive: {
    backgroundColor: '#0F2C59',
  },
  selectText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#0F2C59',
  },
  selectTextActive: {
    fontSize: 12.5,
    fontWeight: '700',
    color: Colors.white,
  },
  estimateNote: {
    fontSize: 10.5,
    color: '#4A5F7A',
    marginTop: 10,
  },
  emptyBox: {
    alignItems: 'center',
    padding: 24,
    gap: 8,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F2C59',
  },
  emptySub: {
    fontSize: 12,
    color: '#4A5F7A',
    textAlign: 'center',
  },
  footnote: {
    fontSize: 10.5,
    lineHeight: 16,
    color: '#4A5F7A',
  },
  footer: {
    backgroundColor: '#FCFDFF',
    borderTopWidth: 1,
    borderTopColor: '#E8EEFB',
    paddingHorizontal: 20,
    paddingTop: 12,
    gap: 8,
  },
  footerSummary: {
    fontSize: 11.5,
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
    gap: 8,
  },
  nextBtnDisabled: {
    opacity: 0.45,
  },
  nextBtnText: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: '700',
  },
  skipBtn: {
    paddingVertical: 6,
    alignItems: 'center',
  },
  skipBtnText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#0F2C59',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(10,22,128,0.28)',
    justifyContent: 'flex-end',
  },
  modalSheet: {
    backgroundColor: Colors.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    gap: 14,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0F2C59',
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  switchLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#0F2C59',
  },
  modalInputsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  modalInputCol: {
    flex: 1,
    gap: 6,
  },
  modalInputLbl: {
    fontSize: 11,
    color: '#4A5F7A',
  },
  modalInput: {
    backgroundColor: '#F6F8FF',
    borderWidth: 1,
    borderColor: '#E8EEFB',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 9,
    fontSize: 12.5,
    fontWeight: '600',
    color: '#0F2C59',
  },
  modalInputDisabled: {
    opacity: 0.6,
  },
  modalNote: {
    fontSize: 11.5,
    color: '#4A5F7A',
  },
  modalError: {
    fontSize: 12,
    color: '#BA1A1A',
  },
  modalConfirmBtn: {
    height: 46,
    borderRadius: 999,
    backgroundColor: '#0F2C59',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  modalConfirmText: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: '700',
  },
});
