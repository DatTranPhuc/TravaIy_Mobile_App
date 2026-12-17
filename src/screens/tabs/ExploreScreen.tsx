import React, { useState } from 'react';
import {
  Image,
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
  ArrowUpRight,
  Bookmark,
  ChevronRight,
  Heart,
  Map,
  MapPin,
  Mic,
  Search,
  SlidersHorizontal,
  Star,
} from 'lucide-react-native';
import { LocalImages } from '../../assets/images';
import { AppBackground } from '../../components/AppBackground';
import { MOCK_DESTINATIONS, MOCK_PLACES } from '../../data/mockData';
import { STAYS } from '../../features/travel/fixtures';
import { useTravel } from '../../features/travel/TravelContext';
import { Colors } from '../../theme/colors';
import { resolveImageSource } from '../../theme/imageHelper';

const CATEGORY_CHIPS = [
  { id: 'Tất cả', label: 'Tất cả', thumb: null },
  { id: 'Khách sạn', label: 'Khách sạn', thumb: LocalImages.room },
  { id: 'Ăn uống', label: 'Ăn uống', thumb: LocalImages.food },
  { id: 'Cà phê', label: 'Cà phê', thumb: LocalImages.dalatCabin },
  { id: 'Biển', label: 'Biển', thumb: LocalImages.beach },
  { id: 'Núi', label: 'Núi', thumb: LocalImages.bay },
  { id: 'Check-in', label: 'Check-in', thumb: LocalImages.bridge },
];

export const ExploreScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { setWizardData } = useTravel();
  const [activeTab, setActiveTab] = useState<'trending' | 'nearby' | 'ai'>('trending');
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');
  const [search, setSearch] = useState('');
  const [favorites, setFavorites] = useState<string[]>(['danang', 'hoian']);

  const toggleFav = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleSelectDest = (dest: (typeof MOCK_DESTINATIONS)[0]) => {
    setWizardData((prev) => ({
      ...prev,
      destination: dest.title,
      destinationTagline: dest.tagline,
      destinationImage: dest.image,
    }));
    navigation.navigate('WizardDestination');
  };

  const filteredPlaces = MOCK_PLACES.filter((p) => {
    const matchCat =
      selectedCategory === 'Tất cả' ||
      p.category.toLowerCase().includes(selectedCategory.toLowerCase()) ||
      p.tags.some((t) => t.toLowerCase().includes(selectedCategory.toLowerCase()));
    const matchSearch =
      !search.trim() ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.address.toLowerCase().includes(search.toLowerCase()) ||
      p.city.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <AppBackground>
      <StatusBar barStyle="dark-content" />

      {/* Sticky Header */}
      <View style={[styles.header, { paddingTop: Math.max(insets.top, 10) + 6 }]}>
        <View style={styles.headerTopRow}>
          <View>
            <Text style={styles.headerTitle}>Khám phá</Text>
            <Text style={styles.headerSub}>Điểm đến & trải nghiệm du lịch nổi bật</Text>
          </View>

          <View style={styles.headerActions}>
            <TouchableOpacity
              style={styles.mapPill}
              onPress={() => navigation.navigate('MapView')}
              activeOpacity={0.85}
            >
              <Map size={14} color={Colors.white} />
              <Text style={styles.mapPillText}>Bản đồ</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.bookmarkBtn}
              onPress={() => navigation.navigate('Wishlist')}
              activeOpacity={0.8}
            >
              <Bookmark size={17} color={Colors.secondary} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Search Pill */}
        <View style={styles.searchBar}>
          <Search size={17} color={Colors.secondary} />
          <TextInput
            placeholder="Tìm điểm đến, món ngon, trải nghiệm"
            placeholderTextColor={Colors.textSecondary}
            value={search}
            onChangeText={setSearch}
            style={styles.searchInput}
          />
          <TouchableOpacity style={styles.searchIconBtn}>
            <Mic size={16} color={Colors.textSecondary} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.searchIconBtn}
            onPress={() => navigation.navigate('SearchFilter')}
          >
            <SlidersHorizontal size={16} color={Colors.primary} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Image-Thumbnail Category Chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryRow}
        >
          {CATEGORY_CHIPS.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <TouchableOpacity
                key={cat.id}
                style={[styles.categoryChip, isSelected && styles.activeCategoryChip]}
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
                  <Image source={cat.thumb} style={styles.categoryThumb} resizeMode="cover" />
                )}
                <Text
                  style={[
                    styles.categoryChipText,
                    isSelected && styles.activeCategoryChipText,
                  ]}
                >
                  {cat.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Underline Sub-tabs + Xem bản đồ */}
        <View style={styles.tabBar}>
          <View style={styles.tabButtons}>
            <TouchableOpacity
              onPress={() => setActiveTab('trending')}
              style={[styles.tabBtn, activeTab === 'trending' && styles.activeTabBtn]}
            >
              <Text style={[styles.tabText, activeTab === 'trending' && styles.activeTabText]}>
                Thịnh hành
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setActiveTab('nearby')}
              style={[styles.tabBtn, activeTab === 'nearby' && styles.activeTabBtn]}
            >
              <Text style={[styles.tabText, activeTab === 'nearby' && styles.activeTabText]}>
                Gần bạn
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setActiveTab('ai')}
              style={[styles.tabBtn, activeTab === 'ai' && styles.activeTabBtn]}
            >
              <Text style={[styles.tabText, activeTab === 'ai' && styles.activeTabText]}>
                Gợi ý AI
              </Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            onPress={() => navigation.navigate('MapView')}
            style={styles.viewMapLink}
          >
            <Text style={styles.viewMapText}>Xem bản đồ</Text>
            <ChevronRight size={14} color={Colors.primary} />
          </TouchableOpacity>
        </View>

        {/* Mascot Recommendation Banner */}
        <View style={styles.mascotBanner}>
          <Image
            source={LocalImages.mascotMap}
            style={styles.mascotBannerImg}
            resizeMode="contain"
          />
          <View style={styles.mascotBannerContent}>
            <View style={styles.mascotBadgeRow}>
              <View style={styles.pulseDot} />
              <Text style={styles.mascotBadgeText}>GỢI Ý TỪ BÉ SAO LUMI</Text>
            </View>
            <Text style={styles.mascotTitle}>Điểm đến phù hợp với bạn</Text>
            <Text style={styles.mascotSub}>
              Được cá nhân hóa theo phong cách du lịch và khung giờ ưa thích của bạn.
            </Text>
          </View>
        </View>

        {/* Stays Carousel */}
        <View style={styles.sectionWrap}>
          <View style={styles.sectionTitleRow}>
            <View>
              <Text style={styles.eyebrow}>NƠI NGHỈ CHO CHUYẾN ĐI</Text>
              <Text style={styles.sectionHeading}>Khách sạn & chỗ ở</Text>
            </View>
            <TouchableOpacity
              onPress={() => navigation.navigate('Stays')}
              style={styles.seeAllBtn}
            >
              <Text style={styles.seeAllText}>Xem tất cả</Text>
              <ArrowUpRight size={14} color={Colors.secondary} />
            </TouchableOpacity>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalStaysList}
          >
            {STAYS.map((stay) => (
              <TouchableOpacity
                key={stay.id}
                style={styles.stayCard}
                onPress={() => navigation.navigate('StayDetail', { stayId: stay.id })}
                activeOpacity={0.88}
              >
                <Image source={resolveImageSource(stay.image)} style={styles.stayImage} />
                <View style={styles.stayInfo}>
                  <View style={styles.stayTypeRow}>
                    <Text style={styles.stayType}>{stay.type}</Text>
                    <View style={styles.stayRating}>
                      <Star size={11} color={Colors.secondary} fill={Colors.secondary} />
                      <Text style={styles.stayRatingText}>{stay.rating}</Text>
                    </View>
                  </View>
                  <Text style={styles.stayName} numberOfLines={1}>
                    {stay.name}
                  </Text>
                  <Text style={styles.stayArea} numberOfLines={1}>
                    {stay.area}
                  </Text>
                  <Text style={styles.stayPrice}>
                    Từ {stay.price.toLocaleString('vi-VN')}đ{' '}
                    <Text style={styles.stayUnit}>/đêm · tham khảo</Text>
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Filtered Places Quick Strip */}
        <View style={styles.sectionWrap}>
          <View style={styles.sectionTitleRow}>
            <View>
              <Text style={styles.eyebrow}>ĐỊA ĐIỂM CHỌN LỌC</Text>
              <Text style={styles.sectionHeading}>
                Trải nghiệm gợi ý ({filteredPlaces.length})
              </Text>
            </View>
            <TouchableOpacity onPress={() => navigation.navigate('SearchFilter')}>
              <Text style={styles.seeAllText}>Lọc thêm ›</Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalStaysList}
          >
            {filteredPlaces.map((place) => (
              <TouchableOpacity
                key={place.id}
                style={styles.placeCard}
                onPress={() => navigation.navigate('PlaceDetail', { place })}
                activeOpacity={0.88}
              >
                <Image
                  source={resolveImageSource(place.images[0])}
                  style={styles.placeImg}
                  resizeMode="cover"
                />
                <View style={styles.placeBody}>
                  <Text style={styles.placeCat} numberOfLines={1}>
                    {place.category} · {place.rating} ★
                  </Text>
                  <Text style={styles.placeName} numberOfLines={1}>
                    {place.name}
                  </Text>
                  <Text style={styles.placeAddr} numberOfLines={1}>
                    {place.city} · {place.priceRange}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Destinations Feed */}
        <View style={styles.sectionWrap}>
          <View style={styles.sectionTitleRow}>
            <View>
              <Text style={styles.eyebrow}>ĐIỂM ĐẾN NỔI BẬT</Text>
              <Text style={styles.sectionHeading}>Khám phá Việt Nam</Text>
            </View>
          </View>

          <View style={styles.destinationsFeed}>
            {MOCK_DESTINATIONS.map((dest) => {
              const isFav = favorites.includes(dest.id);
              return (
                <TouchableOpacity
                  key={dest.id}
                  style={styles.largeDestCard}
                  onPress={() => handleSelectDest(dest)}
                  activeOpacity={0.9}
                >
                  <Image
                    source={resolveImageSource(dest.image)}
                    style={styles.largeDestImg}
                    resizeMode="cover"
                  />
                  <Svg style={StyleSheet.absoluteFill} width="100%" height="100%">
                    <Defs>
                      <SvgLinearGradient id={`destGrad-${dest.id}`} x1="0" y1="0" x2="0" y2="1">
                        <Stop offset="0" stopColor={Colors.primaryDark} stopOpacity="0.08" />
                        <Stop offset="1" stopColor={Colors.primaryDark} stopOpacity="0.82" />
                      </SvgLinearGradient>
                    </Defs>
                    <Rect width="100%" height="100%" fill={`url(#destGrad-${dest.id})`} />
                  </Svg>

                  <TouchableOpacity
                    style={styles.destFavBtn}
                    onPress={() => toggleFav(dest.id)}
                    activeOpacity={0.8}
                  >
                    <Heart
                      size={17}
                      color={isFav ? '#F43F5E' : Colors.white}
                      fill={isFav ? '#F43F5E' : 'transparent'}
                    />
                  </TouchableOpacity>

                  <View style={styles.largeDestContent}>
                    <View style={styles.destLocationBadge}>
                      <MapPin size={12} color={Colors.secondary} />
                      <Text style={styles.destLocationText}>{dest.location}</Text>
                    </View>
                    <Text style={styles.destTitle}>{dest.title}</Text>
                    <Text style={styles.destTagline}>{dest.tagline}</Text>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </ScrollView>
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
    gap: 10,
  },
  headerTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 23,
    fontWeight: '800',
    color: Colors.primary,
    letterSpacing: -0.5,
  },
  headerSub: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 1,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  mapPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: Colors.primary,
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: 999,
  },
  mapPillText: {
    color: Colors.white,
    fontSize: 12.5,
    fontWeight: '700',
  },
  bookmarkBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.borderSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: 999,
    paddingHorizontal: 14,
    height: 44,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 13.5,
    color: Colors.text,
    paddingVertical: 0,
  },
  searchIconBtn: {
    padding: 4,
  },
  scrollContent: {
    paddingTop: 14,
    paddingBottom: 120,
    gap: 16,
  },
  categoryRow: {
    paddingHorizontal: 18,
    gap: 8,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    backgroundColor: Colors.card,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  activeCategoryChip: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  categoryThumb: {
    width: 20,
    height: 20,
    borderRadius: 10,
  },
  categoryChipText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: Colors.text,
  },
  activeCategoryChipText: {
    color: Colors.white,
  },
  tabBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderSoft,
  },
  tabButtons: {
    flexDirection: 'row',
    gap: 18,
  },
  tabBtn: {
    paddingBottom: 10,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTabBtn: {
    borderBottomColor: Colors.primary,
  },
  tabText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: Colors.textSecondary,
  },
  activeTabText: {
    color: Colors.primary,
  },
  viewMapLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    paddingBottom: 10,
  },
  viewMapText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: Colors.primary,
  },
  mascotBanner: {
    marginHorizontal: 18,
    backgroundColor: Colors.creamBg,
    borderRadius: 20,
    padding: 13,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderColor: Colors.creamBorder,
  },
  mascotBannerImg: {
    width: 50,
    height: 50,
  },
  mascotBannerContent: {
    flex: 1,
  },
  mascotBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 2,
  },
  pulseDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: Colors.secondary,
  },
  mascotBadgeText: {
    fontSize: 10,
    fontWeight: '800',
    color: Colors.warning,
    letterSpacing: 0.7,
  },
  mascotTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: Colors.primary,
  },
  mascotSub: {
    fontSize: 11.5,
    color: Colors.textSecondary,
    lineHeight: 16,
    marginTop: 2,
  },
  sectionWrap: {
    gap: 10,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingHorizontal: 18,
  },
  eyebrow: {
    fontSize: 10,
    fontWeight: '800',
    color: Colors.textSecondary,
    letterSpacing: 0.8,
  },
  sectionHeading: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.primary,
    letterSpacing: -0.3,
    marginTop: 2,
  },
  seeAllBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  seeAllText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: Colors.primary,
  },
  horizontalStaysList: {
    paddingHorizontal: 18,
    gap: 12,
  },
  stayCard: {
    width: 212,
    backgroundColor: Colors.card,
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  stayImage: {
    width: '100%',
    height: 128,
  },
  stayInfo: {
    padding: 12,
    gap: 3,
  },
  stayTypeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  stayType: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.textSecondary,
  },
  stayRating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  stayRatingText: {
    fontSize: 11.5,
    fontWeight: '800',
    color: Colors.primary,
  },
  stayName: {
    fontSize: 14.5,
    fontWeight: '800',
    color: Colors.primary,
  },
  stayArea: {
    fontSize: 11.5,
    color: Colors.textSecondary,
  },
  stayPrice: {
    fontSize: 12.5,
    fontWeight: '800',
    color: Colors.primary,
    marginTop: 4,
  },
  stayUnit: {
    fontSize: 10.5,
    fontWeight: '500',
    color: Colors.textSecondary,
  },
  placeCard: {
    width: 176,
    backgroundColor: Colors.card,
    borderRadius: 18,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.borderSoft,
  },
  placeImg: {
    width: '100%',
    height: 104,
  },
  placeBody: {
    padding: 10,
    gap: 2,
  },
  placeCat: {
    fontSize: 10.5,
    fontWeight: '700',
    color: Colors.secondary,
  },
  placeName: {
    fontSize: 13.5,
    fontWeight: '800',
    color: Colors.primary,
  },
  placeAddr: {
    fontSize: 11,
    color: Colors.textSecondary,
  },
  destinationsFeed: {
    paddingHorizontal: 18,
    gap: 12,
  },
  largeDestCard: {
    height: 186,
    borderRadius: 22,
    overflow: 'hidden',
    position: 'relative',
    justifyContent: 'flex-end',
    padding: 16,
    backgroundColor: Colors.primaryDark,
  },
  largeDestImg: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
  },
  destFavBtn: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: 'rgba(15, 44, 89, 0.45)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  largeDestContent: {
    gap: 3,
  },
  destLocationBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  destLocationText: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.secondaryLight,
  },
  destTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.white,
  },
  destTagline: {
    fontSize: 12.5,
    color: 'rgba(255, 255, 255, 0.88)',
  },
});
