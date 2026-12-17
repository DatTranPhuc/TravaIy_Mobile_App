import React, { useState } from 'react';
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
  Bell,
  Bookmark,
  ChevronRight,
  Compass,
  Globe,
  Languages,
  LogOut,
  Pencil,
  Sparkles,
} from 'lucide-react-native';
import { LocalImages } from '../../assets/images';
import { AppBackground } from '../../components/AppBackground';
import { useTravel } from '../../features/travel/TravelContext';
import { authService } from '../../services';
import { Colors } from '../../theme/colors';

export const ProfileScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { userName, setUserName, preferences, plan, trips } = useTravel();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [dnaExpanded, setDnaExpanded] = useState(false);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [nameDraft, setNameDraft] = useState(userName);

  const handleSaveName = () => {
    if (nameDraft.trim()) {
      setUserName(nameDraft.trim());
    }
    setEditModalVisible(false);
  };

  const handleLogout = async () => {
    await authService.logout();
    navigation.replace('Welcome');
  };

  return (
    <AppBackground>
      <StatusBar barStyle="dark-content" />

      <View style={[styles.header, { paddingTop: Math.max(insets.top, 10) + 6 }]}>
        <Text style={styles.headerTitle}>Tài khoản</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* User Profile Hero */}
        <View style={styles.userCard}>
          <View style={styles.avatarWrapper}>
            <View style={styles.avatarCircle}>
              <Text style={styles.avatarLetter}>
                {userName ? userName.charAt(0).toUpperCase() : 'H'}
              </Text>
            </View>
            <View style={styles.starBadge}>
              <Text style={styles.starText}>★</Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.nameEditRow}
            onPress={() => {
              setNameDraft(userName);
              setEditModalVisible(true);
            }}
            activeOpacity={0.75}
          >
            <Text style={styles.userName}>{userName || 'Hoàng Nam'}</Text>
            <Pencil size={14} color={Colors.secondary} />
          </TouchableOpacity>
          <Text style={styles.userBadge}>
            Thành viên khám phá cao cấp • Gen Z Explorer
          </Text>

          {/* 4-Column Stats */}
          <View style={styles.statsRow}>
            <TouchableOpacity
              style={styles.statCol}
              onPress={() => navigation.navigate('TripsTab')}
            >
              <Text style={styles.statNumber}>{trips.length || 1}</Text>
              <Text style={styles.statLabel}>Chuyến đi</Text>
            </TouchableOpacity>

            <View style={styles.statDivider} />

            <TouchableOpacity
              style={styles.statCol}
              onPress={() => navigation.navigate('Wishlist')}
            >
              <Text style={styles.statNumber}>32</Text>
              <Text style={styles.statLabel}>Đã lưu</Text>
            </TouchableOpacity>

            <View style={styles.statDivider} />

            <TouchableOpacity
              style={styles.statCol}
              onPress={() => navigation.navigate('Wishlist')}
            >
              <Text style={styles.statNumber}>4</Text>
              <Text style={styles.statLabel}>Bộ sưu tập</Text>
            </TouchableOpacity>

            <View style={styles.statDivider} />

            <View style={styles.statCol}>
              <Text style={styles.statNumber}>12</Text>
              <Text style={styles.statLabel}>Đánh giá</Text>
            </View>
          </View>
        </View>

        {/* Travel DNA Card */}
        <View style={styles.dnaCard}>
          <View style={styles.dnaHeader}>
            <View style={styles.dnaTitleRow}>
              <Compass size={18} color={Colors.primary} />
              <Text style={styles.dnaTitle}>DNA Du lịch cá nhân</Text>
            </View>
            <TouchableOpacity onPress={() => navigation.navigate('Onboarding')}>
              <Text style={styles.dnaEditBtn}>Chỉnh sửa</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.dnaPillsRow}>
            <View style={styles.dnaMainPill}>
              <Text style={styles.dnaMainPillText}>
                {preferences.travelStyle || 'Cân bằng'}
              </Text>
            </View>
            <Text style={styles.dnaTimeText}>
              {preferences.timeOfDay.join(' · ') || 'Buổi sáng · Buổi chiều'}
            </Text>
          </View>

          <View style={styles.dnaTagsRow}>
            {preferences.interests.map((interest) => (
              <View key={interest} style={styles.dnaTag}>
                <Text style={styles.dnaTagText}>{interest}</Text>
              </View>
            ))}
          </View>

          {dnaExpanded && (
            <View style={styles.dnaExpandedBox}>
              <Text style={styles.dnaExpandedLabel}>Ưu tiên hàng đầu:</Text>
              <Text style={styles.dnaExpandedText}>
                {preferences.priorities.join(' · ')}
              </Text>
            </View>
          )}

          <TouchableOpacity
            onPress={() => setDnaExpanded((prev) => !prev)}
            activeOpacity={0.75}
          >
            <Text style={styles.dnaToggleText}>
              {dnaExpanded ? 'Thu gọn DNA du lịch' : 'Xem thêm DNA du lịch ›'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Past Trips */}
        <View style={styles.sectionWrap}>
          <View style={styles.sectionTitleRow}>
            <Text style={styles.sectionTitle}>Những chuyến đã đi</Text>
            <TouchableOpacity onPress={() => navigation.navigate('TripsTab')}>
              <Text style={styles.sectionLink}>Chuyến đi của tôi ›</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.pastTripsGrid}>
            <TouchableOpacity
              style={styles.pastTripCard}
              onPress={() => navigation.navigate('JournalAlbum')}
              activeOpacity={0.86}
            >
              <Image source={LocalImages.dalatCabin} style={styles.pastTripImg} />
              <View style={styles.pastTripTag}>
                <Text style={styles.pastTripTagText}>Chuyến mẫu</Text>
              </View>
              <View style={styles.pastTripInfo}>
                <Text style={styles.pastTripName}>Đà Lạt</Text>
                <Text style={styles.pastTripLength}>3 ngày 2 đêm</Text>
                <Text style={styles.pastTripActionText}>Xem kỷ niệm ›</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.pastTripCard}
              onPress={() => navigation.navigate('JournalAlbum')}
              activeOpacity={0.86}
            >
              <Image source={LocalImages.beach} style={styles.pastTripImg} />
              <View style={styles.pastTripTag}>
                <Text style={styles.pastTripTagText}>Chuyến mẫu</Text>
              </View>
              <View style={styles.pastTripInfo}>
                <Text style={styles.pastTripName}>Phú Quốc</Text>
                <Text style={styles.pastTripLength}>4 ngày 3 đêm</Text>
                <Text style={styles.pastTripActionText}>Xem kỷ niệm ›</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* AI Quota & Plan Card */}
        <TouchableOpacity
          style={styles.planCard}
          onPress={() => navigation.navigate('TripSubscription')}
          activeOpacity={0.85}
        >
          <View style={styles.planIconWrapper}>
            <Sparkles size={20} color={Colors.secondary} />
          </View>
          <View style={styles.planTextWrapper}>
            <View style={styles.planHeaderRow}>
              <Text style={styles.planTitle}>Gói chuyến đi</Text>
              <Text style={styles.quotaText}>0/3 lượt AI đã dùng</Text>
            </View>
            <View style={styles.quotaTrack}>
              <View style={styles.quotaFill} />
            </View>
            <Text style={styles.planSub}>
              {plan ? plan.destination : 'Việt Nam'} · Nâng cấp để mở khóa AI không giới hạn
            </Text>
          </View>
          <ChevronRight size={18} color={Colors.secondary} />
        </TouchableOpacity>

        {/* Settings Menu */}
        <View style={styles.menuCard}>
          <TouchableOpacity
            style={styles.menuRow}
            onPress={() => navigation.navigate('CommunityFeed')}
            activeOpacity={0.75}
          >
            <View style={[styles.menuIconCircle, { backgroundColor: Colors.primaryLight }]}>
              <Globe size={18} color={Colors.primary} />
            </View>
            <View style={styles.menuTextWrap}>
              <Text style={styles.menuTitle}>Cộng đồng TravAIy</Text>
              <Text style={styles.menuSub}>Bảng tin chia sẻ lịch trình & kinh nghiệm</Text>
            </View>
            <ChevronRight size={16} color={Colors.textSecondary} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuRow}
            onPress={() => navigation.navigate('Wishlist')}
            activeOpacity={0.75}
          >
            <View style={[styles.menuIconCircle, { backgroundColor: Colors.amberSoft }]}>
              <Bookmark size={18} color={Colors.secondary} />
            </View>
            <View style={styles.menuTextWrap}>
              <Text style={styles.menuTitle}>Mục đã lưu & Bộ sưu tập</Text>
              <Text style={styles.menuSub}>Bài viết, quán ăn và địa điểm check-in</Text>
            </View>
            <ChevronRight size={16} color={Colors.textSecondary} />
          </TouchableOpacity>

          <View style={styles.menuRow}>
            <View style={[styles.menuIconCircle, { backgroundColor: Colors.mintSoft }]}>
              <Bell size={18} color={Colors.success} />
            </View>
            <View style={styles.menuTextWrap}>
              <Text style={styles.menuTitle}>Thông báo chuyến đi</Text>
              <Text style={styles.menuSub}>Cập nhật thời tiết và thời gian thực</Text>
            </View>
            <Switch
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
              trackColor={{ false: Colors.borderSoft, true: Colors.primary }}
              thumbColor={Colors.white}
            />
          </View>

          <View style={styles.menuRow}>
            <View style={[styles.menuIconCircle, { backgroundColor: Colors.indigoSoft }]}>
              <Languages size={18} color={Colors.primary} />
            </View>
            <View style={styles.menuTextWrap}>
              <Text style={styles.menuTitle}>Ngôn ngữ</Text>
              <Text style={styles.menuSub}>Tiếng Việt</Text>
            </View>
          </View>

          <TouchableOpacity
            style={[styles.menuRow, styles.menuRowLast]}
            onPress={handleLogout}
            activeOpacity={0.75}
          >
            <View style={[styles.menuIconCircle, { backgroundColor: Colors.roseSoft }]}>
              <LogOut size={18} color={Colors.danger} />
            </View>
            <View style={styles.menuTextWrap}>
              <Text style={[styles.menuTitle, { color: Colors.danger }]}>Đăng xuất</Text>
              <Text style={styles.menuSub}>Quay lại màn hình chào mừng</Text>
            </View>
            <ChevronRight size={16} color={Colors.textSecondary} />
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Edit Name Modal */}
      <Modal
        visible={editModalVisible}
        transparent
        animationType="fade"
        statusBarTranslucent
        onRequestClose={() => setEditModalVisible(false)}
      >
        <Pressable style={styles.modalBackdrop} onPress={() => setEditModalVisible(false)}>
          <Pressable style={styles.modalCard} onPress={(e) => e.stopPropagation()}>
            <Text style={styles.modalTitle}>Đổi tên hiển thị</Text>
            <TextInput
              style={styles.modalInput}
              value={nameDraft}
              onChangeText={setNameDraft}
              placeholder="Nhập tên của bạn"
              placeholderTextColor={Colors.textSecondary}
            />
            <View style={styles.modalBtns}>
              <TouchableOpacity
                style={styles.modalCancelBtn}
                onPress={() => setEditModalVisible(false)}
              >
                <Text style={styles.modalCancelText}>Hủy</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.modalSaveBtn} onPress={handleSaveName}>
                <Text style={styles.modalSaveText}>Lưu</Text>
              </TouchableOpacity>
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </AppBackground>
  );
};

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 18,
    paddingBottom: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.94)',
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderSoft,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.primary,
    letterSpacing: -0.5,
  },
  scrollContent: {
    padding: 18,
    gap: 14,
    paddingBottom: 120,
  },
  userCard: {
    backgroundColor: Colors.card,
    borderRadius: 22,
    paddingVertical: 20,
    paddingHorizontal: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  avatarWrapper: {
    position: 'relative',
    marginBottom: 10,
  },
  avatarCircle: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarLetter: {
    fontSize: 30,
    fontWeight: '800',
    color: Colors.white,
  },
  starBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.secondary,
    borderWidth: 2,
    borderColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  starText: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: '800',
  },
  nameEditRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  userName: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.primary,
  },
  userBadge: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 3,
    marginBottom: 16,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: Colors.borderSoft,
  },
  statCol: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 17,
    fontWeight: '800',
    color: Colors.primary,
  },
  statLabel: {
    fontSize: 11,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 26,
    backgroundColor: Colors.borderSoft,
  },
  dnaCard: {
    backgroundColor: Colors.card,
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 10,
  },
  dnaHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dnaTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  dnaTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: Colors.primary,
  },
  dnaEditBtn: {
    fontSize: 12.5,
    fontWeight: '700',
    color: Colors.secondary,
  },
  dnaPillsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flexWrap: 'wrap',
  },
  dnaMainPill: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
  },
  dnaMainPillText: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: '700',
  },
  dnaTimeText: {
    fontSize: 12,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
  dnaTagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
  },
  dnaTag: {
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  dnaTagText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: Colors.primary,
  },
  dnaExpandedBox: {
    backgroundColor: Colors.surfaceMuted,
    borderRadius: 12,
    padding: 10,
    gap: 2,
  },
  dnaExpandedLabel: {
    fontSize: 10.5,
    fontWeight: '800',
    color: Colors.textSecondary,
  },
  dnaExpandedText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.primary,
  },
  dnaToggleText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.primary,
  },
  sectionWrap: {
    gap: 10,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 16.5,
    fontWeight: '800',
    color: Colors.primary,
  },
  sectionLink: {
    fontSize: 12.5,
    fontWeight: '700',
    color: Colors.primary,
  },
  pastTripsGrid: {
    flexDirection: 'row',
    gap: 10,
  },
  pastTripCard: {
    flex: 1,
    backgroundColor: Colors.card,
    borderRadius: 18,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.border,
    position: 'relative',
  },
  pastTripImg: {
    width: '100%',
    height: 98,
  },
  pastTripTag: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: 'rgba(15, 44, 89, 0.78)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
  },
  pastTripTagText: {
    color: Colors.white,
    fontSize: 10,
    fontWeight: '700',
  },
  pastTripInfo: {
    padding: 10,
    gap: 2,
  },
  pastTripName: {
    fontSize: 14,
    fontWeight: '800',
    color: Colors.primary,
  },
  pastTripLength: {
    fontSize: 11.5,
    color: Colors.textSecondary,
  },
  pastTripActionText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: Colors.secondary,
    marginTop: 4,
  },
  planCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: Colors.card,
    borderRadius: 20,
    padding: 14,
    borderWidth: 1,
    borderColor: Colors.amberBorder,
  },
  planIconWrapper: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: Colors.amberSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  planTextWrapper: {
    flex: 1,
    gap: 4,
  },
  planHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  planTitle: {
    fontSize: 14.5,
    fontWeight: '800',
    color: Colors.primary,
  },
  quotaText: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.warning,
  },
  quotaTrack: {
    height: 5,
    borderRadius: 3,
    backgroundColor: Colors.surfaceMuted,
    overflow: 'hidden',
  },
  quotaFill: {
    width: '12%',
    height: '100%',
    backgroundColor: Colors.secondary,
  },
  planSub: {
    fontSize: 11.5,
    color: Colors.textSecondary,
  },
  menuCard: {
    backgroundColor: Colors.card,
    borderRadius: 20,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderSoft,
  },
  menuRowLast: {
    borderBottomWidth: 0,
  },
  menuIconCircle: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuTextWrap: {
    flex: 1,
  },
  menuTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: Colors.text,
  },
  menuSub: {
    fontSize: 11.5,
    color: Colors.textSecondary,
    marginTop: 1,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(8, 27, 56, 0.5)',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  modalCard: {
    backgroundColor: Colors.card,
    borderRadius: 22,
    padding: 20,
    gap: 14,
  },
  modalTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: Colors.primary,
  },
  modalInput: {
    backgroundColor: Colors.surfaceMuted,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 15,
    color: Colors.primary,
    fontWeight: '700',
  },
  modalBtns: {
    flexDirection: 'row',
    gap: 10,
  },
  modalCancelBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 999,
    alignItems: 'center',
    backgroundColor: Colors.surfaceMuted,
  },
  modalCancelText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: Colors.textSecondary,
  },
  modalSaveBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 999,
    alignItems: 'center',
    backgroundColor: Colors.primary,
  },
  modalSaveText: {
    fontSize: 13.5,
    fontWeight: '800',
    color: Colors.white,
  },
});
