import React, { useMemo, useRef, useState } from 'react';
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
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Search,
} from 'lucide-react-native';
import { AppBackground } from '../../components/AppBackground';
import { LumiGuideModal } from '../../components/LumiGuideModal';
import { WizardHeader } from '../../components/WizardHeader';
import { MOCK_DESTINATIONS } from '../../data/mockData';
import { WIZARD_DESTINATION_GUIDE } from '../../features/travel/lumiGuides';
import { dayCount, isoDate } from '../../features/travel/model';
import { useTravel } from '../../features/travel/TravelContext';
import { Colors } from '../../theme/colors';
import { resolveImageSource } from '../../theme/imageHelper';

export const WizardDestinationScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { wizardData, setWizardData } = useTravel();
  const [query, setQuery] = useState('');
  const [guideVisible, setGuideVisible] = useState(false);

  const scrollRef = useRef<React.ComponentRef<typeof ScrollView> | null>(null);
  const destListRef = useRef<React.ComponentRef<typeof View> | null>(null);
  const calendarRef = useRef<React.ComponentRef<typeof View> | null>(null);

  const handleGuideStepChange = (stepIndex: number) => {
    scrollRef.current?.scrollTo({ y: stepIndex === 1 ? 220 : 0, animated: false });
  };

  const start = isoDate(wizardData.startDate) || '2026-10-17';
  const end = isoDate(wizardData.endDate) || '2026-10-19';
  const [month, setMonth] = useState(
    () => new Date(`${start.slice(0, 7) || '2026-10'}-01T12:00:00Z`)
  );
  const [pickingEnd, setPickingEnd] = useState(false);

  const year = month.getUTCFullYear();
  const m = month.getUTCMonth();
  const monthLength = new Date(Date.UTC(year, m + 1, 0)).getUTCDate();
  const offset = (month.getUTCDay() + 6) % 7;

  const days = dayCount(start, end);
  const datesValid =
    Number.isFinite(Date.parse(start)) &&
    Number.isFinite(Date.parse(end)) &&
    days >= 1 &&
    days <= 30;
  const valid = !!wizardData.destination && datesValid;

  const destinationCards = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MOCK_DESTINATIONS.filter(
      (d) =>
        ['tphcm', 'vungtau'].includes(d.id) &&
        (!q || d.title.toLowerCase().includes(q))
    );
  }, [query]);

  const chooseDate = (key: string) => {
    const a = !pickingEnd || key < start ? key : start;
    const b = key < start || !pickingEnd ? key : key;
    const count = dayCount(a, b);
    setWizardData((prev) => ({
      ...prev,
      startDate: a,
      endDate: b,
      durationText: `${count} ngày · ${Math.max(0, count - 1)} đêm`,
      stayId: undefined,
      checkIn: undefined,
      checkOut: undefined,
      stayDatesMode: 'trip',
    }));
    setPickingEnd(!pickingEnd || key < start);
  };

  return (
    <AppBackground>
      <StatusBar barStyle="dark-content" />
      <WizardHeader
        navigation={navigation}
        step={1}
        totalSteps={6}
        titleContext={wizardData.destination || 'Việt Nam'}
        onHelpPress={() => setGuideVisible(true)}
      />

      <ScrollView
        ref={scrollRef}
        contentContainerStyle={styles.body}
        showsVerticalScrollIndicator={false}
      >
        {/* Intro */}
        <View style={styles.intro}>
          <Text style={styles.introEyebrow}>Bắt đầu chuyến đi</Text>
          <Text style={styles.introTitle}>Đi đâu, khi nào?</Text>
          <Text style={styles.introSub}>
            Chọn điểm đến và ngày đi. Lumi sẽ lo phần lịch trình.
          </Text>
        </View>

        {/* Destination Picker */}
        <View style={styles.section}>
          <View style={styles.sectionTitleRow}>
            <MapPin size={17} color="#E59A28" />
            <Text style={styles.sectionTitle}>Bạn muốn đến đâu?</Text>
          </View>

          <View style={styles.searchPill}>
            <Search size={18} color="#FFA62B" />
            <TextInput
              style={styles.searchInput}
              placeholder="Bạn muốn đi đâu?"
              placeholderTextColor="#94A3B8"
              value={query}
              onChangeText={setQuery}
            />
            <ArrowRight size={17} color="#FFA62B" />
          </View>

          <View ref={destListRef} collapsable={false} style={styles.destGrid}>
            {destinationCards.map((d) => {
              const selected = wizardData.destination === d.title;
              return (
                <TouchableOpacity
                  key={d.id}
                  style={[styles.destCard, selected && styles.destCardSelected]}
                  onPress={() =>
                    setWizardData((prev) => ({
                      ...prev,
                      destination: d.title,
                      destinationImage: d.image,
                      destinationTagline: d.tagline,
                      stayId: undefined,
                      checkIn: undefined,
                      checkOut: undefined,
                      mustVisitPlaces: [],
                    }))
                  }
                  activeOpacity={0.86}
                >
                  <Image
                    source={resolveImageSource(d.image)}
                    style={styles.destImg}
                    resizeMode="cover"
                  />
                  <Text style={styles.destLabel}>{d.title}</Text>
                  {selected && (
                    <View style={styles.destCheck}>
                      <Check size={13} color={Colors.white} strokeWidth={3} />
                    </View>
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Interactive Calendar */}
        <View ref={calendarRef} collapsable={false} style={styles.calendarCard}>
          <View style={styles.dateRangeBanner}>
            <View style={styles.dateCol}>
              <Text style={styles.dateLabel}>Ngày đi</Text>
              <Text style={styles.dateValue}>{start.split('-').reverse().join('/')}</Text>
            </View>
            <ArrowRight size={16} color="#0F2C59" />
            <View style={styles.dateCol}>
              <Text style={styles.dateLabel}>Ngày về</Text>
              <Text style={styles.dateValue}>{end.split('-').reverse().join('/')}</Text>
            </View>
          </View>

          <View style={styles.monthBar}>
            <TouchableOpacity
              style={styles.monthArrowBtn}
              onPress={() => setMonth(new Date(Date.UTC(year, m - 1, 1, 12)))}
              accessibilityLabel="Tháng trước"
            >
              <ChevronLeft size={18} color="#0F2C59" />
            </TouchableOpacity>
            <Text style={styles.monthTitle}>
              Tháng {m + 1}, {year}
            </Text>
            <TouchableOpacity
              style={styles.monthArrowBtn}
              onPress={() => setMonth(new Date(Date.UTC(year, m + 1, 1, 12)))}
              accessibilityLabel="Tháng sau"
            >
              <ChevronRight size={18} color="#0F2C59" />
            </TouchableOpacity>
          </View>

          <View style={styles.calendarGrid}>
            {['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map((dow) => (
              <View key={dow} style={styles.calendarCell}>
                <Text style={styles.calendarDow}>{dow}</Text>
              </View>
            ))}

            {Array.from({ length: offset }, (_, idx) => (
              <View key={`empty-${idx}`} style={styles.calendarCell} />
            ))}

            {Array.from({ length: monthLength }, (_, idx) => {
              const dayNum = idx + 1;
              const key = `${year}-${String(m + 1).padStart(2, '0')}-${String(dayNum).padStart(
                2,
                '0'
              )}`;
              const isEdge = key === start || key === end;
              const inRange = key > start && key < end;
              return (
                <View key={key} style={styles.calendarCell}>
                  <TouchableOpacity
                    style={[
                      styles.dayBtn,
                      inRange && styles.dayInRange,
                      isEdge && styles.dayEdge,
                    ]}
                    onPress={() => chooseDate(key)}
                    activeOpacity={0.75}
                  >
                    <Text
                      style={[
                        styles.dayText,
                        inRange && styles.dayTextInRange,
                        isEdge && styles.dayTextEdge,
                      ]}
                    >
                      {dayNum}
                    </Text>
                  </TouchableOpacity>
                </View>
              );
            })}
          </View>

          <Text style={styles.calendarHint}>
            {pickingEnd
              ? 'Chọn ngày về để hoàn tất.'
              : `${datesValid ? `${days} ngày · ` : ''}Chạm ngày đi, sau đó ngày về.`}
          </Text>
          {!datesValid && (
            <Text style={styles.validationText}>
              Chọn khoảng ngày hợp lệ, tối đa 30 ngày.
            </Text>
          )}
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 14) + 6 }]}>
        <TouchableOpacity
          style={[styles.nextBtn, !valid && styles.nextBtnDisabled]}
          disabled={!valid}
          onPress={() => navigation.navigate('WizardPlaces')}
          activeOpacity={0.88}
        >
          <Text style={styles.nextBtnText}>Tiếp tục</Text>
          <ArrowRight size={18} color={Colors.white} />
        </TouchableOpacity>
      </View>

      <LumiGuideModal
        visible={guideVisible}
        onClose={() => setGuideVisible(false)}
        guideTitle={WIZARD_DESTINATION_GUIDE.title}
        steps={WIZARD_DESTINATION_GUIDE.steps}
        targetRefs={[destListRef, calendarRef]}
        onStepChange={handleGuideStepChange}
      />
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
    paddingTop: 10,
    paddingBottom: 28,
    gap: 20,
  },
  intro: {},
  introEyebrow: {
    fontSize: 11,
    color: '#677E9C',
    fontWeight: '600',
  },
  introTitle: {
    fontSize: 25,
    fontWeight: '800',
    color: '#0F2C59',
    letterSpacing: -0.6,
    marginTop: 5,
    marginBottom: 6,
  },
  introSub: {
    fontSize: 12.5,
    lineHeight: 19,
    color: '#607897',
  },
  section: {},
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F2C59',
  },
  searchPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 16,
    height: 46,
    backgroundColor: Colors.white,
    borderRadius: 999,
    marginBottom: 14,
    shadowColor: '#173b6c',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: '#41536D',
  },
  destGrid: {
    flexDirection: 'row',
    gap: 10,
  },
  destCard: {
    flex: 1,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: Colors.white,
    borderWidth: 2,
    borderColor: 'transparent',
    position: 'relative',
  },
  destCardSelected: {
    borderColor: '#163C70',
  },
  destImg: {
    width: '100%',
    height: 92,
  },
  destLabel: {
    padding: 10,
    fontSize: 12.5,
    fontWeight: '700',
    color: '#0F2C59',
  },
  destCheck: {
    position: 'absolute',
    right: 8,
    top: 8,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#173C70',
    alignItems: 'center',
    justifyContent: 'center',
  },
  calendarCard: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: '#DAE4F3',
    borderRadius: 24,
    padding: 14,
  },
  dateRangeBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: '#EDF3FC',
    borderRadius: 15,
    paddingVertical: 12,
    paddingHorizontal: 8,
  },
  dateCol: {
    alignItems: 'center',
  },
  dateLabel: {
    fontSize: 10.5,
    color: '#6A7D98',
  },
  dateValue: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#1B3E6F',
    marginTop: 3,
  },
  monthBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 18,
    marginBottom: 10,
  },
  monthArrowBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F6F8FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  monthTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F2C59',
  },
  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  calendarCell: {
    width: '14.28%',
    paddingVertical: 2,
    alignItems: 'center',
  },
  calendarDow: {
    fontSize: 10.5,
    color: '#4A5F7A',
    paddingVertical: 5,
    fontWeight: '600',
  },
  dayBtn: {
    width: '88%',
    height: 36,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayInRange: {
    backgroundColor: '#E8EEFB',
  },
  dayEdge: {
    backgroundColor: '#0F2C59',
  },
  dayText: {
    fontSize: 12.5,
    color: '#0F2C59',
  },
  dayTextInRange: {
    color: '#0F2C59',
    fontWeight: '600',
  },
  dayTextEdge: {
    color: Colors.white,
    fontWeight: '800',
  },
  calendarHint: {
    fontSize: 11,
    color: '#677E9D',
    textAlign: 'center',
    marginTop: 12,
  },
  validationText: {
    fontSize: 12,
    color: '#BA1A1A',
    textAlign: 'center',
    marginTop: 6,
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
});
