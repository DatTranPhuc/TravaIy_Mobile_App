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
  ArrowRight,
  Camera,
  Check,
  ChevronLeft,
  Clock,
  Coffee,
  Landmark,
  Mountain,
  ShoppingBag,
  Sparkles,
  Sun,
  User,
  Users,
  Wallet,
} from 'lucide-react-native';
import { LocalImages } from '../../assets/images';
import { useTravel } from '../../features/travel/TravelContext';
import { Colors } from '../../theme/colors';

interface Props {
  navigation: any;
}

export const OnboardingScreen: React.FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { userName, preferences, setPreferences, setAutoGuidePending } = useTravel();
  const [step, setStep] = useState(1);
  const [selectedInterests, setSelectedInterests] = useState<string[]>(
    preferences.interests.length
      ? preferences.interests
      : ['Ăn uống & cà phê', 'Chụp ảnh & check-in', 'Thiên nhiên & khám phá']
  );
  const [selectedStyle, setSelectedStyle] = useState<string>(
    preferences.travelStyle || 'Cân bằng'
  );
  const [selectedPriorities, setSelectedPriorities] = useState<string[]>(
    preferences.priorities.length
      ? preferences.priorities
      : ['Trải nghiệm mới', 'Tối ưu thời gian & di chuyển']
  );
  const [selectedTimes, setSelectedTimes] = useState<string[]>(
    preferences.timeOfDay.length ? preferences.timeOfDay : ['Buổi sáng', 'Buổi chiều']
  );

  const interestOptions = [
    {
      id: 'Ăn uống & cà phê',
      label: 'Ăn uống',
      sub: '& cà phê',
      bgColor: '#FFFBEB',
      iconColor: '#F1B94C',
      Icon: Coffee,
    },
    {
      id: 'Thiên nhiên & khám phá',
      label: 'Thiên nhiên',
      sub: '& khám phá',
      bgColor: '#ECFDF5',
      iconColor: '#059669',
      Icon: Mountain,
    },
    {
      id: 'Văn hóa & lịch sử',
      label: 'Văn hóa',
      sub: '& lịch sử',
      bgColor: '#EEF2FF',
      iconColor: '#0F2C59',
      Icon: Landmark,
    },
    {
      id: 'Vui chơi & mua sắm',
      label: 'Vui chơi',
      sub: '& mua sắm',
      bgColor: '#FAF5FF',
      iconColor: '#9333EA',
      Icon: ShoppingBag,
    },
    {
      id: 'Chụp ảnh & check-in',
      label: 'Chụp ảnh',
      sub: '& check-in',
      bgColor: '#F0F9FF',
      iconColor: '#2563EB',
      Icon: Camera,
    },
    {
      id: 'Nghỉ dưỡng & thư giãn',
      label: 'Nghỉ dưỡng',
      sub: '& thư giãn',
      bgColor: '#FFFBEB',
      iconColor: '#F1B94C',
      Icon: Sun,
    },
  ];

  const styleOptions = [
    {
      id: 'Thư thả, tận hưởng',
      title: 'Thư thả',
      desc: 'Ít điểm đến, nhiều thời gian nghỉ',
      img: LocalImages.beach,
    },
    {
      id: 'Cân bằng',
      title: 'Cân bằng',
      desc: 'Kết hợp tham quan và nghỉ ngơi',
      img: LocalImages.town,
    },
    {
      id: 'Khám phá thật nhiều',
      title: 'Nhiều hoạt động',
      desc: 'Dành nhiều thời gian tham quan',
      img: LocalImages.bridge,
    },
  ];

  const priorityOptions = [
    {
      id: 'Tiết kiệm chi phí',
      label: 'Tiết kiệm chi phí',
      bgColor: '#FDF2F8',
      iconColor: '#EC4899',
      Icon: Wallet,
    },
    {
      id: 'Tối ưu thời gian & di chuyển',
      label: 'Tiết kiệm thời gian di chuyển',
      bgColor: '#EFF6FF',
      iconColor: '#3B82F6',
      Icon: Clock,
    },
    {
      id: 'Trải nghiệm mới',
      label: 'Trải nghiệm mới',
      bgColor: '#DBEAFE',
      iconColor: '#0F2C59',
      Icon: Sparkles,
    },
    {
      id: 'Lưu giữ kỷ niệm đẹp',
      label: 'Lưu giữ kỷ niệm',
      bgColor: '#F0F9FF',
      iconColor: '#0EA5E9',
      Icon: Camera,
    },
    {
      id: 'Thời gian bên người đồng hành',
      label: 'Thời gian bên nhau',
      bgColor: '#ECFDF5',
      iconColor: '#10B981',
      Icon: Users,
    },
  ];

  const timeOptions = [
    { id: 'Sáng sớm', title: 'Sáng sớm', sub: 'Đón bình minh', img: LocalImages.bay },
    { id: 'Buổi sáng', title: 'Buổi sáng', sub: 'Khám phá, tham quan', img: LocalImages.town },
    { id: 'Buổi chiều', title: 'Buổi chiều', sub: 'Dạo chơi, trải nghiệm', img: LocalImages.bridge },
    { id: 'Hoàng hôn', title: 'Hoàng hôn', sub: 'Ngắm cảnh, chụp ảnh', img: LocalImages.beach },
    { id: 'Buổi tối', title: 'Buổi tối', sub: 'Ăn uống, vui chơi', img: LocalImages.food },
    { id: 'Linh hoạt', title: 'Linh hoạt', sub: 'Không ưu tiên khung giờ', img: LocalImages.resort },
  ];

  const toggleInterest = (id: string) => {
    if (selectedInterests.includes(id)) {
      setSelectedInterests(selectedInterests.filter((item) => item !== id));
    } else if (selectedInterests.length < 3) {
      setSelectedInterests([...selectedInterests, id]);
    }
  };

  const togglePriority = (id: string) => {
    if (selectedPriorities.includes(id)) {
      setSelectedPriorities(selectedPriorities.filter((item) => item !== id));
    } else if (selectedPriorities.length < 2) {
      setSelectedPriorities([...selectedPriorities, id]);
    }
  };

  const toggleTime = (id: string) => {
    if (id === 'Linh hoạt') {
      setSelectedTimes(['Linh hoạt']);
      return;
    }
    const withoutFlex = selectedTimes.filter((t) => t !== 'Linh hoạt');
    if (withoutFlex.includes(id)) {
      setSelectedTimes(withoutFlex.filter((t) => t !== id));
    } else {
      setSelectedTimes([...withoutFlex, id]);
    }
  };

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
      return;
    }
    if (step === 4) {
      setPreferences({
        interests: selectedInterests,
        travelStyle: selectedStyle,
        priorities: selectedPriorities,
        timeOfDay: selectedTimes,
      });
      setStep(5);
      return;
    }
    setAutoGuidePending(true);
    navigation.replace('MainTabs');
  };

  const handleBack = () => {
    if (step > 1 && step <= 4) {
      setStep(step - 1);
    } else {
      navigation.goBack();
    }
  };

  const isNextDisabled =
    (step === 1 && selectedInterests.length === 0) ||
    (step === 3 && selectedPriorities.length === 0) ||
    (step === 4 && selectedTimes.length === 0);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {step <= 4 && (
        <View style={[styles.header, { paddingTop: Math.max(insets.top, 12) + 6 }]}>
          <View style={styles.headerRow}>
            <TouchableOpacity
              onPress={handleBack}
              style={styles.backBtn}
              accessibilityLabel="Quay lại"
            >
              <ChevronLeft size={20} color="#0F2C59" strokeWidth={2.4} />
            </TouchableOpacity>
            <Text style={styles.stepLabel}>BƯỚC {step}/4</Text>
            <View style={styles.headerRight}>
              {step === 1 && <Text style={styles.limitText}>Chọn tối đa 3 sở thích</Text>}
            </View>
          </View>

          <View style={styles.progressGrid}>
            {[1, 2, 3, 4].map((seg) => (
              <View
                key={seg}
                style={[styles.progressSeg, seg <= step && styles.progressSegActive]}
              />
            ))}
          </View>
        </View>
      )}

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.scrollContent,
          step === 5 && { paddingTop: Math.max(insets.top, 16) + 28 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {step === 1 && (
          <>
            <Text style={styles.pageTitle}>Bạn thích trải nghiệm nào?</Text>
            <View style={styles.grid2}>
              {interestOptions.map((opt) => {
                const selected = selectedInterests.includes(opt.id);
                const { Icon } = opt;
                return (
                  <TouchableOpacity
                    key={opt.id}
                    style={[styles.interestCard, selected && styles.cardSelected]}
                    onPress={() => toggleInterest(opt.id)}
                    activeOpacity={0.85}
                  >
                    {selected && (
                      <View style={styles.checkCorner}>
                        <Check size={12} color={Colors.white} strokeWidth={3} />
                      </View>
                    )}
                    <View style={[styles.iconBox, { backgroundColor: opt.bgColor }]}>
                      <Icon size={24} color={opt.iconColor} strokeWidth={2} />
                    </View>
                    <Text style={styles.interestLabel}>{opt.label}</Text>
                    <Text style={styles.interestSub}>{opt.sub}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </>
        )}

        {step === 2 && (
          <>
            <Text style={styles.pageTitle}>Bạn muốn đi với nhịp độ nào?</Text>
            <View style={styles.stack}>
              {styleOptions.map((opt) => {
                const selected = selectedStyle === opt.id;
                return (
                  <TouchableOpacity
                    key={opt.id}
                    style={[styles.styleCard, selected && styles.cardSelected]}
                    onPress={() => setSelectedStyle(opt.id)}
                    activeOpacity={0.85}
                  >
                    <Image source={opt.img} style={styles.styleThumb} />
                    <View style={styles.styleCopy}>
                      <Text style={[styles.styleTitle, selected && styles.styleTitleActive]}>
                        {opt.title}
                      </Text>
                      <Text style={styles.styleDesc}>{opt.desc}</Text>
                    </View>
                    <View style={[styles.radioOuter, selected && styles.radioOuterActive]}>
                      {selected && <View style={styles.radioInner} />}
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
          </>
        )}

        {step === 3 && (
          <>
            <Text style={styles.pageTitleNavy}>Bạn ưu tiên điều gì?</Text>
            <Text style={styles.subPrompt}>Chọn tối đa 2 ưu tiên</Text>
            <View style={styles.stack}>
              {priorityOptions.map((opt) => {
                const selected = selectedPriorities.includes(opt.id);
                const { Icon } = opt;
                return (
                  <TouchableOpacity
                    key={opt.id}
                    style={[styles.priorityCard, selected && styles.cardSelected]}
                    onPress={() => togglePriority(opt.id)}
                    activeOpacity={0.85}
                  >
                    <View style={styles.priorityLeft}>
                      <View style={[styles.priorityIconBox, { backgroundColor: opt.bgColor }]}>
                        <Icon size={20} color={opt.iconColor} strokeWidth={2} />
                      </View>
                      <Text style={[styles.priorityLabel, selected && styles.priorityLabelActive]}>
                        {opt.label}
                      </Text>
                    </View>
                    <View style={[styles.circleCheck, selected && styles.circleCheckActive]}>
                      {selected && <Check size={12} color={Colors.white} strokeWidth={3} />}
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
          </>
        )}

        {step === 4 && (
          <>
            <Text style={styles.pageTitle}>Bạn thích đi chơi vào lúc nào?</Text>
            <View style={styles.grid2}>
              {timeOptions.map((opt) => {
                const selected = selectedTimes.includes(opt.id);
                return (
                  <TouchableOpacity
                    key={opt.id}
                    style={[styles.timeCard, selected && styles.cardSelected]}
                    onPress={() => toggleTime(opt.id)}
                    activeOpacity={0.85}
                  >
                    <Image source={opt.img} style={styles.timeImage} />
                    <View style={styles.timeFooter}>
                      <View style={styles.timeTextCol}>
                        <Text style={[styles.timeTitle, selected && styles.timeTitleActive]}>
                          {opt.title}
                        </Text>
                        <Text style={styles.timeSub} numberOfLines={1}>
                          {opt.sub}
                        </Text>
                      </View>
                      <View style={[styles.circleCheck, selected && styles.circleCheckActive]}>
                        {selected && <Check size={11} color={Colors.white} strokeWidth={3} />}
                      </View>
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
          </>
        )}

        {step === 5 && (
          <View style={styles.completeStage}>
            <Image
              source={LocalImages.mascotCelebrate}
              style={styles.celebrateMascot}
              resizeMode="contain"
            />
            <Text style={styles.completeTitle}>
              {userName ? `Sẵn sàng rồi, ${userName}!` : 'Hồ sơ du lịch đã sẵn sàng!'}
            </Text>
            <Text style={styles.completeSub}>
              Lumi đã ghi nhớ trọn vẹn sở thích của bạn!
            </Text>

            <View style={styles.summaryCard}>
              <View style={styles.summaryHeader}>
                <View style={styles.summaryAvatar}>
                  <User size={14} color="#0F2C59" />
                </View>
                <Text style={styles.summaryHeading}>Sở thích đã chọn</Text>
              </View>

              <View style={styles.summaryRow}>
                <Text style={styles.summaryKey}>Sở thích</Text>
                <View style={styles.chipWrap}>
                  {selectedInterests.map((item) => (
                    <View key={item} style={styles.summaryChip}>
                      <Text style={styles.summaryChipText}>
                        {item
                          .replace(' & cà phê', '')
                          .replace(' & check-in', '')
                          .replace(' & khám phá', '')}
                      </Text>
                    </View>
                  ))}
                </View>
              </View>

              <View style={styles.summaryRow}>
                <Text style={styles.summaryKey}>Phong cách</Text>
                <View style={styles.chipWrap}>
                  <View style={styles.summaryChip}>
                    <Text style={styles.summaryChipText}>{selectedStyle}</Text>
                  </View>
                </View>
              </View>

              <View style={styles.summaryRow}>
                <Text style={styles.summaryKey}>Ưu tiên</Text>
                <View style={styles.chipWrap}>
                  {selectedPriorities.map((item) => (
                    <View key={item} style={styles.summaryChip}>
                      <Text style={styles.summaryChipText}>{item}</Text>
                    </View>
                  ))}
                </View>
              </View>

              <View style={styles.summaryRow}>
                <Text style={styles.summaryKey}>Thời điểm</Text>
                <View style={styles.chipWrap}>
                  {selectedTimes.map((t) => (
                    <View key={t} style={styles.summaryChip}>
                      <Text style={styles.summaryChipText}>{t}</Text>
                    </View>
                  ))}
                </View>
              </View>
            </View>
          </View>
        )}
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 16) + 8 }]}>
        <TouchableOpacity
          style={[styles.nextBtn, isNextDisabled && styles.nextBtnDisabled]}
          disabled={isNextDisabled}
          onPress={handleNext}
          activeOpacity={0.88}
        >
          <Text style={styles.nextBtnText}>
            {step === 5 ? 'Vào trang chủ' : step === 4 ? 'Lưu sở thích' : 'Tiếp tục'}
          </Text>
          {step === 5 && <ArrowRight size={17} color={Colors.white} strokeWidth={2.5} />}
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FCFDFF',
  },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 10,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  backBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: -4,
  },
  stepLabel: {
    fontSize: 12,
    fontWeight: '800',
    color: '#0F2C59',
    letterSpacing: 0.8,
  },
  headerRight: {
    minWidth: 90,
    alignItems: 'flex-end',
  },
  limitText: {
    fontSize: 11.5,
    color: '#64748B',
    fontWeight: '500',
  },
  progressGrid: {
    flexDirection: 'row',
    gap: 6,
  },
  progressSeg: {
    flex: 1,
    height: 4,
    borderRadius: 4,
    backgroundColor: '#E2E8F0',
  },
  progressSegActive: {
    backgroundColor: '#0F2C59',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 24,
  },
  pageTitle: {
    fontSize: 21,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 18,
    letterSpacing: -0.3,
  },
  pageTitleNavy: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0F2C59',
    letterSpacing: -0.3,
  },
  subPrompt: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 4,
    marginBottom: 16,
    fontWeight: '500',
  },
  grid2: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  interestCard: {
    width: '48%',
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    position: 'relative',
  },
  cardSelected: {
    borderWidth: 2,
    borderColor: '#0F2C59',
    shadowColor: '#0F2C59',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 3,
  },
  checkCorner: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#0F2C59',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
    marginTop: 4,
  },
  interestLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1E293B',
  },
  interestSub: {
    fontSize: 11.5,
    color: '#64748B',
    marginTop: 2,
  },
  stack: {
    gap: 12,
  },
  styleCard: {
    backgroundColor: Colors.white,
    borderRadius: 18,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  styleThumb: {
    width: 78,
    height: 78,
    borderRadius: 14,
    backgroundColor: '#F1F5F9',
  },
  styleCopy: {
    flex: 1,
  },
  styleTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
  },
  styleTitleActive: {
    color: '#0F2C59',
  },
  styleDesc: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 4,
    lineHeight: 17,
  },
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#94A3B8',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 4,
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
  priorityCard: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  priorityLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  priorityIconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  priorityLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E293B',
    flex: 1,
  },
  priorityLabelActive: {
    fontWeight: '700',
    color: '#0F2C59',
  },
  circleCheck: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#94A3B8',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.white,
  },
  circleCheckActive: {
    backgroundColor: '#0F2C59',
    borderColor: '#0F2C59',
  },
  timeCard: {
    width: '48%',
    backgroundColor: Colors.white,
    borderRadius: 20,
    padding: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  timeImage: {
    width: '100%',
    height: 82,
    borderRadius: 14,
    backgroundColor: '#F1F5F9',
    marginBottom: 8,
  },
  timeFooter: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 4,
  },
  timeTextCol: {
    flex: 1,
  },
  timeTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0F172A',
  },
  timeTitleActive: {
    color: '#0F2C59',
  },
  timeSub: {
    fontSize: 10.5,
    color: '#64748B',
    marginTop: 2,
  },
  completeStage: {
    alignItems: 'center',
  },
  celebrateMascot: {
    width: 82,
    height: 82,
  },
  completeTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0F2C59',
    marginTop: 12,
    textAlign: 'center',
  },
  completeSub: {
    fontSize: 13,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 6,
    marginBottom: 22,
  },
  summaryCard: {
    width: '100%',
    backgroundColor: Colors.white,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
    gap: 12,
  },
  summaryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  summaryAvatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#EFF6FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  summaryHeading: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0F172A',
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 8,
  },
  summaryKey: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '500',
    minWidth: 84,
    paddingTop: 4,
  },
  chipWrap: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-end',
    gap: 6,
  },
  summaryChip: {
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#DBEAFE',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  summaryChipText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#0F2C59',
  },
  footer: {
    paddingHorizontal: 20,
    paddingTop: 12,
    backgroundColor: 'rgba(255,255,255,0.96)',
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  nextBtn: {
    height: 48,
    borderRadius: 999,
    backgroundColor: '#0F2C59',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    shadowColor: '#0F2C59',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.22,
    shadowRadius: 12,
    elevation: 4,
  },
  nextBtnDisabled: {
    opacity: 0.5,
  },
  nextBtnText: {
    color: Colors.white,
    fontSize: 15,
    fontWeight: '700',
  },
});
