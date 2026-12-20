import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Modal,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, Check } from 'lucide-react-native';
import { LocalImages } from '../../assets/images';
import { useTravel } from '../../features/travel/TravelContext';
import { tripService } from '../../services';
import { Colors } from '../../theme/colors';

interface AIGeneratingScreenProps {
  navigation: any;
}

export const AIGeneratingScreen: React.FC<AIGeneratingScreenProps> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { wizardData, setPlan, consumeAI, plan } = useTravel();
  const [currentStep, setCurrentStep] = useState(3);
  const [showCancelDialog, setShowCancelDialog] = useState(false);

  const completeGeneration = async () => {
    consumeAI(plan.id, `gen-${Date.now()}`);
    const newPlan = await tripService.generateTripPlan(wizardData);
    setPlan(newPlan);
    navigation.replace('AIItineraryProposal');
  };

  useEffect(() => {
    if (showCancelDialog) return;
    let active = true;

    const timer1 = setTimeout(() => {
      if (active) setCurrentStep(4);
    }, 1500);

    const timer2 = setTimeout(() => {
      if (active) setCurrentStep(5);
    }, 2800);

    const timer3 = setTimeout(async () => {
      if (!active) return;
      try {
        await completeGeneration();
      } catch {
        // user can tap CTA manually
      }
    }, 3800);

    return () => {
      active = false;
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showCancelDialog]);

  const progressRatio = currentStep === 3 ? '50%' : currentStep === 4 ? '75%' : '100%';

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="dark-content" />

      {/* Header matching AIGeneratingScreen.tsx */}
      <View style={[styles.header, { paddingTop: Math.max(insets.top, 10) + 6 }]}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => setShowCancelDialog(true)}
          accessibilityLabel="Quay lại"
        >
          <ArrowLeft size={20} color="#1E293B" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>AI đang tạo lịch trình</Text>
        <Image
          source={LocalImages.appIconDark}
          style={styles.appIcon}
          resizeMode="contain"
        />
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Spinner Stage */}
        <View style={styles.spinnerStage}>
          <View style={styles.spinnerWrap}>
            <ActivityIndicator size="large" color="#0F2C59" style={styles.activityRing} />
            <View style={styles.mascotCircle}>
              <Image
                source={
                  currentStep === 5 ? LocalImages.mascotCelebrate : LocalImages.mascotWorking
                }
                style={styles.mascotImg}
                resizeMode="contain"
              />
            </View>
          </View>

          <Text style={styles.title}>
            {currentStep === 5
              ? 'Lịch trình đã sẵn sàng!'
              : 'Đang tạo lịch trình tối ưu cho bạn...'}
          </Text>
          <Text style={styles.sub}>
            Đang sắp xếp địa điểm theo chuyến đi của bạn
          </Text>

          <View style={styles.stepBadge}>
            <View style={styles.stepDot} />
            <Text style={styles.stepBadgeText}>Bước {currentStep} / 5</Text>
          </View>
        </View>

        {/* Steps Card */}
        <View style={styles.stepsCard}>
          <View style={styles.timelineTrack}>
            <View style={[styles.timelineFill, { height: progressRatio }]} />
          </View>

          {[
            { num: 1, title: 'Tìm địa điểm phù hợp' },
            { num: 2, title: 'Kiểm tra thông tin chi tiết' },
            { num: 3, title: 'Sắp xếp thứ tự hợp lý' },
            { num: 4, title: 'Ước tính thời gian & chi phí' },
            { num: 5, title: 'Hoàn tất lịch trình' },
          ].map((s) => {
            const done = currentStep > s.num || (s.num === 5 && currentStep === 5);
            const active = currentStep === s.num && s.num !== 5;
            const pending = currentStep < s.num;

            return (
              <View key={s.num} style={[styles.stepRow, pending && { opacity: 0.4 }]}>
                {done ? (
                  <View style={styles.circleDone}>
                    <Check size={14} color={Colors.white} strokeWidth={3} />
                  </View>
                ) : active ? (
                  <View style={styles.circleActive}>
                    <Text style={styles.circleActiveText}>{s.num}</Text>
                  </View>
                ) : (
                  <View style={styles.circlePending}>
                    <Text style={styles.circlePendingText}>{s.num}</Text>
                  </View>
                )}

                <View style={styles.stepCopyRow}>
                  <Text
                    style={[
                      styles.stepTitle,
                      done || active ? styles.stepTitleActive : styles.stepTitleMuted,
                    ]}
                  >
                    {s.title}
                  </Text>
                  {done && (
                    <Text style={styles.statusDone}>
                      {s.num === 5 ? 'Xong!' : 'Hoàn tất'}
                    </Text>
                  )}
                  {active && (
                    <View style={styles.processingRow}>
                      <View style={styles.stepDot} />
                      <Text style={styles.statusProcessing}>Đang xử lý</Text>
                    </View>
                  )}
                </View>
              </View>
            );
          })}
        </View>

        <TouchableOpacity
          style={styles.ctaBtn}
          onPress={completeGeneration}
          activeOpacity={0.88}
        >
          <Text style={styles.ctaText}>Xem & Duyệt lịch trình ngay →</Text>
        </TouchableOpacity>
        <Text style={styles.footnote}>
          Bản xem trước dùng dữ liệu mẫu · tự động chuyển khi hoàn tất
        </Text>
      </ScrollView>

      {/* Cancel Dialog */}
      <Modal
        visible={showCancelDialog}
        transparent
        animationType="fade"
        onRequestClose={() => setShowCancelDialog(false)}
      >
        <Pressable
          style={styles.modalBackdrop}
          onPress={() => setShowCancelDialog(false)}
        >
          <Pressable style={styles.modalCard} onPress={(e) => e.stopPropagation()}>
            <View style={styles.modalQuestionBadge}>
              <Text style={styles.modalQuestionText}>?</Text>
            </View>
            <Text style={styles.modalTitle}>Hủy tạo lịch trình?</Text>
            <Text style={styles.modalSub}>
              Quá trình phân tích và tối ưu tuyến đường sẽ dừng lại. Bạn có thể tạo lại bất cứ lúc nào.
            </Text>
            <TouchableOpacity
              style={styles.modalKeepBtn}
              onPress={() => setShowCancelDialog(false)}
            >
              <Text style={styles.modalKeepText}>Tiếp tục đợi</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.modalCancelBtn}
              onPress={() => {
                setShowCancelDialog(false);
                navigation.goBack();
              }}
            >
              <Text style={styles.modalCancelText}>Hủy tạo</Text>
            </TouchableOpacity>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#FCFDFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 12,
    backgroundColor: 'rgba(255,255,255,0.92)',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(10,22,128,0.1)',
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    flex: 1,
    marginLeft: 8,
    fontSize: 17,
    fontWeight: '700',
    color: '#0F2C59',
  },
  appIcon: {
    width: 32,
    height: 32,
    borderRadius: 10,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 32,
    gap: 16,
  },
  spinnerStage: {
    alignItems: 'center',
  },
  spinnerWrap: {
    width: 96,
    height: 96,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  activityRing: {
    position: 'absolute',
    transform: [{ scale: 1.5 }],
  },
  mascotCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(251,237,176,0.75)',
    borderWidth: 1,
    borderColor: 'rgba(241,185,76,0.45)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mascotImg: {
    width: 44,
    height: 44,
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0F2C59',
    textAlign: 'center',
  },
  sub: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 5,
    textAlign: 'center',
  },
  stepBadge: {
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(251,237,176,0.7)',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
  },
  stepDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#F1B94C',
  },
  stepBadgeText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#0F2C59',
  },
  stepsCard: {
    backgroundColor: Colors.white,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    position: 'relative',
    gap: 10,
  },
  timelineTrack: {
    position: 'absolute',
    left: 31,
    top: 30,
    bottom: 30,
    width: 2,
    backgroundColor: '#E2E8F0',
  },
  timelineFill: {
    width: '100%',
    backgroundColor: '#0F2C59',
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 4,
  },
  circleDone: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#0F2C59',
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleActive: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FBEDB0',
    borderWidth: 2,
    borderColor: '#F1B94C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleActiveText: {
    fontSize: 13,
    fontWeight: '800',
    color: '#0F2C59',
  },
  circlePending: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  circlePendingText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#94A3B8',
  },
  stepCopyRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  stepTitle: {
    fontSize: 13.5,
    flex: 1,
  },
  stepTitleActive: {
    fontWeight: '700',
    color: '#0F2C59',
  },
  stepTitleMuted: {
    color: '#64748B',
  },
  statusDone: {
    fontSize: 11,
    color: 'rgba(10,22,128,0.65)',
    fontWeight: '600',
  },
  processingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  statusProcessing: {
    fontSize: 11,
    fontWeight: '700',
    color: '#0F2C59',
  },
  ctaBtn: {
    height: 48,
    borderRadius: 14,
    backgroundColor: '#0F2C59',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaText: {
    color: Colors.white,
    fontSize: 14.5,
    fontWeight: '700',
  },
  footnote: {
    fontSize: 11.5,
    color: '#94A3B8',
    textAlign: 'center',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  modalCard: {
    width: '100%',
    maxWidth: 340,
    backgroundColor: Colors.white,
    borderRadius: 28,
    padding: 24,
    alignItems: 'center',
    gap: 10,
  },
  modalQuestionBadge: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FBEDB0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalQuestionText: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0F2C59',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0F2C59',
  },
  modalSub: {
    fontSize: 13,
    color: '#475569',
    textAlign: 'center',
    lineHeight: 19,
    marginBottom: 8,
  },
  modalKeepBtn: {
    width: '100%',
    height: 44,
    borderRadius: 16,
    backgroundColor: '#0F2C59',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalKeepText: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: '700',
  },
  modalCancelBtn: {
    width: '100%',
    height: 44,
    borderRadius: 16,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalCancelText: {
    color: '#E11D48',
    fontSize: 14,
    fontWeight: '600',
  },
});
