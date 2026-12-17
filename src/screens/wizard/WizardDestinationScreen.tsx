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
import {
  ArrowRight,
  Calendar,
  Check,
  Heart,
  Search,
} from 'lucide-react-native';
import { LocalImages } from '../../assets/images';
import { AppBackground } from '../../components/AppBackground';
import { WizardHeader } from '../../components/WizardHeader';
import { useTravel } from '../../features/travel/TravelContext';
import { Colors } from '../../theme/colors';

const POPULAR_DESTINATIONS = [
  { name: 'Đà Nẵng', sub: 'Thành phố biển năng động', img: LocalImages.bridge },
  { name: 'Đà Lạt', sub: 'Thành phố ngàn hoa mộng mơ', img: LocalImages.dalatCabin },
  { name: 'Hội An', sub: 'Nét đẹp phố cổ đèn lồng', img: LocalImages.town },
  { name: 'Phú Quốc', sub: 'Thiên đường biển đảo ngọc', img: LocalImages.beach },
];

const OTHER_DESTINATIONS = [
  { name: 'Nha Trang', sub: 'Biển xanh, cát trắng nắng vàng', img: LocalImages.resort },
  { name: 'Sapa', sub: 'Săn mây, khám phá núi rừng', img: LocalImages.room2 },
  { name: 'Ninh Bình', sub: 'Non nước hữu tình Tràng An', img: LocalImages.bay },
  { name: 'Huế', sub: 'Cố đô trầm mặc bên sông Hương', img: LocalImages.vietnamHero },
];

const DURATION_PRESETS = [
  { label: '2N1Đ', start: '17/10/2026', end: '18/10/2026', text: '2 ngày 1 đêm' },
  { label: '3N2Đ', start: '17/10/2026', end: '19/10/2026', text: '3 ngày 2 đêm' },
  { label: '4N3Đ', start: '17/10/2026', end: '20/10/2026', text: '4 ngày 3 đêm' },
  { label: '5N4Đ', start: '17/10/2026', end: '21/10/2026', text: '5 ngày 4 đêm' },
];

interface WizardDestinationScreenProps {
  navigation: any;
}

export const WizardDestinationScreen: React.FC<WizardDestinationScreenProps> = ({
  navigation,
}) => {
  const insets = useSafeAreaInsets();
  const { wizardData, setWizardData } = useTravel();
  const [search, setSearch] = useState('');
  const [favorites, setFavorites] = useState<string[]>(['Đà Lạt', 'Đà Nẵng']);

  const filterItem = (item: (typeof POPULAR_DESTINATIONS)[0]) =>
    item.name.toLowerCase().includes(search.toLowerCase()) ||
    item.sub.toLowerCase().includes(search.toLowerCase());

  const filteredPopular = POPULAR_DESTINATIONS.filter(filterItem);
  const filteredOthers = OTHER_DESTINATIONS.filter(filterItem);

  const toggleFav = (name: string) => {
    setFavorites((prev) =>
      prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]
    );
  };

  const handleSelect = (dest: (typeof POPULAR_DESTINATIONS)[0]) => {
    setWizardData((prev) => ({
      ...prev,
      destination: dest.name,
      destinationTagline: dest.sub,
      destinationImage: dest.img as any,
    }));
  };

  const handleSelectDuration = (preset: (typeof DURATION_PRESETS)[0]) => {
    setWizardData((prev) => ({
      ...prev,
      startDate: preset.start,
      endDate: preset.end,
      durationText: preset.text,
    }));
  };

  return (
    <AppBackground>
      <StatusBar barStyle="dark-content" />
      <WizardHeader
        navigation={navigation}
        step={1}
        titleContext={wizardData.destination || 'Chọn điểm đến'}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.titleSection}>
          <Text style={styles.eyebrow}>BẮT ĐẦU CHUYẾN ĐI</Text>
          <Text style={styles.title}>Đi đâu, khi nào?</Text>
          <Text style={styles.subtitle}>
            Chọn điểm đến và ngày đi. Lumi sẽ lo phần lịch trình tối ưu.
          </Text>
        </View>

        {/* Search Input Pill */}
        <View style={styles.searchBox}>
          <Search size={18} color={Colors.secondary} />
          <TextInput
            placeholder="Bạn muốn đi đâu?"
            placeholderTextColor={Colors.textSecondary}
            value={search}
            onChangeText={setSearch}
            style={styles.searchInput}
          />
        </View>

        {/* Popular Destinations Grid */}
        <View style={styles.sectionWrap}>
          <Text style={styles.sectionTitle}>Điểm đến nổi bật</Text>
          <View style={styles.grid}>
            {filteredPopular.map((item) => {
              const isSelected = wizardData.destination === item.name;
              const isFav = favorites.includes(item.name);
              return (
                <TouchableOpacity
                  key={item.name}
                  style={[styles.card, isSelected && styles.selectedCard]}
                  onPress={() => handleSelect(item)}
                  activeOpacity={0.88}
                >
                  <View style={styles.cardImageWrapper}>
                    <Image source={item.img} style={styles.cardImage} />
                    <TouchableOpacity
                      style={styles.favButton}
                      onPress={() => toggleFav(item.name)}
                      activeOpacity={0.8}
                    >
                      <Heart
                        size={14}
                        color={isFav ? '#F43F5E' : '#94A3B8'}
                        fill={isFav ? '#F43F5E' : 'transparent'}
                      />
                    </TouchableOpacity>
                    {isSelected && (
                      <View style={styles.checkBadge}>
                        <Check size={12} color={Colors.white} strokeWidth={3} />
                      </View>
                    )}
                  </View>
                  <View style={styles.cardInfo}>
                    <Text style={styles.cardName} numberOfLines={1}>
                      {item.name}
                    </Text>
                    <Text style={styles.cardSub} numberOfLines={1}>
                      {item.sub}
                    </Text>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Other Destinations */}
        {filteredOthers.length > 0 && (
          <View style={styles.sectionWrap}>
            <Text style={styles.sectionTitle}>Các điểm đến khác</Text>
            <View style={styles.grid}>
              {filteredOthers.map((item) => {
                const isSelected = wizardData.destination === item.name;
                const isFav = favorites.includes(item.name);
                return (
                  <TouchableOpacity
                    key={item.name}
                    style={[styles.card, isSelected && styles.selectedCard]}
                    onPress={() => handleSelect(item)}
                    activeOpacity={0.88}
                  >
                    <View style={styles.cardImageWrapper}>
                      <Image source={item.img} style={styles.cardImage} />
                      <TouchableOpacity
                        style={styles.favButton}
                        onPress={() => toggleFav(item.name)}
                        activeOpacity={0.8}
                      >
                        <Heart
                          size={14}
                          color={isFav ? '#F43F5E' : '#94A3B8'}
                          fill={isFav ? '#F43F5E' : 'transparent'}
                        />
                      </TouchableOpacity>
                      {isSelected && (
                        <View style={styles.checkBadge}>
                          <Check size={12} color={Colors.white} strokeWidth={3} />
                        </View>
                      )}
                    </View>
                    <View style={styles.cardInfo}>
                      <Text style={styles.cardName} numberOfLines={1}>
                        {item.name}
                      </Text>
                      <Text style={styles.cardSub} numberOfLines={1}>
                        {item.sub}
                      </Text>
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        )}

        {/* Inline Dates Card (matching web prototype Step 1/6) */}
        <View style={styles.dateCard}>
          <View style={styles.dateHeader}>
            <Calendar size={16} color={Colors.secondary} />
            <Text style={styles.dateHeading}>Thời gian chuyến đi</Text>
            <Text style={styles.dateDurationPill}>
              {wizardData.durationText || '3 ngày 2 đêm'}
            </Text>
          </View>

          <View style={styles.dateDualRow}>
            <View style={styles.dateBox}>
              <Text style={styles.dateBoxLabel}>Ngày đi</Text>
              <Text style={styles.dateBoxValue}>
                {wizardData.startDate || '17/10/2026'}
              </Text>
            </View>
            <ArrowRight size={16} color={Colors.secondary} />
            <View style={styles.dateBox}>
              <Text style={styles.dateBoxLabel}>Ngày về</Text>
              <Text style={styles.dateBoxValue}>
                {wizardData.endDate || '19/10/2026'}
              </Text>
            </View>
          </View>

          <View style={styles.durationRow}>
            {DURATION_PRESETS.map((p) => {
              const active = wizardData.durationText === p.text;
              return (
                <TouchableOpacity
                  key={p.label}
                  style={[styles.durChip, active && styles.durChipActive]}
                  onPress={() => handleSelectDuration(p)}
                  activeOpacity={0.85}
                >
                  <Text style={[styles.durChipText, active && styles.durChipTextActive]}>
                    {p.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </ScrollView>

      {/* Bottom CTA */}
      <View style={[styles.bottomBar, { paddingBottom: Math.max(insets.bottom, 14) + 6 }]}>
        <TouchableOpacity
          style={[styles.nextButton, !wizardData.destination && styles.disabledButton]}
          disabled={!wizardData.destination}
          onPress={() => navigation.navigate('WizardPlaces')}
          activeOpacity={0.88}
        >
          <Text style={styles.nextButtonText}>Tiếp tục</Text>
          <ArrowRight size={18} color={Colors.white} />
        </TouchableOpacity>
      </View>
    </AppBackground>
  );
};

const styles = StyleSheet.create({
  scrollContent: {
    padding: 18,
    gap: 16,
    paddingBottom: 112,
  },
  titleSection: {
    gap: 3,
  },
  eyebrow: {
    fontSize: 10.5,
    fontWeight: '800',
    color: Colors.secondary,
    letterSpacing: 0.9,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: Colors.primary,
    letterSpacing: -0.6,
  },
  subtitle: {
    fontSize: 13,
    color: Colors.textSecondary,
    lineHeight: 19,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: 999,
    paddingHorizontal: 16,
    height: 48,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: Colors.text,
    fontWeight: '500',
  },
  sectionWrap: {
    gap: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.primary,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  card: {
    width: '48%',
    backgroundColor: Colors.card,
    borderRadius: 18,
    overflow: 'hidden',
    borderWidth: 1.5,
    borderColor: Colors.border,
  },
  selectedCard: {
    borderColor: Colors.primary,
    borderWidth: 2,
  },
  cardImageWrapper: {
    height: 112,
    position: 'relative',
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  favButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardInfo: {
    padding: 10,
  },
  cardName: {
    fontSize: 14.5,
    fontWeight: '800',
    color: Colors.primary,
  },
  cardSub: {
    fontSize: 11,
    color: Colors.textSecondary,
    marginTop: 1,
  },
  dateCard: {
    backgroundColor: Colors.card,
    borderRadius: 20,
    padding: 14,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 12,
  },
  dateHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dateHeading: {
    flex: 1,
    fontSize: 14.5,
    fontWeight: '800',
    color: Colors.primary,
  },
  dateDurationPill: {
    fontSize: 11,
    fontWeight: '800',
    color: Colors.primary,
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  dateDualRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  dateBox: {
    flex: 1,
    backgroundColor: Colors.surfaceMuted,
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: Colors.borderSoft,
  },
  dateBoxLabel: {
    fontSize: 10.5,
    fontWeight: '700',
    color: Colors.textSecondary,
  },
  dateBoxValue: {
    fontSize: 13.5,
    fontWeight: '800',
    color: Colors.primary,
    marginTop: 2,
  },
  durationRow: {
    flexDirection: 'row',
    gap: 8,
  },
  durChip: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 999,
    alignItems: 'center',
    backgroundColor: Colors.surfaceMuted,
    borderWidth: 1,
    borderColor: Colors.borderSoft,
  },
  durChipActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  durChipText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.textSecondary,
  },
  durChipTextActive: {
    color: Colors.white,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.96)',
    paddingHorizontal: 18,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.borderSoft,
  },
  nextButton: {
    backgroundColor: Colors.primary,
    borderRadius: 999,
    paddingVertical: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  disabledButton: {
    opacity: 0.5,
  },
  nextButtonText: {
    color: Colors.white,
    fontSize: 15,
    fontWeight: '800',
  },
});
