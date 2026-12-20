import React, { useRef, useState } from 'react';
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
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  Heart,
  HelpCircle,
  Map,
  MapPin,
  Mic,
  Search,
  SlidersHorizontal,
  Star,
  X,
} from 'lucide-react-native';
import { LocalImages } from '../../assets/images';
import { AppBackground } from '../../components/AppBackground';
import { LumiGuideModal } from '../../components/LumiGuideModal';
import { MOCK_DESTINATIONS, MOCK_PLACES } from '../../data/mockData';
import { images, STAYS } from '../../features/travel/fixtures';
import { EXPLORE_GUIDE } from '../../features/travel/lumiGuides';
import { useTravel } from '../../features/travel/TravelContext';
import { Colors } from '../../theme/colors';
import { resolveImageSource } from '../../theme/imageHelper';

const CATEGORY_CHIPS = [
  { id: 'Tất cả', thumb: null },
  { id: 'Khách sạn', thumb: images.room },
  { id: 'Ăn uống', thumb: images.food },
  { id: 'Cà phê', thumb: images.room2 },
  { id: 'Biển', thumb: images.beach },
  { id: 'Núi', thumb: images.hero },
  { id: 'Check-in', thumb: images.town },
];

export const ExploreScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { setWizardData } = useTravel();
  const [activeTab, setActiveTab] = useState<'trending' | 'nearby' | 'ai'>('trending');
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');
  const [searchQuery, setSearchQuery] = useState('');
  const [showVoiceModal, setShowVoiceModal] = useState(false);
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [selectedCollection, setSelectedCollection] = useState('Muốn đi Vũng Tàu');
  const [guideVisible, setGuideVisible] = useState(false);

  const headerActionsRef = useRef<React.ComponentRef<typeof View> | null>(null);
  const searchBarRef = useRef<React.ComponentRef<typeof View> | null>(null);
  const categoryRowRef = useRef<React.ComponentRef<typeof View> | null>(null);

  const handleSelectDest = (dest: (typeof MOCK_DESTINATIONS)[0]) => {
    setWizardData((prev) => ({
      ...prev,
      destination: dest.title.includes('Vũng Tàu') || dest.location.includes('Vũng Tàu') ? 'Vũng Tàu' : 'TP. Hồ Chí Minh',
      destinationTagline: dest.tagline,
      destinationImage: dest.image,
    }));
    navigation.navigate('WizardDestination');
  };

  const filteredDestinations = MOCK_DESTINATIONS.filter((d) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return d.title.toLowerCase().includes(q) || d.location.toLowerCase().includes(q);
  });

  const filteredPlaces = MOCK_PLACES.filter((p) => {
    const matchCat =
      selectedCategory === 'Tất cả' ||
      p.category.toLowerCase().includes(selectedCategory.toLowerCase()) ||
      p.tags.some((t) => t.toLowerCase().includes(selectedCategory.toLowerCase()));
    const matchSearch =
      !searchQuery.trim() ||
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.city.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <AppBackground>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View style={[styles.header, { paddingTop: Math.max(insets.top, 10) + 6 }]}>
        <View style={styles.headerTopRow}>
          <Text style={styles.headerTitle}>Khám phá</Text>

          <View ref={headerActionsRef} collapsable={false} style={styles.headerActions}>
            <TouchableOpacity
              style={styles.mapPill}
              onPress={() => navigation.navigate('MapView')}
              activeOpacity={0.85}
            >
              <Map size={14} color="#FFA62B" />
              <Text style={styles.mapPillText}>Bản đồ</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.bookmarkBtn}
              onPress={() => navigation.navigate('Wishlist')}
              activeOpacity={0.85}
              accessibilityLabel="Travel Wishlist"
            >
              <Bookmark size={17} color="#FFA62B" />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.bookmarkBtn}
              onPress={() => setGuideVisible(true)}
              activeOpacity={0.85}
              accessibilityLabel="Hướng dẫn Lumi"
            >
              <HelpCircle size={17} color="#FFA62B" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Search Input */}
        <View ref={searchBarRef} collapsable={false} style={styles.searchBar}>
          <Search size={17} color="#FFA62B" />
          <TextInput
            style={styles.searchInput}
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Tìm điểm đến, món ngon, trải nghiệm..."
            placeholderTextColor="#4A5F7A"
          />
          <TouchableOpacity onPress={() => setShowVoiceModal(true)} style={styles.searchToolBtn}>
            <Mic size={17} color="#FFA62B" />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => navigation.navigate('SearchFilter')}
            style={styles.searchToolBtn}
          >
            <SlidersHorizontal size={17} color="#FFA62B" />
          </TouchableOpacity>
        </View>

        {/* Category Chips */}
        <View ref={categoryRowRef} collapsable={false}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsScroll}
        >
          {CATEGORY_CHIPS.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <TouchableOpacity
                key={cat.id}
                style={[styles.chip, active && styles.chipActive]}
                onPress={() => {
                  if (cat.id === 'Khách sạn') {
                    navigation.navigate('Stays');
                  } else {
                    setSelectedCategory(cat.id);
                  }
                }}
                activeOpacity={0.85}
              >
                {cat.thumb && (
                  <Image source={resolveImageSource(cat.thumb)} style={styles.chipThumb} />
                )}
                <Text style={[styles.chipText, active && styles.chipTextActive]}>{cat.id}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Tabs Row */}
        <View style={styles.tabsRow}>
          <View style={styles.tabsLeft}>
            {(
              [
                ['trending', 'Thịnh hành'],
                ['nearby', 'Gần bạn'],
                ['ai', 'Gợi ý AI'],
              ] as const
            ).map(([key, label]) => {
              const active = activeTab === key;
              return (
                <TouchableOpacity
                  key={key}
                  style={styles.tabBtn}
                  onPress={() => setActiveTab(key)}
                >
                  <Text style={[styles.tabText, active && styles.tabTextActive]}>{label}</Text>
                  {active && (
                    <View
                      style={[
                        styles.tabUnderline,
                        key === 'ai' && { backgroundColor: '#F1B94C' },
                      ]}
                    />
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
          <TouchableOpacity onPress={() => navigation.navigate('MapView')}>
            <Text style={styles.viewMapLink}>
              Xem bản đồ <Text style={{ color: '#F1B94C' }}>›</Text>
            </Text>
          </TouchableOpacity>
        </View>

        {activeTab === 'ai' && (
          <View style={styles.aiBanner}>
            <Image
              source={LocalImages.mascotIdea}
              style={styles.aiMascot}
              resizeMode="contain"
            />
            <View style={styles.aiCopy}>
              <Text style={styles.aiEyebrow}>● GỢI Ý TỪ LUMI</Text>
              <Text style={styles.aiTitle}>Điểm đến phù hợp với bạn</Text>
              <Text style={styles.aiSub}>
                Được cá nhân hoá theo lịch trình và phong cách du lịch của bạn.
              </Text>
            </View>
          </View>
        )}

        {selectedCategory !== 'Tất cả' ? (
          <View style={styles.placesList}>
            {filteredPlaces.map((place) => (
              <TouchableOpacity
                key={place.id}
                style={styles.placeCard}
                onPress={() => navigation.navigate('PlaceDetail', { place })}
                activeOpacity={0.88}
              >
                <Image
                  source={resolveImageSource(place.images[0])}
                  style={styles.placeThumb}
                />
                <View style={styles.placeBody}>
                  <Text style={styles.placeCat}>{place.category} · {place.city}</Text>
                  <Text style={styles.placeName} numberOfLines={1}>
                    {place.name}
                  </Text>
                  <Text style={styles.placeAddr} numberOfLines={1}>
                    {place.address}
                  </Text>
                  <Text style={styles.placePrice}>{place.priceRange}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        ) : (
          <>
            {/* Stays Horizontal Carousel */}
            <View style={styles.staysHeader}>
              <View>
                <Text style={styles.staysEyebrow}>NƠI NGHỈ CHO CHUYẾN ĐI</Text>
                <Text style={styles.staysTitle}>Khách sạn & chỗ ở</Text>
              </View>
              <TouchableOpacity
                style={styles.staysAllBtn}
                onPress={() => navigation.navigate('Stays')}
              >
                <Text style={styles.staysAllText}>Xem tất cả</Text>
                <ArrowUpRight size={15} color="#0F2C59" />
              </TouchableOpacity>
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.staysRow}
            >
              {STAYS.map((s) => (
                <TouchableOpacity
                  key={s.id}
                  style={styles.stayCard}
                  onPress={() => navigation.navigate('StayDetail', { stayId: s.id })}
                  activeOpacity={0.88}
                >
                  <Image
                    source={resolveImageSource(s.image)}
                    style={styles.stayImg}
                    resizeMode="cover"
                  />
                  <View style={styles.stayBody}>
                    <Text style={styles.stayMeta}>
                      {s.type} · {s.rating} ★
                    </Text>
                    <Text style={styles.stayName} numberOfLines={1}>
                      {s.name}
                    </Text>
                    <Text style={styles.stayArea} numberOfLines={1}>
                      {s.area}
                    </Text>
                    <Text style={styles.stayPrice}>
                      Từ {s.price.toLocaleString('vi-VN')}đ{' '}
                      <Text style={styles.stayPerNight}>/đêm · tham khảo</Text>
                    </Text>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <Text style={styles.stayFootnote}>
              Giá phòng biến động liên tục theo thời điểm thực tế. Mức giá hiển thị mang tính chất tham khảo để dự trù kế hoạch.
            </Text>

            {/* Destinations Feed */}
            <View style={styles.destList}>
              {filteredDestinations.map((dest) => (
                <TouchableOpacity
                  key={dest.id}
                  style={styles.destCard}
                  onPress={() => handleSelectDest(dest)}
                  activeOpacity={0.9}
                >
                  <View style={styles.destImgWrap}>
                    <Image
                      source={resolveImageSource(dest.image)}
                      style={styles.destImg}
                      resizeMode="cover"
                    />
                    <Svg style={StyleSheet.absoluteFill} width="100%" height="100%">
                      <Defs>
                        <SvgLinearGradient id={`exp-${dest.id}`} x1="0" y1="0" x2="0" y2="1">
                          <Stop offset="0.3" stopColor="#000" stopOpacity="0" />
                          <Stop offset="1" stopColor="#000" stopOpacity="0.8" />
                        </SvgLinearGradient>
                      </Defs>
                      <Rect width="100%" height="100%" fill={`url(#exp-${dest.id})`} />
                    </Svg>
                    <TouchableOpacity
                      style={styles.heartBtn}
                      onPress={() => setShowSaveModal(true)}
                      accessibilityLabel="Yêu thích"
                    >
                      <Heart size={19} color="#F43F5E" fill="#F43F5E" />
                    </TouchableOpacity>
                    <View style={styles.destImgOverlay}>
                      <Text style={styles.destTitle}>{dest.title}</Text>
                      <Text style={styles.destRegion}>{dest.region}</Text>
                    </View>
                  </View>

                  <View style={styles.destFooter}>
                    <View style={styles.destTagRow}>
                      <MapPin size={15} color="#0F2C59" />
                      <Text style={styles.destTagline} numberOfLines={1}>
                        {dest.tagline}
                      </Text>
                    </View>
                    <View style={styles.ratingPill}>
                      <Star size={14} color="#F1B94C" fill="#F1B94C" />
                      <Text style={styles.ratingVal}>{dest.rating}</Text>
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </>
        )}

        {/* Saved Wishlist Banner */}
        <TouchableOpacity
          style={styles.wishlistBanner}
          onPress={() => navigation.navigate('Wishlist')}
          activeOpacity={0.88}
        >
          <View style={styles.wishlistLeft}>
            <View style={styles.wishlistIcon}>
              <Bookmark size={19} color="#0F2C59" fill="#0F2C59" />
            </View>
            <View>
              <Text style={styles.wishlistTitle}>Địa điểm đã lưu của bạn</Text>
              <Text style={styles.wishlistSub}>32 địa điểm đang chờ khám phá</Text>
            </View>
          </View>
          <View style={styles.wishlistArrow}>
            <ArrowRight size={17} color="#64748B" />
          </View>
        </TouchableOpacity>
      </ScrollView>

      {/* Voice Modal */}
      <Modal
        visible={showVoiceModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowVoiceModal(false)}
      >
        <Pressable style={styles.modalBackdrop} onPress={() => setShowVoiceModal(false)}>
          <Pressable
            style={[styles.modalSheet, { paddingBottom: Math.max(insets.bottom, 16) + 12 }]}
            onPress={(e) => e.stopPropagation()}
          >
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Tìm kiếm bằng giọng nói</Text>
              <TouchableOpacity onPress={() => setShowVoiceModal(false)}>
                <X size={20} color="#64748B" />
              </TouchableOpacity>
            </View>
            <View style={styles.voiceStage}>
              <View style={styles.voiceCircle}>
                <Mic size={28} color={Colors.white} />
              </View>
              <Text style={styles.voiceListening}>Đang lắng nghe...</Text>
              <Text style={styles.voiceHint}>
                Hãy nói điểm đến hoặc trải nghiệm bạn muốn tìm
              </Text>
            </View>
            <View style={styles.voiceChips}>
              {['Cà phê view Sài Gòn', 'Hải sản ngon Vũng Tàu', 'Check-in Bến Bạch Đằng'].map(
                (hint) => (
                  <TouchableOpacity
                    key={hint}
                    style={styles.voiceChip}
                    onPress={() => {
                      setSearchQuery(hint);
                      setShowVoiceModal(false);
                    }}
                  >
                    <Text style={styles.voiceChipText}>{hint}</Text>
                  </TouchableOpacity>
                )
              )}
            </View>
          </Pressable>
        </Pressable>
      </Modal>

      {/* Save Collection Modal */}
      <Modal
        visible={showSaveModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowSaveModal(false)}
      >
        <Pressable style={styles.modalBackdrop} onPress={() => setShowSaveModal(false)}>
          <Pressable
            style={[styles.modalSheet, { paddingBottom: Math.max(insets.bottom, 16) + 12 }]}
            onPress={(e) => e.stopPropagation()}
          >
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Lưu vào bộ sưu tập</Text>
              <TouchableOpacity onPress={() => setShowSaveModal(false)}>
                <X size={20} color="#64748B" />
              </TouchableOpacity>
            </View>
            {[
              { name: 'Muốn đi Vũng Tàu', count: 12 },
              { name: 'Quán cà phê muốn thử', count: 8 },
              { name: 'Biển tuyệt đẹp', count: 15 },
            ].map((c) => {
              const chosen = selectedCollection === c.name;
              return (
                <TouchableOpacity
                  key={c.name}
                  style={styles.colItem}
                  onPress={() => setSelectedCollection(c.name)}
                >
                  <View style={styles.colIcon}>
                    <Text style={styles.colStar}>★</Text>
                  </View>
                  <View style={styles.colCopy}>
                    <Text style={styles.colName}>{c.name}</Text>
                    <Text style={styles.colCount}>{c.count} địa điểm</Text>
                  </View>
                  <View style={[styles.radioOuter, chosen && styles.radioOuterActive]}>
                    {chosen && <View style={styles.radioInner} />}
                  </View>
                </TouchableOpacity>
              );
            })}
            <TouchableOpacity
              style={styles.saveColBtn}
              onPress={() => {
                setShowSaveModal(false);
                Alert.alert('Đã lưu', `Đã thêm vào "${selectedCollection}".`);
              }}
            >
              <Text style={styles.saveColText}>Lưu địa điểm</Text>
            </TouchableOpacity>
          </Pressable>
        </Pressable>
      </Modal>

      <LumiGuideModal
        visible={guideVisible}
        onClose={() => setGuideVisible(false)}
        guideTitle={EXPLORE_GUIDE.title}
        steps={EXPLORE_GUIDE.steps}
        targetRefs={[headerActionsRef, searchBarRef, categoryRowRef]}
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
    backgroundColor: 'transparent',
    paddingHorizontal: 20,
    paddingBottom: 8,
  },
  headerTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#0F2C59',
    letterSpacing: -0.4,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  mapPill: {
    height: 36,
    paddingHorizontal: 12,
    borderRadius: 999,
    backgroundColor: '#F1F5F9',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  mapPillText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0F2C59',
  },
  bookmarkBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Colors.white,
    borderRadius: 999,
    paddingHorizontal: 14,
    height: 44,
    marginTop: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: '#1E293B',
  },
  searchToolBtn: {
    padding: 4,
  },
  chipsScroll: {
    gap: 8,
    paddingTop: 12,
    paddingBottom: 4,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  chipActive: {
    backgroundColor: '#0F2C59',
    borderColor: '#0F2C59',
  },
  chipThumb: {
    width: 20,
    height: 20,
    borderRadius: 10,
  },
  chipText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#475569',
  },
  chipTextActive: {
    color: Colors.white,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 118,
    gap: 16,
  },
  tabsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
    paddingBottom: 8,
  },
  tabsLeft: {
    flexDirection: 'row',
    gap: 16,
  },
  tabBtn: {
    paddingBottom: 6,
    position: 'relative',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#94A3B8',
  },
  tabTextActive: {
    fontWeight: '800',
    color: '#0F2C59',
  },
  tabUnderline: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 2.5,
    borderRadius: 2,
    backgroundColor: '#0F2C59',
  },
  viewMapLink: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0F2C59',
  },
  aiBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#FFFDF2',
    borderWidth: 1,
    borderColor: 'rgba(241, 185, 76, 0.5)',
    borderRadius: 16,
    padding: 13,
  },
  aiMascot: {
    width: 44,
    height: 44,
  },
  aiCopy: {
    flex: 1,
  },
  aiEyebrow: {
    fontSize: 10,
    fontWeight: '800',
    color: '#D97706',
  },
  aiTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1E293B',
    marginTop: 2,
  },
  aiSub: {
    fontSize: 11,
    color: '#475569',
    marginTop: 2,
    lineHeight: 16,
  },
  placesList: {
    gap: 12,
  },
  placeCard: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    borderRadius: 18,
    padding: 10,
    gap: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  placeThumb: {
    width: 82,
    height: 82,
    borderRadius: 13,
  },
  placeBody: {
    flex: 1,
    justifyContent: 'center',
    gap: 3,
  },
  placeCat: {
    fontSize: 10,
    fontWeight: '700',
    color: '#0F2C59',
  },
  placeName: {
    fontSize: 14.5,
    fontWeight: '700',
    color: '#0F172A',
  },
  placeAddr: {
    fontSize: 11,
    color: '#64748B',
  },
  placePrice: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#0F2C59',
  },
  staysHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  staysEyebrow: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.3,
    color: '#454652',
  },
  staysTitle: {
    fontSize: 18.5,
    fontWeight: '800',
    color: '#0F2C59',
    marginTop: 2,
  },
  staysAllBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  staysAllText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#0F2C59',
  },
  staysRow: {
    gap: 13,
    paddingVertical: 2,
  },
  stayCard: {
    width: 236,
    borderRadius: 22,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: '#E8EEFB',
    overflow: 'hidden',
  },
  stayImg: {
    width: '100%',
    height: 148,
  },
  stayBody: {
    padding: 13,
  },
  stayMeta: {
    fontSize: 10,
    color: '#4A5F7A',
  },
  stayName: {
    fontSize: 15,
    fontWeight: '800',
    color: '#0F2C59',
    marginTop: 4,
    marginBottom: 3,
  },
  stayArea: {
    fontSize: 10.5,
    color: '#4A5F7A',
    marginBottom: 10,
  },
  stayPrice: {
    fontSize: 14,
    fontWeight: '800',
    color: '#191C1E',
  },
  stayPerNight: {
    fontSize: 10,
    fontWeight: '400',
    color: '#4A5F7A',
  },
  stayFootnote: {
    fontSize: 10.5,
    lineHeight: 16,
    color: '#4A5F7A',
  },
  destList: {
    gap: 16,
  },
  destCard: {
    backgroundColor: Colors.white,
    borderRadius: 28,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#F1F5F9',
    shadowColor: '#0F2C59',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.07,
    shadowRadius: 16,
    elevation: 3,
  },
  destImgWrap: {
    height: 215,
    position: 'relative',
  },
  destImg: {
    width: '100%',
    height: '100%',
  },
  heartBtn: {
    position: 'absolute',
    top: 14,
    right: 14,
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255,255,255,0.88)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  destImgOverlay: {
    position: 'absolute',
    bottom: 14,
    left: 16,
    right: 16,
  },
  destTitle: {
    fontSize: 21,
    fontWeight: '800',
    color: Colors.white,
  },
  destRegion: {
    fontSize: 12.5,
    color: 'rgba(255,255,255,0.9)',
    marginTop: 2,
  },
  destFooter: {
    paddingHorizontal: 16,
    paddingVertical: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  destTagRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  destTagline: {
    flex: 1,
    fontSize: 12.5,
    fontWeight: '600',
    color: '#0F2C59',
  },
  ratingPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#F8F9FB',
    borderWidth: 1,
    borderColor: '#F1F5F9',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  ratingVal: {
    fontSize: 12.5,
    fontWeight: '800',
    color: '#0F2C59',
  },
  wishlistBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.white,
    borderRadius: 18,
    padding: 15,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  wishlistLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  wishlistIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: 'rgba(10, 22, 128, 0.09)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  wishlistTitle: {
    fontSize: 14.5,
    fontWeight: '700',
    color: '#0F172A',
  },
  wishlistSub: {
    fontSize: 11.5,
    color: '#64748B',
    marginTop: 2,
  },
  wishlistArrow: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(10,22,128,0.28)',
    justifyContent: 'flex-end',
  },
  modalSheet: {
    backgroundColor: Colors.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    gap: 14,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  modalTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#0F172A',
  },
  voiceStage: {
    alignItems: 'center',
    paddingVertical: 18,
    gap: 8,
  },
  voiceCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#0F2C59',
    alignItems: 'center',
    justifyContent: 'center',
  },
  voiceListening: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1E293B',
  },
  voiceHint: {
    fontSize: 12.5,
    color: '#94A3B8',
  },
  voiceChips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  voiceChip: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
  },
  voiceChipText: {
    fontSize: 12,
    color: '#334155',
    fontWeight: '600',
  },
  colItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  colIcon: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: 'rgba(10,22,128,0.09)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  colStar: {
    color: '#0F2C59',
    fontSize: 16,
  },
  colCopy: {
    flex: 1,
  },
  colName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
  },
  colCount: {
    fontSize: 11.5,
    color: '#64748B',
  },
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#94A3B8',
    alignItems: 'center',
    justifyContent: 'center',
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
  saveColBtn: {
    height: 48,
    borderRadius: 999,
    backgroundColor: '#0F2C59',
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveColText: {
    color: Colors.white,
    fontSize: 15,
    fontWeight: '700',
  },
});
