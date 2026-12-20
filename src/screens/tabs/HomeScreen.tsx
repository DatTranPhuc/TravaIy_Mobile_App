import React, { useEffect, useRef, useState } from 'react';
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
  Heart,
  HelpCircle,
  Map,
  MessageCircle,
  Search,
  Share2,
  Users,
} from 'lucide-react-native';
import { LocalImages } from '../../assets/images';
import { AppBackground } from '../../components/AppBackground';
import { LumiGuideModal } from '../../components/LumiGuideModal';
import { NotificationsSheet } from '../../components/NotificationsSheet';
import { MOCK_DESTINATIONS, MOCK_NOTIFICATIONS } from '../../data/mockData';
import { currentTripDay } from '../../features/travel/coreLoop';
import { images, STAYS } from '../../features/travel/fixtures';
import { useTravel } from '../../features/travel/TravelContext';
import type { MainTabScreenProps } from '../../navigation/types';
import { Colors } from '../../theme/colors';
import { resolveImageSource } from '../../theme/imageHelper';
import type { NotificationItem } from '../../types/travel';

const DEST_STRIP_ITEMS = [
  { id: 'tphcm', title: 'TP. Hồ Chí Minh', image: images.town },
  { id: 'vungtau', title: 'Vũng Tàu', image: images.beach },
];

export const HomeScreen: React.FC<MainTabScreenProps<'HomeTab'>> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const {
    plan,
    setWizardData,
    likedPosts,
    toggleLike,
    adaptive,
    readAdaptive,
    autoGuidePending,
    setAutoGuidePending,
  } = useTravel();
  const [notifVisible, setNotifVisible] = useState(false);
  const [guideVisible, setGuideVisible] = useState(false);
  const [notifications, setNotifications] = useState<NotificationItem[]>(MOCK_NOTIFICATIONS);

  const scrollRef = useRef<React.ComponentRef<typeof ScrollView> | null>(null);
  const heroBtnRef = useRef<React.ComponentRef<typeof View> | null>(null);
  const quickRowRef = useRef<React.ComponentRef<typeof View> | null>(null);
  const activeTripRef = useRef<React.ComponentRef<typeof View> | null>(null);
  const communityRef = useRef<React.ComponentRef<typeof View> | null>(null);
  const helpBtnRef = useRef<React.ComponentRef<typeof View> | null>(null);

  const handleGuideStepChange = (stepIndex: number) => {
    if (stepIndex === 0 || stepIndex === 1 || stepIndex === 4) {
      scrollRef.current?.scrollTo({ y: 0, animated: false });
    } else if (stepIndex === 2) {
      scrollRef.current?.scrollTo({ y: 120, animated: false });
    } else if (stepIndex === 3) {
      scrollRef.current?.scrollTo({ y: 340, animated: false });
    }
  };

  useEffect(() => {
    if (autoGuidePending) {
      setGuideVisible(true);
      setAutoGuidePending(false);
    }
  }, [autoGuidePending, setAutoGuidePending]);

  const stay = STAYS.find((s) => s.id === plan.stayId);
  const unreadCount =
    notifications.filter((n) => !n.isRead).length + (adaptive?.unread ? 1 : 0);

  const handleSelectDestination = (destId: string) => {
    const dest = MOCK_DESTINATIONS.find((x) => x.id === destId);
    if (!dest) return;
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
    readAdaptive();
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

      {/* Top Header matching home-top */}
      <View style={[styles.header, { paddingTop: Math.max(insets.top, 12) + 6 }]}>
        <View style={styles.headerLeft}>
          <Image
            source={LocalImages.logoFull}
            style={styles.logoFull}
            resizeMode="contain"
          />
          <Text style={styles.headerTagline}>Đến một nơi. Mang về nhiều điều.</Text>
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <TouchableOpacity
            style={styles.bellButton}
            onPress={() => {
              setNotifVisible(true);
              readAdaptive();
            }}
            activeOpacity={0.8}
            accessibilityLabel="Thông báo"
          >
            <Bell size={21} color="#FFA62B" strokeWidth={2} />
            {unreadCount > 0 && <View style={styles.bellDot} />}
          </TouchableOpacity>
          <View ref={helpBtnRef} collapsable={false}>
            <TouchableOpacity
              style={styles.bellButton}
              onPress={() => setGuideVisible(true)}
              activeOpacity={0.8}
              accessibilityLabel="Hướng dẫn Lumi"
            >
              <HelpCircle size={20} color="#FFA62B" strokeWidth={2} />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <ScrollView
        ref={scrollRef}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Search Pill */}
        <TouchableOpacity
          style={styles.searchPill}
          onPress={() => navigation.navigate('SearchFilter')}
          activeOpacity={0.85}
        >
          <Search size={17} color="#FFA62B" strokeWidth={2} />
          <Text style={styles.searchPlaceholder}>Bạn muốn đi đâu?</Text>
          <View style={styles.searchArrow}>
            <ArrowUpRight size={16} color="#FFA62B" strokeWidth={2.2} />
          </View>
        </TouchableOpacity>

        {/* Hero Cinematic Card */}
        <View style={styles.heroCard}>
          <Image
            source={resolveImageSource(images.hero)}
            style={styles.heroImage}
            resizeMode="cover"
          />
          <Svg style={StyleSheet.absoluteFill} width="100%" height="100%">
            <Defs>
              <SvgLinearGradient id="heroDarkOverlay" x1="0" y1="0" x2="0" y2="1">
                <Stop offset="0.15" stopColor="#092d40" stopOpacity="0" />
                <Stop offset="1" stopColor="#092d40" stopOpacity="0.92" />
              </SvgLinearGradient>
            </Defs>
            <Rect width="100%" height="100%" fill="url(#heroDarkOverlay)" />
          </Svg>

          <Text style={styles.heroCaption}>VIỆT NAM · ẢNH MINH HỌA</Text>

          <View style={styles.heroCopy}>
            <Text style={styles.heroEyebrow}>CHUYẾN ĐI TIẾP THEO</Text>
            <Text style={styles.heroTitle}>{'Khám phá\nViệt Nam.'}</Text>
            <Text style={styles.heroSub}>
              {'Chọn nơi muốn đến.\nLên lịch theo cách của bạn.'}
            </Text>

            <View ref={heroBtnRef} collapsable={false} style={{ alignSelf: 'flex-start' }}>
              <TouchableOpacity
                style={styles.heroBtn}
                onPress={() => navigation.navigate('WizardDestination')}
                activeOpacity={0.88}
              >
                <Text style={styles.heroBtnText}>Chọn điểm đến</Text>
                <View style={styles.heroArrow}>
                  <ArrowUpRight size={15} color="#FFA62B" strokeWidth={2.4} />
                </View>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Quick Links Row */}
        <View ref={quickRowRef} collapsable={false} style={styles.quickRow}>
          <TouchableOpacity
            style={styles.quickCardBlue}
            onPress={() => navigation.navigate('Stays')}
            activeOpacity={0.85}
          >
            <Building2 size={20} color="#FFA62B" strokeWidth={1.9} />
            <Text style={styles.quickLabelBlue}>Tìm chỗ ở</Text>
            <ChevronRight size={16} color="#FFA62B" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickCardGold}
            onPress={() => navigation.navigate('JournalAlbum')}
            activeOpacity={0.85}
          >
            <Map size={20} color="#FFA62B" strokeWidth={1.9} />
            <Text style={styles.quickLabelGold}>Bản đồ ảnh</Text>
            <ChevronRight size={16} color="#FFA62B" />
          </TouchableOpacity>
        </View>

        {/* Active Trip Resume Card */}
        <View ref={activeTripRef} collapsable={false}>
          <TouchableOpacity
            style={styles.activeTripCard}
            onPress={() =>
              navigation.navigate(
                currentTripDay(plan) !== null ? 'TodaySchedule' : 'TripOverview'
              )
            }
            activeOpacity={0.85}
          >
            <Image
              source={resolveImageSource(plan.coverImage || images.hero)}
              style={styles.activeTripThumb}
              resizeMode="cover"
            />
            <View style={styles.activeTripInfo}>
              <Text style={styles.activeTripEyebrow}>TIẾP TỤC LÊN KẾ HOẠCH</Text>
              <Text style={styles.activeTripTitle} numberOfLines={1}>
                {plan.destination} · {plan.days} ngày
              </Text>
              <Text style={styles.activeTripStay} numberOfLines={1}>
                {stay ? stay.name : 'Chọn chỗ ở để gợi ý lộ trình'}
              </Text>
            </View>
            <ArrowUpRight size={19} color="#FFA62B" strokeWidth={2} />
          </TouchableOpacity>
        </View>

        {/* Community Preview */}
        <View style={styles.sectionHeader}>
          <View style={styles.sectionTitleLeft}>
            <Users size={20} color="#FFA62B" strokeWidth={2.1} />
            <Text style={styles.sectionHeadingBlue}>Cộng đồng TravAIy</Text>
          </View>
          <TouchableOpacity
            style={styles.seeMoreBtn}
            onPress={() => navigation.navigate('CommunityFeed')}
          >
            <Text style={styles.seeMoreText}>Xem thêm</Text>
            <ChevronRight size={14} color="#FFA62B" />
          </TouchableOpacity>
        </View>

        <View ref={communityRef} collapsable={false} style={styles.communityCard}>
          <View style={styles.communityAuthorRow}>
            <View style={styles.communityAvatar}>
              <Text style={styles.communityAvatarText}>LC</Text>
            </View>
            <View style={styles.communityAuthorMeta}>
              <Text style={styles.communityAuthorName}>Linh Chi</Text>
              <Text style={styles.communityAuthorTime}>
                2 giờ trước · Bãi Sau, Vũng Tàu
              </Text>
            </View>
            <TouchableOpacity
              onPress={() => navigation.navigate('CommunityFeed')}
              style={styles.communityExpandBtn}
              accessibilityLabel="Mở bài của Linh Chi"
            >
              <ArrowUpRight size={17} color="#4A5F7A" />
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.communityBodyRow}
            onPress={() => navigation.navigate('CommunityFeed')}
            activeOpacity={0.85}
          >
            <Text style={styles.communityQuote}>
              Hoàng hôn ở Vũng Tàu thật sự đẹp ngoài mong đợi! Gió biển mát rượi, hải sản tươi ngon.
            </Text>
            <Image
              source={resolveImageSource(images.beach)}
              style={styles.communityPhoto}
              resizeMode="cover"
            />
          </TouchableOpacity>

          <View style={styles.communityActions}>
            <TouchableOpacity
              style={styles.communityActionBtn}
              onPress={() => toggleLike('post-1')}
            >
              <Heart
                size={18}
                color="#9C3E4B"
                fill={likedPosts['post-1'] ? '#9C3E4B' : 'none'}
              />
              <Text style={styles.communityLikeText}>
                {likedPosts['post-1'] ? 244 : 243}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.communityActionBtn}
              onPress={() => navigation.navigate('CommunityFeed')}
            >
              <MessageCircle size={17} color="#454652" />
              <Text style={styles.communityActionText}>32</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.communityActionBtn}
              onPress={() => navigation.navigate('CommunityFeed')}
            >
              <Share2 size={17} color="#454652" />
            </TouchableOpacity>
            <Text style={styles.communitySampleTag}>Bài mẫu</Text>
          </View>
        </View>

        {/* Destination Strip */}
        <View style={[styles.sectionHeader, { marginTop: 26 }]}>
          <View>
            <Text style={styles.stripEyebrow}>THÊM MỘT LÝ DO ĐỂ ĐI</Text>
            <Text style={styles.sectionHeading}>Gợi ý điểm đến</Text>
          </View>
          <TouchableOpacity
            style={styles.seeMoreBtn}
            onPress={() => navigation.navigate('ExploreTab')}
          >
            <Text style={styles.seeMoreText}>Xem thêm</Text>
            <ChevronRight size={14} color="#454652" />
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.destStrip}
        >
          {DEST_STRIP_ITEMS.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.destCard}
              onPress={() => handleSelectDestination(item.id)}
              activeOpacity={0.88}
            >
              <Image
                source={resolveImageSource(item.image)}
                style={styles.destCardImage}
                resizeMode="cover"
              />
              <Svg style={StyleSheet.absoluteFill} width="100%" height="100%">
                <Defs>
                  <SvgLinearGradient id={`grad-${item.id}`} x1="0" y1="0" x2="0" y2="1">
                    <Stop offset="0.4" stopColor="#102a3f" stopOpacity="0" />
                    <Stop offset="1" stopColor="#102a3f" stopOpacity="0.82" />
                  </SvgLinearGradient>
                </Defs>
                <Rect width="100%" height="100%" fill={`url(#grad-${item.id})`} />
              </Svg>
              <Text style={styles.destCardTitle}>{item.title}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Saved Link Footer */}
        <TouchableOpacity
          style={styles.savedLinkCard}
          onPress={() => navigation.navigate('Wishlist')}
          activeOpacity={0.85}
        >
          <Text style={styles.savedLinkText}>Những địa điểm bạn muốn ghé</Text>
          <ArrowUpRight size={18} color="#FFA62B" />
        </TouchableOpacity>
      </ScrollView>

      <NotificationsSheet
        visible={notifVisible}
        notifications={notifications}
        onClose={() => setNotifVisible(false)}
        onMarkAllRead={handleMarkAllRead}
        onSelectNotification={handleSelectNotification}
      />

      <LumiGuideModal
        visible={guideVisible}
        onClose={() => setGuideVisible(false)}
        targetRefs={[heroBtnRef, quickRowRef, activeTripRef, communityRef, helpBtnRef]}
        onStepChange={handleGuideStepChange}
      />
    </AppBackground>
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
    paddingHorizontal: 20,
    paddingBottom: 10,
    backgroundColor: 'transparent',
  },
  headerLeft: {
    flex: 1,
  },
  logoFull: {
    height: 44,
    width: 122,
    marginLeft: -4,
  },
  headerTagline: {
    fontSize: 10,
    color: '#4A5F7A',
    marginTop: 2,
  },
  bellButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
    position: 'relative',
  },
  bellDot: {
    position: 'absolute',
    right: 9,
    top: 8,
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: '#F1B94C',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 6,
    paddingBottom: 118,
  },
  searchPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    backgroundColor: Colors.white,
    borderRadius: 30,
    paddingVertical: 10,
    paddingHorizontal: 14,
    marginBottom: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 2,
  },
  searchPlaceholder: {
    flex: 1,
    fontSize: 12,
    color: '#4A5F7A',
    fontWeight: '500',
  },
  searchArrow: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#F4F8FD',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroCard: {
    height: 325,
    borderRadius: 26,
    overflow: 'hidden',
    backgroundColor: '#264c57',
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroCaption: {
    position: 'absolute',
    top: 17,
    left: 19,
    color: 'rgba(255,255,255,0.72)',
    fontSize: 8.5,
    letterSpacing: 1.5,
    fontWeight: '700',
  },
  heroCopy: {
    position: 'absolute',
    left: 22,
    right: 22,
    bottom: 22,
  },
  heroEyebrow: {
    fontSize: 9,
    letterSpacing: 2,
    color: '#EFF3FF',
    fontWeight: '700',
  },
  heroTitle: {
    fontSize: 38,
    lineHeight: 42,
    letterSpacing: -1.5,
    fontWeight: '800',
    color: Colors.white,
    marginTop: 8,
    marginBottom: 10,
  },
  heroSub: {
    fontSize: 11.5,
    lineHeight: 19,
    color: '#EFF3FF',
  },
  heroBtn: {
    marginTop: 16,
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    backgroundColor: Colors.white,
    borderRadius: 30,
    paddingVertical: 7,
    paddingLeft: 16,
    paddingRight: 8,
  },
  heroBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0F2C59',
  },
  heroArrow: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#EFF3FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickRow: {
    flexDirection: 'row',
    gap: 10,
    marginVertical: 16,
  },
  quickCardBlue: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 15,
    paddingHorizontal: 12,
    borderRadius: 17,
    backgroundColor: Colors.white,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 2,
  },
  quickLabelBlue: {
    flex: 1,
    fontSize: 12,
    fontWeight: '700',
    color: '#0F2C59',
  },
  quickCardGold: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 15,
    paddingHorizontal: 12,
    borderRadius: 17,
    backgroundColor: Colors.white,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 2,
  },
  quickLabelGold: {
    flex: 1,
    fontSize: 12,
    fontWeight: '700',
    color: '#0F2C59',
  },
  activeTripCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 10,
    backgroundColor: Colors.white,
    borderRadius: 18,
    marginTop: 4,
    marginBottom: 26,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 2,
  },
  activeTripThumb: {
    width: 52,
    height: 58,
    borderRadius: 12,
  },
  activeTripInfo: {
    flex: 1,
    minWidth: 0,
  },
  activeTripEyebrow: {
    fontSize: 8.5,
    fontWeight: '700',
    letterSpacing: 1,
    color: '#454652',
  },
  activeTripTitle: {
    fontSize: 14.5,
    fontWeight: '800',
    color: '#0F2C59',
    marginTop: 4,
    marginBottom: 2,
  },
  activeTripStay: {
    fontSize: 10.5,
    color: '#4A5F7A',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  sectionTitleLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  sectionHeadingBlue: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F2C59',
  },
  sectionHeading: {
    fontSize: 17,
    fontWeight: '800',
    color: '#0F2C59',
    marginTop: 2,
  },
  stripEyebrow: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.4,
    color: '#454652',
  },
  seeMoreBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    paddingVertical: 6,
  },
  seeMoreText: {
    fontSize: 11,
    color: '#454652',
    fontWeight: '600',
  },
  communityCard: {
    padding: 15,
    borderRadius: 21,
    backgroundColor: Colors.white,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 2,
  },
  communityAuthorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  communityAvatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#EFF3FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  communityAvatarText: {
    fontSize: 11.5,
    fontWeight: '800',
    color: '#454652',
  },
  communityAuthorMeta: {
    flex: 1,
  },
  communityAuthorName: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#0F2C59',
  },
  communityAuthorTime: {
    fontSize: 9.5,
    color: '#4A5F7A',
    marginTop: 2,
  },
  communityExpandBtn: {
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  communityBodyRow: {
    flexDirection: 'row',
    gap: 12,
    marginVertical: 13,
  },
  communityQuote: {
    flex: 1,
    fontSize: 12,
    lineHeight: 20,
    color: '#454652',
  },
  communityPhoto: {
    width: 88,
    height: 99,
    borderRadius: 11,
  },
  communityActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  communityActionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    minHeight: 32,
  },
  communityLikeText: {
    fontSize: 11,
    color: '#9C3E4B',
    fontWeight: '600',
  },
  communityActionText: {
    fontSize: 11,
    color: '#454652',
    fontWeight: '600',
  },
  communitySampleTag: {
    marginLeft: 'auto',
    fontSize: 9.5,
    color: '#4A5F7A',
  },
  destStrip: {
    gap: 10,
    paddingBottom: 4,
  },
  destCard: {
    width: 155,
    height: 175,
    borderRadius: 18,
    overflow: 'hidden',
    position: 'relative',
  },
  destCardImage: {
    width: '100%',
    height: '100%',
  },
  destCardTitle: {
    position: 'absolute',
    bottom: 14,
    left: 14,
    right: 12,
    color: Colors.white,
    fontSize: 16,
    fontWeight: '800',
  },
  savedLinkCard: {
    marginTop: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 17,
    backgroundColor: Colors.white,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 2,
  },
  savedLinkText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#0F2C59',
  },
});
