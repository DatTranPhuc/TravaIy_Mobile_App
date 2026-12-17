import React from 'react';
import {
  Image,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Building2,
  CalendarPlus,
  ChevronRight,
  Sparkles,
  X,
} from 'lucide-react-native';
import { LocalImages } from '../assets/images';
import { useTravel } from '../features/travel/TravelContext';
import type { RootStackParamList } from '../navigation/types';
import { Colors } from '../theme/colors';

type CreateTarget = keyof Pick<RootStackParamList, 'WizardDestination' | 'Stays'>;

interface CreateTripSheetProps {
  visible: boolean;
  onClose: () => void;
  onNavigate: (screen: CreateTarget) => void;
}

/**
 * Bottom sheet launched from the "+" button in the floating tab bar.
 * Mirrors the "Tạo mới với TravAIy" modal in the web prototype.
 */
export const CreateTripSheet: React.FC<CreateTripSheetProps> = ({
  visible,
  onClose,
  onNavigate,
}) => {
  const insets = useSafeAreaInsets();
  const { setWizardData } = useTravel();

  const handleStartWizard = (mode: 'ai' | 'manual') => {
    setWizardData((prev) => ({ ...prev, planningMode: mode }));
    onClose();
    onNavigate('WizardDestination');
  };

  const handleOpenStays = () => {
    onClose();
    onNavigate('Stays');
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable
          style={[styles.sheet, { paddingBottom: Math.max(insets.bottom, 16) + 12 }]}
          onPress={(e) => e.stopPropagation()}
        >
          <View style={styles.handle} />

          <View style={styles.header}>
            <View style={styles.titleRow}>
              <Image
                source={LocalImages.lumiWave}
                style={styles.mascot}
                resizeMode="contain"
              />
              <View>
                <Text style={styles.eyebrow}>TRỢ LÝ DU LỊCH LUMI</Text>
                <Text style={styles.title}>Tạo mới với TravAIy</Text>
              </View>
            </View>
            <TouchableOpacity
              style={styles.closeBtn}
              onPress={onClose}
              activeOpacity={0.8}
            >
              <X size={18} color={Colors.textSecondary} />
            </TouchableOpacity>
          </View>

          <View style={styles.options}>
            <TouchableOpacity
              style={[styles.optionCard, styles.optionPrimary]}
              onPress={() => handleStartWizard('ai')}
              activeOpacity={0.88}
            >
              <View style={[styles.iconWrap, styles.iconWrapPrimary]}>
                <Sparkles size={20} color={Colors.secondary} />
              </View>
              <View style={styles.optionBody}>
                <View style={styles.optionTitleRow}>
                  <Text style={styles.optionTitlePrimary}>Lên lịch trình bằng AI</Text>
                  <View style={styles.recommendPill}>
                    <Text style={styles.recommendText}>Đề xuất</Text>
                  </View>
                </View>
                <Text style={styles.optionSubPrimary}>
                  Chọn điểm đến, ngân sách & sở thích để Lumi thiết kế hành trình tối ưu
                </Text>
              </View>
              <ChevronRight size={18} color="#FBBF24" />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.optionCard}
              onPress={() => handleStartWizard('manual')}
              activeOpacity={0.85}
            >
              <View style={[styles.iconWrap, { backgroundColor: Colors.primaryLight }]}>
                <CalendarPlus size={20} color={Colors.primary} />
              </View>
              <View style={styles.optionBody}>
                <Text style={styles.optionTitle}>Tự lên lịch trình thủ công</Text>
                <Text style={styles.optionSub}>
                  Tự chọn điểm tham quan, khung giờ và sắp xếp ngày đi theo ý bạn
                </Text>
              </View>
              <ChevronRight size={18} color={Colors.secondary} />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.optionCard}
              onPress={handleOpenStays}
              activeOpacity={0.85}
            >
              <View style={[styles.iconWrap, { backgroundColor: Colors.amberSoft }]}>
                <Building2 size={20} color={Colors.secondary} />
              </View>
              <View style={styles.optionBody}>
                <Text style={styles.optionTitle}>Tìm chỗ ở cho chuyến đi</Text>
                <Text style={styles.optionSub}>
                  Khám phá khách sạn, homestay & resort hợp ngân sách
                </Text>
              </View>
              <ChevronRight size={18} color={Colors.secondary} />
            </TouchableOpacity>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(7, 21, 51, 0.48)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: Colors.card,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 20,
    paddingTop: 10,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: -8 },
    shadowOpacity: 0.14,
    shadowRadius: 20,
    elevation: 16,
  },
  handle: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.border,
    marginBottom: 14,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  mascot: {
    width: 40,
    height: 40,
  },
  eyebrow: {
    fontSize: 10,
    fontWeight: '800',
    color: Colors.secondary,
    letterSpacing: 0.8,
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.primary,
    marginTop: 1,
  },
  closeBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: Colors.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  options: {
    gap: 10,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: Colors.surfaceMuted,
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  optionPrimary: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  iconWrap: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrapPrimary: {
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
  },
  optionBody: {
    flex: 1,
  },
  optionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 2,
  },
  optionTitlePrimary: {
    fontSize: 14.5,
    fontWeight: '800',
    color: Colors.white,
  },
  optionSubPrimary: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.78)',
    lineHeight: 17,
  },
  recommendPill: {
    backgroundColor: 'rgba(245, 158, 11, 0.22)',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999,
  },
  recommendText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#FBBF24',
  },
  optionTitle: {
    fontSize: 14.5,
    fontWeight: '800',
    color: Colors.text,
    marginBottom: 2,
  },
  optionSub: {
    fontSize: 12,
    color: Colors.textSecondary,
    lineHeight: 17,
  },
});
