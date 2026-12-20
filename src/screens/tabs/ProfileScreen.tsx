import React, { useRef, useState } from 'react';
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
  Check,
  ChevronRight,
  Compass,
  Crown,
  Globe,
  HelpCircle,
  LogOut,
  MapPin,
  Pencil,
  Star,
  Users,
  X,
} from 'lucide-react-native';
import { images } from '../../features/travel/fixtures';
import { PROFILE_GUIDE } from '../../features/travel/lumiGuides';
import { AppBackground } from '../../components/AppBackground';
import { LumiGuideModal } from '../../components/LumiGuideModal';
import { useTravel } from '../../features/travel/TravelContext';
import { authService } from '../../services';
import { Colors } from '../../theme/colors';
import { resolveImageSource } from '../../theme/imageHelper';

export const ProfileScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const {
    userName,
    setUserName,
    preferences,
    plan,
    trips,
    tripStatuses,
    accessFor,
    accessLimit,
  } = useTravel();
  const [pushEnabled, setPushEnabled] = useState(true);
  const [dnaExpanded, setDnaExpanded] = useState(false);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [nameDraft, setNameDraft] = useState(userName);
  const [guideVisible, setGuideVisible] = useState(false);

  const scrollRef = useRef<React.ComponentRef<typeof ScrollView> | null>(null);
  const heroProfileRef = useRef<React.ComponentRef<typeof View> | null>(null);
  const dnaCardRef = useRef<React.ComponentRef<typeof View> | null>(null);
  const planCardRef = useRef<React.ComponentRef<typeof View> | null>(null);

  const handleGuideStepChange = (stepIndex: number) => {
    if (stepIndex === 0 || stepIndex === 1) {
      scrollRef.current?.scrollTo({ y: 0, animated: false });
    } else if (stepIndex === 2) {
      scrollRef.current?.scrollTo({ y: 340, animated: false });
    }
  };

  const access = accessFor(plan.id);
  const completedTrips = trips.filter((trip) => tripStatuses[trip.id] === 'completed');

  const handleSaveName = () => {
    if (nameDraft.trim()) {
      setUserName(nameDraft.trim());
    }
    setEditModalVisible(false);
  };

  const handleLogout = async () => {
    await authService.logout();
    setUserName('Khách');
    navigation.replace('Welcome');
  };

  return (
    <AppBackground>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        ref={scrollRef}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: Math.max(insets.top, 12) + 8 },
        ]}
      >
        {/* Profile Hero Card matching prototype ProfileScreen */}
        <View ref={heroProfileRef} collapsable={false} style={styles.profileHeaderCard}>
          <TouchableOpacity
            style={styles.helpBtn}
            onPress={() => setGuideVisible(true)}
            activeOpacity={0.85}
            accessibilityLabel="Hướng dẫn Lumi"
          >
            <HelpCircle size={18} color="#FFA62B" />
          </TouchableOpacity>
          <View style={styles.avatarWrap}>
            <View style={styles.avatarCircle}>
              <Text style={styles.avatarLetter}>
                {(userName || 'H').charAt(0).toUpperCase()}
              </Text>
            </View>
            <View style={styles.starBadge}>
              <Star size={11} color="#FFFFFF" fill="#FFFFFF" />
            </View>
          </View>

          <TouchableOpacity
            onPress={() => {
              setNameDraft(userName);
              setEditModalVisible(true);
            }}
            activeOpacity={0.75}
            accessibilityLabel="Đổi tên hồ sơ"
            style={styles.userNameRow}
          >
            <Text style={styles.userName}>{userName || 'Hoàng Nam'}</Text>
            <Pencil size={14} color="#64748B" />
          </TouchableOpacity>

          <Text style={styles.userSub}>Thành viên khám phá cao cấp • Gen Z Explorer</Text>

          <View style={styles.statsRow}>
            <TouchableOpacity
              style={styles.statCol}
              onPress={() => navigation.navigate('TripsTab')}
            >
              <Text style={styles.statVal}>{trips.length}</Text>
              <Text style={styles.statLbl}>Chuyến đi</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.statCol}
              onPress={() => navigation.navigate('Wishlist')}
            >
              <Text style={styles.statVal}>32</Text>
              <Text style={styles.statLbl}>Đã lưu</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.statCol}
              onPress={() => navigation.navigate('Wishlist')}
            >
              <Text style={styles.statVal}>4</Text>
              <Text style={styles.statLbl}>Bộ sưu tập</Text>
            </TouchableOpacity>
            <View style={styles.statCol}>
              <Text style={styles.statVal}>12</Text>
              <Text style={styles.statLbl}>Đánh giá</Text>
            </View>
          </View>
        </View>

        <View style={styles.body}>
          {/* Travel DNA Summary */}
          <View ref={dnaCardRef} collapsable={false} style={styles.dnaCard}>
            <View style={styles.dnaHeader}>
              <View style={styles.dnaTitleRow}>
                <View style={styles.dnaIconWrap}>
                  <Compass size={16} color="#FFA62B" strokeWidth={2.2} />
                </View>
                <Text style={styles.dnaTitle}>DNA Du lịch cá nhân</Text>
              </View>
              <TouchableOpacity onPress={() => navigation.navigate('Onboarding')}>
                <Text style={styles.dnaEdit}>Chỉnh sửa</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.dnaMetaRow}>
              <View style={styles.dnaStylePill}>
                <Text style={styles.dnaStyleText}>{preferences.travelStyle}</Text>
              </View>
              <Text style={styles.dnaTimes} numberOfLines={1}>
                {preferences.timeOfDay.join(' · ')}
              </Text>
            </View>

            <View style={styles.dnaInterestsRow}>
              {preferences.interests.slice(0, 2).map((interest) => (
                <View key={interest} style={styles.dnaInterestChip}>
                  <Text style={styles.dnaInterestText}>{interest}</Text>
                </View>
              ))}
            </View>

            <TouchableOpacity
              onPress={() => setDnaExpanded(!dnaExpanded)}
              style={styles.dnaToggleBtn}
            >
              <Text style={styles.dnaToggleText}>
                {dnaExpanded ? 'Thu gọn DNA du lịch' : 'Xem thêm DNA du lịch'}
              </Text>
            </TouchableOpacity>

            {dnaExpanded && (
              <View style={styles.dnaDetails}>
                <Text style={styles.dnaDetailLine}>
                  <Text style={styles.dnaDetailMuted}>Sở thích: </Text>
                  {preferences.interests.join(' · ') || 'Chưa chọn'}
                </Text>
                <Text style={styles.dnaDetailLine}>
                  <Text style={styles.dnaDetailMuted}>Ưu tiên: </Text>
                  {preferences.priorities.join(' · ') || 'Chưa chọn'}
                </Text>
              </View>
            )}
          </View>

          {/* Past / Sample Trips */}
          <View style={styles.sectionBlock}>
            <View style={styles.sectionTopRow}>
              <Text style={styles.sectionTitle}>Những chuyến đã đi</Text>
              <TouchableOpacity
                style={styles.sectionLinkBtn}
                onPress={() => navigation.navigate('TripsTab')}
              >
                <Text style={styles.sectionLinkText}>Chuyến đi của tôi</Text>
                <ChevronRight size={14} color="#0F2C59" />
              </TouchableOpacity>
            </View>

            {completedTrips.length > 0 ? (
              <View style={styles.completedList}>
                {completedTrips.map((trip) => (
                  <TouchableOpacity
                    key={trip.id}
                    style={styles.completedRow}
                    onPress={() => navigation.navigate('JournalAlbum')}
                  >
                    <Image
                      source={resolveImageSource(trip.coverImage)}
                      style={styles.completedThumb}
                    />
                    <View style={styles.completedCopy}>
                      <View style={styles.completedBadge}>
                        <Check size={11} color="#047857" />
                        <Text style={styles.completedBadgeText}>Đã hoàn tất</Text>
                      </View>
                      <Text style={styles.completedDest}>{trip.destination}</Text>
                      <Text style={styles.completedDates}>
                        {trip.days} ngày · {trip.dates}
                      </Text>
                    </View>
                    <ChevronRight size={16} color="#94A3B8" />
                  </TouchableOpacity>
                ))}
              </View>
            ) : (
              <>
                <Text style={styles.sampleHint}>
                  Chưa có chuyến hoàn tất. Khám phá bố cục với các chuyến mẫu bên dưới.
                </Text>
                <View style={styles.sampleGrid}>
                  {[
                    {
                      id: 'sample-tphcm',
                      name: 'TP. Hồ Chí Minh',
                      image: images.town,
                      length: '3 ngày 2 đêm',
                    },
                    {
                      id: 'sample-vungtau',
                      name: 'Vũng Tàu',
                      image: images.beach,
                      length: '2 ngày 1 đêm',
                    },
                  ].map((trip) => (
                    <TouchableOpacity
                      key={trip.id}
                      style={styles.sampleCard}
                      onPress={() => navigation.navigate('JournalAlbum')}
                      activeOpacity={0.88}
                    >
                      <View style={styles.sampleImgWrap}>
                        <Image
                          source={resolveImageSource(trip.image)}
                          style={styles.sampleImg}
                        />
                        <View style={styles.sampleBadge}>
                          <Text style={styles.sampleBadgeText}>Chuyến mẫu</Text>
                        </View>
                      </View>
                      <View style={styles.sampleBody}>
                        <View style={styles.sampleTitleRow}>
                          <MapPin size={12} color="#0F2C59" />
                          <Text style={styles.sampleName} numberOfLines={1}>
                            {trip.name}
                          </Text>
                        </View>
                        <Text style={styles.sampleLen}>{trip.length}</Text>
                        <Text style={styles.sampleAction}>Xem kỷ niệm ›</Text>
                      </View>
                    </TouchableOpacity>
                  ))}
                </View>
              </>
            )}
          </View>

          {/* Subscription Plan Card */}
          <View ref={planCardRef} collapsable={false}>
          <TouchableOpacity
            style={styles.planCard}
            onPress={() => navigation.navigate('TripSubscription')}
            activeOpacity={0.88}
          >
            <View style={styles.planIconWrap}>
              <Crown size={19} color="#FFA62B" strokeWidth={2.1} />
            </View>
            <View style={styles.planCopy}>
              <Text style={styles.planTitle}>Gói chuyến đi</Text>
              <Text style={styles.planSub}>
                {plan.destination} ·{' '}
                {access.tier === 'free' ? 'Miễn phí' : access.tier === 'solo' ? 'Solo' : 'Group'}
              </Text>
              <Text style={styles.planSub}>
                {access.used}/{accessLimit(access.tier)} lượt AI đã dùng
              </Text>
            </View>
            <ChevronRight size={17} color="#0F2C59" />
          </TouchableOpacity>
          </View>

          {/* Settings Menu */}
          <View style={styles.settingsCard}>
            <TouchableOpacity
              style={styles.settingsRow}
              onPress={() => navigation.navigate('CommunityFeed')}
            >
              <View style={styles.settingsIconBox}>
                <Users size={17} color="#FFA62B" strokeWidth={2.1} />
              </View>
              <View style={styles.settingsCopy}>
                <Text style={styles.settingsTitle}>Cộng đồng TravAIy</Text>
                <Text style={styles.settingsSub}>Bảng tin chia sẻ lịch trình & kinh nghiệm</Text>
              </View>
              <ChevronRight size={17} color="#94A3B8" />
            </TouchableOpacity>

            <View style={styles.divider} />

            <TouchableOpacity
              style={styles.settingsRow}
              onPress={() => navigation.navigate('Wishlist')}
            >
              <View style={styles.settingsIconBox}>
                <Bookmark size={17} color="#FFA62B" strokeWidth={2.1} />
              </View>
              <View style={styles.settingsCopy}>
                <Text style={styles.settingsTitle}>Mục đã lưu & Bộ sưu tập</Text>
                <Text style={styles.settingsSub}>Bài viết, quán ăn và địa điểm check-in</Text>
              </View>
              <ChevronRight size={17} color="#94A3B8" />
            </TouchableOpacity>

            <View style={styles.divider} />

            <View style={styles.settingsRow}>
              <View style={styles.settingsIconBox}>
                <Bell size={17} color="#FFA62B" strokeWidth={2.1} />
              </View>
              <Text style={[styles.settingsTitle, { flex: 1 }]}>Thông báo chuyến đi</Text>
              <Switch
                value={pushEnabled}
                onValueChange={setPushEnabled}
                trackColor={{ false: '#CBD5E1', true: '#0F2C59' }}
                thumbColor={Colors.white}
              />
            </View>

            <View style={styles.divider} />

            <View style={styles.settingsRow}>
              <View style={styles.settingsIconBox}>
                <Globe size={17} color="#FFA62B" strokeWidth={2.1} />
              </View>
              <Text style={[styles.settingsTitle, { flex: 1 }]}>Ngôn ngữ</Text>
              <Text style={styles.langValue}>Tiếng Việt</Text>
            </View>

            <View style={styles.divider} />

            <TouchableOpacity style={styles.settingsRow} onPress={handleLogout}>
              <View style={styles.settingsIconBoxDanger}>
                <LogOut size={17} color="#DC2626" strokeWidth={2.1} />
              </View>
              <Text style={styles.logoutText}>Đăng xuất</Text>
              <ChevronRight size={17} color="#FCA5A5" />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Edit Name Modal */}
      <Modal
        visible={editModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setEditModalVisible(false)}
      >
        <Pressable style={styles.modalBackdrop} onPress={() => setEditModalVisible(false)}>
          <Pressable style={styles.modalCard} onPress={(e) => e.stopPropagation()}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Đổi tên hiển thị</Text>
              <TouchableOpacity onPress={() => setEditModalVisible(false)}>
                <X size={18} color="#64748B" />
              </TouchableOpacity>
            </View>
            <TextInput
              style={styles.modalInput}
              value={nameDraft}
              onChangeText={setNameDraft}
              placeholder="Ví dụ: Minh Anh"
              maxLength={40}
            />
            <TouchableOpacity style={styles.modalSaveBtn} onPress={handleSaveName}>
              <Text style={styles.modalSaveText}>Lưu tên</Text>
            </TouchableOpacity>
          </Pressable>
        </Pressable>
      </Modal>

      <LumiGuideModal
        visible={guideVisible}
        onClose={() => setGuideVisible(false)}
        guideTitle={PROFILE_GUIDE.title}
        steps={PROFILE_GUIDE.steps}
        targetRefs={[heroProfileRef, dnaCardRef, planCardRef]}
        onStepChange={handleGuideStepChange}
      />
    </AppBackground>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F8F9FB',
  },
  scrollContent: {
    paddingBottom: 118,
  },
  profileHeaderCard: {
    backgroundColor: Colors.white,
    position: 'relative',
    paddingHorizontal: 20,
    paddingBottom: 22,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
    alignItems: 'center',
  },
  helpBtn: {
    position: 'absolute',
    top: 14,
    right: 16,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F8FAFC',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 5,
  },
  avatarWrap: {
    position: 'relative',
    marginBottom: 12,
  },
  avatarCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#0F2C59',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    borderColor: '#EFF6FF',
  },
  avatarLetter: {
    fontSize: 28,
    fontWeight: '800',
    color: Colors.white,
  },
  starBadge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#F1B94C',
    borderWidth: 2,
    borderColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  userNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  userName: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0F172A',
  },
  userSub: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 3,
  },
  statsRow: {
    flexDirection: 'row',
    width: '100%',
    marginTop: 18,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  statCol: {
    flex: 1,
    alignItems: 'center',
  },
  statVal: {
    fontSize: 16.5,
    fontWeight: '800',
    color: '#0F2C59',
  },
  statLbl: {
    fontSize: 11,
    color: '#94A3B8',
    marginTop: 2,
  },
  body: {
    paddingHorizontal: 20,
    paddingTop: 16,
    gap: 16,
  },
  dnaCard: {
    backgroundColor: Colors.white,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#C7D7F4',
  },
  dnaHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 10,
    marginBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  dnaTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dnaIconWrap: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: '#FFF7E6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dnaTitle: {
    fontSize: 14.5,
    fontWeight: '700',
    color: '#0F172A',
  },
  dnaEdit: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0F2C59',
  },
  dnaMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  dnaStylePill: {
    backgroundColor: '#0F2C59',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  dnaStyleText: {
    color: Colors.white,
    fontSize: 11,
    fontWeight: '600',
  },
  dnaTimes: {
    flex: 1,
    fontSize: 11,
    color: '#64748B',
  },
  dnaInterestsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  dnaInterestChip: {
    backgroundColor: '#EFF6FF',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  dnaInterestText: {
    fontSize: 11,
    color: '#0F2C59',
    fontWeight: '600',
  },
  dnaToggleBtn: {
    marginTop: 8,
    paddingVertical: 4,
  },
  dnaToggleText: {
    fontSize: 11.5,
    color: '#64748B',
  },
  dnaDetails: {
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    gap: 5,
  },
  dnaDetailLine: {
    fontSize: 11.5,
    color: '#1E293B',
  },
  dnaDetailMuted: {
    color: '#94A3B8',
  },
  sectionBlock: {},
  sectionTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 15.5,
    fontWeight: '800',
    color: '#0F172A',
  },
  sectionLinkBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  sectionLinkText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#0F2C59',
  },
  completedList: {
    gap: 10,
  },
  completedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 8,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  completedThumb: {
    width: 72,
    height: 72,
    borderRadius: 12,
  },
  completedCopy: {
    flex: 1,
  },
  completedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  completedBadgeText: {
    fontSize: 10.5,
    color: '#047857',
    fontWeight: '600',
  },
  completedDest: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#0F172A',
    marginTop: 3,
  },
  completedDates: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 2,
  },
  sampleHint: {
    fontSize: 11.5,
    color: '#64748B',
    marginBottom: 10,
  },
  sampleGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  sampleCard: {
    flex: 1,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  sampleImgWrap: {
    position: 'relative',
  },
  sampleImg: {
    width: '100%',
    height: 100,
  },
  sampleBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  sampleBadgeText: {
    fontSize: 9.5,
    color: '#475569',
    fontWeight: '600',
  },
  sampleBody: {
    padding: 11,
  },
  sampleTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  sampleName: {
    fontSize: 13,
    fontWeight: '800',
    color: '#0F172A',
    flex: 1,
  },
  sampleLen: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 4,
  },
  sampleAction: {
    fontSize: 10.5,
    fontWeight: '600',
    color: '#0F2C59',
    marginTop: 7,
  },
  planCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#EDF2FF',
    borderWidth: 1,
    borderColor: '#B9CBF4',
    borderRadius: 18,
    padding: 16,
  },
  planIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#0F2C59',
    alignItems: 'center',
    justifyContent: 'center',
  },
  planCopy: {
    flex: 1,
  },
  planTitle: {
    fontSize: 13.5,
    fontWeight: '800',
    color: '#0F2C59',
  },
  planSub: {
    fontSize: 10.5,
    color: '#4A5F7A',
    marginTop: 3,
  },
  settingsCard: {
    backgroundColor: Colors.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    paddingHorizontal: 14,
  },
  settingsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 14,
  },
  settingsIconBox: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: '#FFF7E6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingsIconBoxDanger: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: '#FEF2F2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingsCopy: {
    flex: 1,
  },
  settingsTitle: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#1E293B',
  },
  settingsSub: {
    fontSize: 11,
    color: '#94A3B8',
    marginTop: 2,
  },
  settingsChevron: {
    fontSize: 18,
    color: '#94A3B8',
  },
  langValue: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0F2C59',
  },
  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
  },
  logoutText: {
    flex: 1,
    fontSize: 13.5,
    fontWeight: '600',
    color: '#E11D48',
  },
  logoutChevron: {
    fontSize: 18,
    color: '#FDA4AF',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(10,22,128,0.28)',
    justifyContent: 'center',
    paddingHorizontal: 24,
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
  modalInput: {
    borderWidth: 1,
    borderColor: '#CBD8F6',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 14,
    color: '#0F172A',
  },
  modalSaveBtn: {
    height: 46,
    borderRadius: 999,
    backgroundColor: '#0F2C59',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalSaveText: {
    color: Colors.white,
    fontSize: 14.5,
    fontWeight: '700',
  },
});
