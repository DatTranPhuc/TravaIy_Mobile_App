import React from 'react';
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Calendar,
  ChevronRight,
  Hotel,
  Sparkles,
  X,
} from 'lucide-react-native';
import { useTravel } from '../features/travel/TravelContext';
import type { RootStackParamList } from '../navigation/types';
import { Colors } from '../theme/colors';

type CreateTarget = keyof Pick<
  RootStackParamList,
  'WizardDestination' | 'Stays'
>;

interface CreateTripSheetProps {
  visible: boolean;
  onClose: () => void;
  onNavigate: (screen: CreateTarget) => void;
}

export const CreateTripSheet: React.FC<CreateTripSheetProps> = ({
  visible,
  onClose,
  onNavigate,
}) => {
  const insets = useSafeAreaInsets();
  const { setWizardData } = useTravel();

  const handleStartAI = () => {
    setWizardData((prev) => ({ ...prev, planningMode: 'ai' }));
    onClose();
    onNavigate('WizardDestination');
  };

  const handleStartManual = () => {
    setWizardData((prev) => ({ ...prev, planningMode: 'manual' }));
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
              <View style={styles.sparkleBadge}>
                <Sparkles size={18} color="#D97706" />
              </View>
              <View>
                <Text style={styles.title}>Tạo mới với TravAIy</Text>
                <Text style={styles.sub}>
                  Lên kế hoạch du lịch TP.HCM & Vũng Tàu
                </Text>
              </View>
            </View>
            <TouchableOpacity
              style={styles.closeBtn}
              onPress={onClose}
              activeOpacity={0.8}
              accessibilityLabel="Đóng"
            >
              <X size={16} color="#64748B" />
            </TouchableOpacity>
          </View>

          <View style={styles.options}>
            <TouchableOpacity
              style={[styles.optionCard, styles.optionPrimary]}
              onPress={handleStartAI}
              activeOpacity={0.88}
            >
              <View style={[styles.iconWrap, styles.iconWrapPrimary]}>
                <Sparkles size={20} color="#FFA62B" />
              </View>
              <View style={styles.optionBody}>
                <View style={styles.optionTitleRow}>
                  <Text style={styles.optionTitlePrimary}>Lập lịch trình bằng AI</Text>
                  <View style={styles.recommendPill}>
                    <Text style={styles.recommendText}>Gợi ý</Text>
                  </View>
                </View>
                <Text style={styles.optionSubPrimary} numberOfLines={2}>
                  Lumi tự động tối ưu lộ trình, gợi ý khách sạn, quán ăn & điểm check-in phù hợp nhất
                </Text>
              </View>
              <ChevronRight size={18} color="rgba(255,255,255,0.8)" />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.optionCard}
              onPress={handleStartManual}
              activeOpacity={0.85}
            >
              <View style={[styles.iconWrap, { backgroundColor: '#EFF6FF' }]}>
                <Calendar size={20} color="#2563EB" />
              </View>
              <View style={styles.optionBody}>
                <Text style={styles.optionTitle}>Lên lịch trình thủ công</Text>
                <Text style={styles.optionSub}>
                  Tự do chọn các điểm đến, tự xếp ngày và quản lý thời gian theo ý bạn
                </Text>
              </View>
              <ChevronRight size={18} color="#94A3B8" />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.optionCard}
              onPress={handleOpenStays}
              activeOpacity={0.85}
            >
              <View style={[styles.iconWrap, { backgroundColor: '#ECFDF5' }]}>
                <Hotel size={20} color="#059669" />
              </View>
              <View style={styles.optionBody}>
                <Text style={styles.optionTitle}>Tìm chỗ ở & khách sạn</Text>
                <Text style={styles.optionSub}>
                  Tham khảo resort, homestay, khách sạn đẹp tại TP.HCM và Vũng Tàu
                </Text>
              </View>
              <ChevronRight size={18} color="#94A3B8" />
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
    backgroundColor: 'rgba(10, 22, 128, 0.28)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: Colors.white,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 18,
    paddingTop: 10,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: -8 },
    shadowOpacity: 0.14,
    shadowRadius: 20,
    elevation: 16,
  },
  handle: {
    alignSelf: 'center',
    width: 44,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#E2E8F0',
    marginBottom: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 12,
    marginBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  sparkleBadge: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#FEF3C7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F2C59',
  },
  sub: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 1,
  },
  closeBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  options: {
    gap: 12,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: 16,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  optionPrimary: {
    backgroundColor: '#0F2C59',
    borderColor: '#0F2C59',
    shadowColor: '#0F2C59',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 4,
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrapPrimary: {
    backgroundColor: 'rgba(255,255,255,0.15)',
  },
  optionBody: {
    flex: 1,
  },
  optionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  optionTitlePrimary: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.white,
  },
  recommendPill: {
    backgroundColor: '#FFA62B',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  recommendText: {
    fontSize: 9,
    fontWeight: '800',
    color: '#0F2C59',
    textTransform: 'uppercase',
  },
  optionSubPrimary: {
    fontSize: 11,
    color: 'rgba(219,234,254,0.9)',
    marginTop: 3,
    lineHeight: 16,
  },
  optionTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#1E293B',
  },
  optionSub: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 3,
    lineHeight: 16,
  },
});
