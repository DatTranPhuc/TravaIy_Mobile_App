import React, { useState } from 'react';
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
  Calendar,
  Pencil,
  Plus,
  Users,
  X,
} from 'lucide-react-native';
import { LocalImages } from '../../assets/images';
import { AppBackground } from '../../components/AppBackground';
import { useTravel } from '../../features/travel/TravelContext';
import { Colors } from '../../theme/colors';
import { resolveImageSource } from '../../theme/imageHelper';

type TripFilter = 'all' | 'upcoming' | 'ongoing' | 'done';

const STATUS_FILTERS: { id: TripFilter; label: string }[] = [
  { id: 'all', label: 'Tất cả' },
  { id: 'upcoming', label: 'Sắp đi' },
  { id: 'ongoing', label: 'Đang đi' },
  { id: 'done', label: 'Đã kết thúc' },
];

export const TripsScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { plan, wizardData, setWizardData } = useTravel();
  const [statusFilter, setStatusFilter] = useState<TripFilter>('all');
  const [inviteModalVisible, setInviteModalVisible] = useState(false);
  const [inviteInput, setInviteInput] = useState('');

  const handleJoinGroup = () => {
    const code = inviteInput.trim().toUpperCase();
    if (!code) {
      Alert.alert('Chưa nhập mã', 'Vui lòng nhập mã mời nhóm (ví dụ: TRAV123).');
      return;
    }
    setWizardData((prev) => ({ ...prev, inviteCode: code }));
    setInviteModalVisible(false);
    setInviteInput('');
    navigation.navigate('GroupSpace');
  };

  const handleStartManual = () => {
    setWizardData((prev) => ({ ...prev, planningMode: 'manual' }));
    navigation.navigate('WizardDestination');
  };

  return (
    <AppBackground>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View style={[styles.header, { paddingTop: Math.max(insets.top, 10) + 6 }]}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.navigate('HomeTab')}
          activeOpacity={0.8}
        >
          <ArrowLeft size={20} color={Colors.primary} />
        </TouchableOpacity>
        <Text style={styles.title}>Chuyến đi của tôi</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Dual CTAs */}
        <View style={styles.ctaRow}>
          <TouchableOpacity
            style={styles.primaryCta}
            onPress={() => navigation.navigate('WizardDestination')}
            activeOpacity={0.88}
          >
            <Plus size={17} color={Colors.white} />
            <Text style={styles.primaryCtaText}>Tạo chuyến mới</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryCta}
            onPress={() => setInviteModalVisible(true)}
            activeOpacity={0.85}
          >
            <Users size={16} color={Colors.primary} />
            <Text style={styles.secondaryCtaText}>Nhập mã nhóm</Text>
          </TouchableOpacity>
        </View>

        {/* Draft & Manual Banners */}
        {wizardData.destination ? (
          <TouchableOpacity
            style={styles.draftBanner}
            onPress={() => navigation.navigate('WizardSummary')}
            activeOpacity={0.85}
          >
            <View style={styles.draftInfo}>
              <Text style={styles.draftEyebrow}>BẢN NHÁP</Text>
              <Text style={styles.draftTitle} numberOfLines={1}>
                {wizardData.destination} · {wizardData.durationText || '3 ngày 2 đêm'}
              </Text>
            </View>
            <ArrowUpRight size={18} color={Colors.secondary} />
          </TouchableOpacity>
        ) : null}

        <TouchableOpacity
          style={styles.manualBanner}
          onPress={handleStartManual}
          activeOpacity={0.85}
        >
          <Pencil size={15} color={Colors.warning} />
          <Text style={styles.manualText}>Tự lên lịch từ trang trống</Text>
          <ArrowUpRight size={17} color={Colors.warning} />
        </TouchableOpacity>

        {/* Status Filter Pills */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterRow}
        >
          {STATUS_FILTERS.map((f) => {
            const isActive = statusFilter === f.id;
            return (
              <TouchableOpacity
                key={f.id}
                style={[styles.filterPill, isActive && styles.filterPillActive]}
                onPress={() => setStatusFilter(f.id)}
                activeOpacity={0.85}
              >
                <Text
                  style={[styles.filterPillText, isActive && styles.filterPillTextActive]}
                >
                  {f.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Active Trip Hero Card */}
        {plan && (statusFilter === 'all' || statusFilter === 'upcoming') ? (
          <TouchableOpacity
            style={styles.tripCard}
            onPress={() => navigation.navigate('TripOverview')}
            activeOpacity={0.9}
          >
            <View style={styles.tripCoverWrap}>
              <Image
                source={resolveImageSource(plan.coverImage)}
                style={styles.tripCoverImg}
                resizeMode="cover"
              />
              <Svg style={StyleSheet.absoluteFill} width="100%" height="100%">
                <Defs>
                  <SvgLinearGradient id="tripCardGrad" x1="0" y1="0" x2="0" y2="1">
                    <Stop offset="0" stopColor={Colors.primaryDark} stopOpacity="0.1" />
                    <Stop offset="1" stopColor={Colors.primaryDark} stopOpacity="0.82" />
                  </SvgLinearGradient>
                </Defs>
                <Rect width="100%" height="100%" fill="url(#tripCardGrad)" />
              </Svg>

              <View style={styles.coverTopRow}>
                <View style={styles.statusBadge}>
                  <Text style={styles.statusBadgeText}>Sắp đi</Text>
                </View>
                <View style={styles.daysBadge}>
                  <Text style={styles.daysBadgeText}>{plan.days} ngày</Text>
                </View>
              </View>

              <Text style={styles.coverDestTitle}>{plan.destination}</Text>
            </View>

            <View style={styles.tripFooter}>
              <View style={styles.metaRow}>
                <Calendar size={14} color={Colors.secondary} />
                <Text style={styles.metaText}>{plan.dates}</Text>
                <Text style={styles.metaDot}>·</Text>
                <Text style={styles.metaCost}>{plan.estimatedCostPerPerson}</Text>
              </View>
              <ArrowUpRight size={18} color={Colors.primary} />
            </View>
          </TouchableOpacity>
        ) : (
          <View style={styles.emptyBox}>
            <Image
              source={LocalImages.mascotSuitcase}
              style={styles.emptyMascot}
              resizeMode="contain"
            />
            <Text style={styles.emptyTitle}>Chưa có chuyến đi ở mục này</Text>
            <Text style={styles.emptySub}>
              Tạo chuyến đi mới cùng Bé Sao Lumi để bắt đầu lên lịch trình nhé!
            </Text>
          </View>
        )}
      </ScrollView>

      {/* Group Invite Code Modal */}
      <Modal
        visible={inviteModalVisible}
        transparent
        animationType="fade"
        statusBarTranslucent
        onRequestClose={() => setInviteModalVisible(false)}
      >
        <Pressable style={styles.modalBackdrop} onPress={() => setInviteModalVisible(false)}>
          <Pressable style={styles.modalCard} onPress={(e) => e.stopPropagation()}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Tham gia chuyến đi nhóm</Text>
              <TouchableOpacity onPress={() => setInviteModalVisible(false)}>
                <X size={18} color={Colors.textSecondary} />
              </TouchableOpacity>
            </View>
            <Text style={styles.modalSub}>
              Nhập mã mời từ bạn bè để xem chung lịch trình và chia chi phí.
            </Text>
            <TextInput
              style={styles.modalInput}
              placeholder="Ví dụ: TRAV123"
              placeholderTextColor={Colors.textSecondary}
              value={inviteInput}
              onChangeText={setInviteInput}
              autoCapitalize="characters"
            />
            <TouchableOpacity style={styles.modalSubmitBtn} onPress={handleJoinGroup}>
              <Text style={styles.modalSubmitText}>Vào không gian nhóm</Text>
            </TouchableOpacity>
          </Pressable>
        </Pressable>
      </Modal>
    </AppBackground>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingBottom: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.94)',
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderSoft,
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: Colors.surfaceMuted,
    borderWidth: 1,
    borderColor: Colors.borderSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 19,
    fontWeight: '800',
    color: Colors.primary,
    letterSpacing: -0.4,
  },
  headerSpacer: {
    width: 38,
  },
  content: {
    padding: 18,
    gap: 12,
    paddingBottom: 120,
  },
  ctaRow: {
    flexDirection: 'row',
    gap: 10,
  },
  primaryCta: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: Colors.primary,
    paddingVertical: 13,
    borderRadius: 999,
  },
  primaryCtaText: {
    color: Colors.white,
    fontSize: 13.5,
    fontWeight: '800',
  },
  secondaryCta: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: Colors.card,
    paddingVertical: 13,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  secondaryCtaText: {
    color: Colors.primary,
    fontSize: 13.5,
    fontWeight: '700',
  },
  draftBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.card,
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: Colors.border,
  },
  draftInfo: {
    flex: 1,
    gap: 2,
  },
  draftEyebrow: {
    fontSize: 9.5,
    fontWeight: '800',
    color: Colors.textSecondary,
    letterSpacing: 0.8,
  },
  draftTitle: {
    fontSize: 13.5,
    fontWeight: '800',
    color: Colors.primary,
  },
  manualBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Colors.creamBg,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: Colors.creamBorder,
  },
  manualText: {
    flex: 1,
    fontSize: 13,
    fontWeight: '700',
    color: Colors.warning,
  },
  filterRow: {
    gap: 8,
    paddingVertical: 2,
  },
  filterPill: {
    backgroundColor: Colors.card,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  filterPillActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  filterPillText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: Colors.textSecondary,
  },
  filterPillTextActive: {
    color: Colors.white,
  },
  tripCard: {
    backgroundColor: Colors.card,
    borderRadius: 22,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.border,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 3,
  },
  tripCoverWrap: {
    height: 174,
    position: 'relative',
    justifyContent: 'space-between',
    padding: 14,
    backgroundColor: Colors.primaryDark,
  },
  tripCoverImg: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
  },
  coverTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusBadge: {
    backgroundColor: Colors.mintSoft,
    borderWidth: 1,
    borderColor: Colors.successBorder,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  statusBadgeText: {
    fontSize: 11,
    fontWeight: '800',
    color: Colors.success,
  },
  daysBadge: {
    backgroundColor: 'rgba(15, 44, 89, 0.72)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  daysBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.white,
  },
  coverDestTitle: {
    fontSize: 24,
    fontWeight: '900',
    color: Colors.white,
    letterSpacing: -0.5,
  },
  tripFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metaText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: Colors.primary,
  },
  metaDot: {
    color: Colors.textSecondary,
  },
  metaCost: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  emptyBox: {
    backgroundColor: Colors.card,
    borderRadius: 22,
    padding: 28,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  emptyMascot: {
    width: 78,
    height: 78,
    marginBottom: 10,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.primary,
    marginBottom: 4,
  },
  emptySub: {
    fontSize: 12.5,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 18,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(8, 27, 56, 0.5)',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  modalCard: {
    backgroundColor: Colors.card,
    borderRadius: 24,
    padding: 20,
    gap: 12,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: Colors.primary,
  },
  modalSub: {
    fontSize: 12.5,
    color: Colors.textSecondary,
    lineHeight: 18,
  },
  modalInput: {
    backgroundColor: Colors.surfaceMuted,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    fontWeight: '700',
    color: Colors.primary,
  },
  modalSubmitBtn: {
    backgroundColor: Colors.primary,
    borderRadius: 999,
    paddingVertical: 13,
    alignItems: 'center',
  },
  modalSubmitText: {
    color: Colors.white,
    fontSize: 13.5,
    fontWeight: '800',
  },
});
