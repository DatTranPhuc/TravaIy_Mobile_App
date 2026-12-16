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
import Svg, { Defs, LinearGradient as SvgLinearGradient, Rect, Stop } from 'react-native-svg';
import {
  ArrowUpRight,
  Bell,
  Building2,
  ChevronRight,
  Clock,
  CreditCard,
  Heart,
  Map,
  MessageCircle,
  Search,
  Share2,
  Users,
} from 'lucide-react-native';
import { LocalImages } from '../../assets/images';
import { AppBackground } from '../../components/AppBackground';
import { NotificationsSheet } from '../../components/NotificationsSheet';
import { MOCK_DESTINATIONS, MOCK_NOTIFICATIONS } from '../../data/mockData';
import { useTravel } from '../../features/travel/TravelContext';
import { Colors } from '../../theme/colors';
import { resolveImageSource } from '../../theme/imageHelper';
import type { NotificationItem } from '../../types/travel';

interface HomeScreenProps {
  navigation: any;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { plan, setWizardData } = useTravel();
  const [likedPost, setLikedPost] = useState(false);
  const [notifVisible, setNotifVisible] = useState(false);
  const [notifications, setNotifications] = useState<NotificationItem[]>(MOCK_NOTIFICATIONS);

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const handleSelectDestination = (dest: (typeof MOCK_DESTINATIONS)[0]) => {
    setWizardData((prev) => ({
      ...prev,
      destination: dest.title,
      destinationTagline: dest.tagline,
      destinationImage: dest.image,
    }));
    navigation.navigate('WizardDestination');
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  const handleSelectNotification = (item: NotificationItem) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === item.id ? { ...n, isRead: true } : n))
    );
    setNotifVisible(false);
    if (item.type === 'weather') {
      navigation.navigate('AdaptiveSchedule');
    } else if (item.type === 'reminder') {
      navigation.navigate('TripPreparation');
    }
  };

  return (
    <AppBackground>
      <StatusBar barStyle="dark-content" />

      {/* Sticky White Top Header */}
      <View style={[styles.header, { paddingTop: Math.max(insets.top, 12) + 6 }]}>
        <View style={styles.headerLeft}>
          <Image
            source={LocalImages.logoFull}
            style={styles.logoFull}
            resizeMode="contain"
          />
          <Text style={styles.headerTagline}>Đến một nơi. Mang về nhiều điều.</Text>
        </View>

        <TouchableOpacity
          style={styles.bellButton}
          onPress={() => setNotifVisible(true)}
          activeOpacity={0.8}
          accessibilityLabel="Thông báo"
        >
          <Bell size={20} color={Colors.secondary} strokeWidth={2.1} />
          {unreadCount > 0 && <View style={styles.bellBadge} />}
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Full-Pill Search Bar */}
        <TouchableOpacity
          style={styles.searchBar}
          onPress={() => navigation.navigate('SearchFilter')}
          activeOpacity={0.85}
        >
          <Search size={18} color={Colors.secondary} strokeWidth={2.1} />
          <Text style={styles.searchPlaceholder}>Bạn muốn đi đâu?</Text>
          <ArrowUpRight size={18} color={Colors.secondary} strokeWidth={2.1} />
        </TouchableOpacity>

        {/* Cinematic Hero Card */}
        <View style={styles.cinematicCard}>
          <Image
            source={LocalImages.vietnamHero}
            style={styles.cinematicImage}
            resizeMode="cover"
          />
          <Svg style={StyleSheet.absoluteFill} width="100%" height="100%">
            <Defs>
              <SvgLinearGradient id="homeHeroGrad" x1="0" y1="0" x2="0" y2="1">
                <Stop offset="0" stopColor={Colors.primaryDark} stopOpacity="0.18" />
                <Stop offset="0.45" stopColor={Colors.primaryDark} stopOpacity="0.35" />
                <Stop offset="1" stopColor={Colors.primaryDark} stopOpacity="0.88" />
              </SvgLinearGradient>
            </Defs>
            <Rect width="100%" height="100%" fill="url(#homeHeroGrad)" />
          </Svg>

          <View style={styles.heroCaptionWrap}>
            <Text style={styles.heroCaption}>VIỆT NAM · ẢNH MINH HỌA</Text>
          </View>

          <View style={styles.cinematicOverlay}>
            <Text style={styles.heroEyebrow}>CHUYẾN ĐI TIẾP THEO</Text>
            <Text style={styles.heroHeadline}>Khám phá{'\n'}Việt Nam.</Text>
            <Text style={styles.heroSub}>
              Chọn nơi muốn đến.{'\n'}Lên lịch theo cách của bạn.
            </Text>

            <TouchableOpacity
              style={styles.heroBtn}
              onPress={() => navigation.navigate('WizardDestination')}
              activeOpacity={0.88}
            >
              <Text style={styles.heroBtnText}>Chọn điểm đến</Text>
              <ArrowUpRight size={17} color={Colors.secondary} strokeWidth={2.3} />
            </TouchableOpacity>
          </View>
        </View>

        {/* 2 Primary Quick Pills directly below Hero (matching web prototype) */}
        <View style={styles.primaryQuickRow}>
          <TouchableOpacity
            style={styles.primaryQuickPill}
            onPress={() => navigation.navigate('Stays')}
            activeOpacity={0.85}
          >
            <View style={styles.primaryQuickIcon}>
              <Building2 size={18} color={Colors.secondary} strokeWidth={2} />
            </View>
            <Text style={styles.primaryQuickText}>Tìm chỗ ở</Text>
            <ChevronRight size={16} color={Colors.secondary} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.primaryQuickPill}
            onPress={() => navigation.navigate('JournalAlbum')}
            activeOpacity={0.85}
          >
            <View style={styles.primaryQuickIcon}>
              <Map size={18} color={Colors.secondary} strokeWidth={2} />
            </View>
            <Text style={styles.primaryQuickText}>Bản đồ ảnh</Text>
            <ChevronRight size={16} color={Colors.secondary} />
          </TouchableOpacity>
        </View>

        {/* Adaptive AI Alert Card (matching web prototype) */}
        <View style={styles.sectionWrap}>
          <View style={styles.sectionTitleRow}>
            <Text style={styles.sectionHeaderTitle}>AI THÍCH ỨNG</Text>
            <TouchableOpacity onPress={() => navigation.navigate('AdaptiveSchedule')}>
              <Text style={styles.seeAllText}>Xem thêm</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.adaptiveCard}
            onPress={() => navigation.navigate('AdaptiveSchedule')}
            activeOpacity={0.88}
          >
            <View style={styles.adaptiveIconWrap}>
              <Clock size={21} color={Colors.secondary} strokeWidth={2.2} />
            </View>
            <View style={styles.adaptiveTextWrap}>
              <Text style={styles.adaptiveTitle}>Bạn đang trễ 60 phút</Text>
              <Text style={styles.adaptiveSub}>
                Bé Sao Lumi gợi ý tự động điều chỉnh lịch trình hôm nay cho kịp giờ
              </Text>
            </View>
            <ChevronRight size={18} color={Colors.secondary} />
          </TouchableOpacity>
        </View>

        {/* Active Plan Card */}
        {plan && (
          <View style={styles.sectionWrap}>
            <Text style={styles.sectionHeaderTitle}>TIẾP TỤC LÊN KẾ HOẠCH</Text>

            <TouchableOpacity
              style={styles.activeTripCard}
              onPress={() => navigation.navigate('TripOverview')}
              activeOpacity={0.86}
            >
              <Image
                source={resolveImageSource(plan.coverImage)}
                style={styles.activeTripImg}
                resizeMode="cover"
              />
              <View style={styles.activeTripInfo}>
                <Text style={styles.activeTripEyebrow}>CHUYẾN ĐI CỦA BẠN</Text>
                <Text style={styles.activeTripDest}>
                  {plan.destination} · {plan.days} ngày
                </Text>
                <Text style={styles.activeTripStay} numberOfLines={1}>
                  {plan.stayId ? 'Đã chọn chỗ nghỉ' : 'Chọn chỗ ở để gợi ý lộ trình'}
                </Text>
              </View>
              <View style={styles.cardArrowBadge}>
                <ArrowUpRight size={17} color={Colors.secondary} />
              </View>
            </TouchableOpacity>
          </View>
        )}

        {/* Secondary Shortcuts (Wallet & Group) */}
        <View style={styles.secondaryQuickRow}>
          <TouchableOpacity
            style={styles.secondaryQuickBtn}
            onPress={() => navigation.navigate('TravelWallet')}
            activeOpacity={0.85}
          >
            <View style={[styles.secondaryQuickIcon, { backgroundColor: Colors.primaryLight }]}>
              <CreditCard size={18} color={Colors.primary} />
            </View>
            <Text style={styles.secondaryQuickText}>Ví giấy tờ</Text>
            <ChevronRight size={15} color={Colors.textSecondary} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryQuickBtn}
            onPress={() => navigation.navigate('GroupSpace')}
            activeOpacity={0.85}
          >
            <View style={[styles.secondaryQuickIcon, { backgroundColor: Colors.indigoSoft }]}>
              <Users size={18} color={Colors.accent} />
            </View>
            <Text style={styles.secondaryQuickText}>Nhóm đi</Text>
            <ChevronRight size={15} color={Colors.textSecondary} />
          </TouchableOpacity>
        </View>

        {/* Gợi ý điểm đến */}
        <View style={styles.sectionWrap}>
          <View style={styles.sectionTitleRow}>
            <View>
              <Text style={styles.sectionEyebrow}>THÊM MỘT LÝ DO ĐỂ ĐI</Text>
              <Text style={styles.sectionTitle}>Gợi ý điểm đến</Text>
            </View>
            <TouchableOpacity onPress={() => navigation.navigate('ExploreTab')}>
              <Text style={styles.seeAllText}>Xem thêm ➔</Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.destStrip}
          >
            {[
              { id: 'danang', name: 'Đà Nẵng', image: LocalImages.bridge, sub: 'Thành phố biển' },
              { id: 'hoian', name: 'Hội An', image: LocalImages.town, sub: 'Phố cổ rực rỡ' },
              { id: 'dalat', name: 'Đà Lạt', image: LocalImages.dalatCabin, sub: 'Thành phố ngàn hoa' },
              { id: 'phuquoc', name: 'Phú Quốc', image: LocalImages.beach, sub: 'Thiên đường biển' },
            ].map((d) => (
              <TouchableOpacity
                key={d.id}
                style={styles.destStripCard}
                onPress={() => {
                  const target = MOCK_DESTINATIONS.find((x) => x.id === d.id);
                  if (target) handleSelectDestination(target);
                  else navigation.navigate('WizardDestination');
                }}
                activeOpacity={0.85}
              >
                <Image source={d.image} style={styles.destStripImage} resizeMode="cover" />
                <View style={styles.destStripOverlay} />
                <Text style={styles.destStripName}>{d.name}</Text>
                <Text style={styles.destStripSub}>{d.sub}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Community Post Preview */}
        <View style={styles.sectionWrap}>
          <View style={styles.sectionTitleRow}>
            <View style={styles.commTitleGroup}>
              <Users size={19} color={Colors.primary} />
              <Text style={styles.sectionTitle}>Cộng đồng TravAIy</Text>
            </View>
            <TouchableOpacity onPress={() => navigation.navigate('CommunityFeed')}>
              <Text style={styles.seeAllText}>Xem thêm ›</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.communityCard}
            onPress={() => navigation.navigate('CommunityFeed')}
            activeOpacity={0.9}
          >
            <View style={styles.commAuthorRow}>
              <View style={styles.commAvatar}>
                <Text style={styles.commAvatarText}>LC</Text>
              </View>
              <View style={styles.commAuthorInfo}>
                <Text style={styles.commAuthorName}>Linh Chi</Text>
                <Text style={styles.commTime}>2 giờ trước · Bãi Sao, Phú Quốc</Text>
              </View>
              <ArrowUpRight size={18} color={Colors.secondary} />
            </View>

            <View style={styles.commPostBodyRow}>
              <Text style={styles.commPostText}>
                Hoàng hôn ở Bãi Sao thật sự đẹp ngoài mong đợi! Nước biển trong xanh, cát trắng mịn.
              </Text>
              <Image source={LocalImages.beach} style={styles.commPostThumb} resizeMode="cover" />
            </View>

            <View style={styles.commActionsRow}>
              <TouchableOpacity
                style={styles.commActionBtn}
                onPress={() => setLikedPost(!likedPost)}
              >
                <Heart
                  size={18}
                  color={likedPost ? Colors.danger : Colors.textSecondary}
                  fill={likedPost ? Colors.danger : 'transparent'}
                />
                <Text style={styles.commActionText}>{likedPost ? 244 : 243}</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.commActionBtn}
                onPress={() => navigation.navigate('CommunityFeed')}
              >
                <MessageCircle size={18} color={Colors.textSecondary} />
                <Text style={styles.commActionText}>32</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.commActionBtn}>
                <Share2 size={18} color={Colors.textSecondary} />
              </TouchableOpacity>

              <Text style={styles.sampleBadge}>Bài mẫu</Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <NotificationsSheet
        visible={notifVisible}
        notifications={notifications}
        onClose={() => setNotifVisible(false)}
        onMarkAllRead={handleMarkAllRead}
        onSelectNotification={handleSelectNotification}
      />
    </AppBackground>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 14,
    backgroundColor: Colors.card,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderSoft,
  },
  headerLeft: {
    flex: 1,
  },
  logoFull: {
    height: 34,
    width: 132,
    marginLeft: -4,
  },
  headerTagline: {
    fontSize: 11.5,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  bellButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.borderSoft,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
    position: 'relative',
  },
  bellBadge: {
    position: 'absolute',
    top: 9,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.secondary,
    borderWidth: 1.5,
    borderColor: Colors.white,
  },
  scrollContent: {
    paddingHorizontal: 18,
    paddingTop: 14,
    gap: 16,
    paddingBottom: 120,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: 999,
    paddingHorizontal: 18,
    height: 50,
    borderWidth: 1,
    borderColor: Colors.borderSoft,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
    gap: 10,
  },
  searchPlaceholder: {
    flex: 1,
    fontSize: 14,
    fontWeight: '500',
    color: Colors.textSecondary,
  },
  cinematicCard: {
    borderRadius: 26,
    overflow: 'hidden',
    height: 350,
    position: 'relative',
    backgroundColor: Colors.primaryDark,
    justifyContent: 'flex-end',
  },
  cinematicImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
  },
  cinematicOverlay: {
    padding: 20,
    zIndex: 2,
  },
  heroCaptionWrap: {
    position: 'absolute',
    top: 16,
    left: 16,
    backgroundColor: 'rgba(7, 21, 51, 0.36)',
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.25)',
  },
  heroCaption: {
    fontSize: 9,
    fontWeight: '800',
    color: Colors.secondaryLight,
    letterSpacing: 1.1,
  },
  heroEyebrow: {
    fontSize: 10.5,
    fontWeight: '800',
    color: '#EAF1FF',
    letterSpacing: 1.4,
    marginBottom: 4,
  },
  heroHeadline: {
    fontSize: 33,
    fontWeight: '900',
    color: Colors.white,
    lineHeight: 38,
    marginBottom: 6,
    letterSpacing: -0.5,
  },
  heroSub: {
    fontSize: 12.5,
    color: 'rgba(255, 255, 255, 0.88)',
    lineHeight: 18,
    marginBottom: 16,
  },
  heroBtn: {
    backgroundColor: Colors.white,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: 999,
    gap: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 3,
  },
  heroBtnText: {
    color: Colors.primary,
    fontSize: 13.5,
    fontWeight: '800',
  },
  primaryQuickRow: {
    flexDirection: 'row',
    gap: 10,
  },
  primaryQuickPill: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: 18,
    paddingHorizontal: 12,
    paddingVertical: 12,
    gap: 8,
    borderWidth: 1,
    borderColor: Colors.borderSoft,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  primaryQuickIcon: {
    width: 34,
    height: 34,
    borderRadius: 11,
    backgroundColor: Colors.amberSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryQuickText: {
    flex: 1,
    fontSize: 13.5,
    fontWeight: '700',
    color: Colors.primary,
  },
  sectionWrap: {
    gap: 10,
  },
  sectionHeaderTitle: {
    fontSize: 11.5,
    fontWeight: '800',
    color: Colors.textSecondary,
    letterSpacing: 0.8,
  },
  adaptiveCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: 20,
    padding: 14,
    gap: 12,
    borderWidth: 1,
    borderColor: Colors.amberBorder,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  adaptiveIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.amberSoft,
    borderWidth: 1.5,
    borderColor: Colors.amberBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  adaptiveTextWrap: {
    flex: 1,
  },
  adaptiveTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: Colors.primary,
    marginBottom: 2,
  },
  adaptiveSub: {
    fontSize: 12,
    color: Colors.textSecondary,
    lineHeight: 17,
  },
  activeTripCard: {
    backgroundColor: Colors.card,
    borderRadius: 20,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    borderWidth: 1,
    borderColor: Colors.borderSoft,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  activeTripImg: {
    width: 66,
    height: 70,
    borderRadius: 14,
  },
  activeTripInfo: {
    flex: 1,
  },
  activeTripEyebrow: {
    fontSize: 10,
    fontWeight: '800',
    color: Colors.secondary,
    letterSpacing: 0.6,
  },
  activeTripDest: {
    fontSize: 16.5,
    fontWeight: '800',
    color: Colors.primary,
    marginVertical: 2,
  },
  activeTripStay: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  cardArrowBadge: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: Colors.amberSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryQuickRow: {
    flexDirection: 'row',
    gap: 10,
  },
  secondaryQuickBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: 12,
    gap: 8,
    borderWidth: 1,
    borderColor: Colors.borderSoft,
  },
  secondaryQuickIcon: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryQuickText: {
    flex: 1,
    fontSize: 13,
    fontWeight: '700',
    color: Colors.text,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  sectionEyebrow: {
    fontSize: 10,
    fontWeight: '800',
    color: Colors.textSecondary,
    letterSpacing: 0.8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.primary,
    marginTop: 2,
  },
  seeAllText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: Colors.primary,
  },
  destStrip: {
    gap: 12,
  },
  destStripCard: {
    width: 142,
    height: 182,
    borderRadius: 20,
    overflow: 'hidden',
    position: 'relative',
    justifyContent: 'flex-end',
    padding: 12,
    backgroundColor: Colors.primary,
  },
  destStripImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
  },
  destStripOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 92,
    backgroundColor: 'rgba(7, 21, 51, 0.72)',
  },
  destStripName: {
    color: Colors.white,
    fontSize: 15,
    fontWeight: '800',
  },
  destStripSub: {
    color: 'rgba(255, 255, 255, 0.85)',
    fontSize: 11,
    marginTop: 2,
  },
  commTitleGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  communityCard: {
    backgroundColor: Colors.card,
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.borderSoft,
    gap: 12,
  },
  commAuthorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  commAvatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  commAvatarText: {
    color: Colors.white,
    fontSize: 13,
    fontWeight: '800',
  },
  commAuthorInfo: {
    flex: 1,
  },
  commAuthorName: {
    fontSize: 14,
    fontWeight: '800',
    color: Colors.text,
  },
  commTime: {
    fontSize: 11,
    color: Colors.textSecondary,
  },
  commPostBodyRow: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
    marginVertical: 2,
  },
  commPostText: {
    flex: 1,
    fontSize: 13,
    color: '#334155',
    lineHeight: 19,
  },
  commPostThumb: {
    width: 88,
    height: 96,
    borderRadius: 14,
  },
  commActionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    borderTopWidth: 1,
    borderTopColor: Colors.borderSoft,
    paddingTop: 10,
  },
  commActionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  commActionText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  sampleBadge: {
    marginLeft: 'auto',
    fontSize: 11,
    color: Colors.textSecondary,
    backgroundColor: Colors.surfaceMuted,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
});
