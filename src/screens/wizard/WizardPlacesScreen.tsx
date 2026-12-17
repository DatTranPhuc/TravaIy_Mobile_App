import React, { useMemo, useState } from 'react';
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
import { ArrowRight, Check } from 'lucide-react-native';
import { AppBackground } from '../../components/AppBackground';
import { WizardHeader } from '../../components/WizardHeader';
import { MOCK_PLACES } from '../../data/mockData';
import { useTravel } from '../../features/travel/TravelContext';
import { Colors } from '../../theme/colors';
import { resolveImageSource } from '../../theme/imageHelper';

const PLACE_FILTERS = ['Tất cả', 'Tham quan', 'Ăn uống', 'Trải nghiệm'];

export const WizardPlacesScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { wizardData, setWizardData } = useTravel();
  const [filter, setFilter] = useState('Tất cả');
  const [selectedNames, setSelectedNames] = useState<string[]>(
    wizardData.mustVisitPlaces || []
  );

  const filteredPlaces = useMemo(() => {
    return MOCK_PLACES.filter((p) => {
      if (filter === 'Tất cả') return true;
      if (filter === 'Ăn uống') {
        return p.category.includes('Ăn') || p.category.includes('Cà phê');
      }
      if (filter === 'Tham quan') {
        return p.category.includes('Tham quan') || p.category.includes('Check-in');
      }
      return p.category.includes('Trải nghiệm') || p.category.includes('Biển');
    });
  }, [filter]);

  const togglePlace = (name: string) => {
    setSelectedNames((prev) =>
      prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]
    );
  };

  const handleNext = () => {
    setWizardData((prev) => ({
      ...prev,
      mustVisitPlaces: selectedNames,
    }));
    navigation.navigate('WizardCompanions');
  };

  return (
    <AppBackground>
      <StatusBar barStyle="dark-content" />
      <WizardHeader
        navigation={navigation}
        step={2}
        titleContext={wizardData.destination || 'Việt Nam'}
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.intro}>
          <Text style={styles.eyebrow}>ĐỊA ĐIỂM YÊU THÍCH</Text>
          <Text style={styles.title}>Chọn địa điểm bạn thích</Text>
          <Text style={styles.subtitle}>
            Chọn những điểm bạn muốn ưu tiên ghé thăm; Lumi sẽ sắp xếp thứ tự hợp lý theo tuyến đường.
          </Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterRow}
        >
          {PLACE_FILTERS.map((cat) => {
            const active = filter === cat;
            return (
              <TouchableOpacity
                key={cat}
                style={[styles.filterPill, active && styles.filterPillActive]}
                onPress={() => setFilter(cat)}
                activeOpacity={0.85}
              >
                <Text
                  style={[styles.filterText, active && styles.filterTextActive]}
                >
                  {cat}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <View style={styles.countRow}>
          <Text style={styles.countMeta}>{filteredPlaces.length} địa điểm mẫu</Text>
          <Text style={styles.countSelected}>Đã chọn {selectedNames.length}</Text>
        </View>

        <View style={styles.placeList}>
          {filteredPlaces.map((place) => {
            const isSelected = selectedNames.includes(place.name);
            return (
              <TouchableOpacity
                key={place.id}
                style={[styles.placeRow, isSelected && styles.placeRowSelected]}
                onPress={() => togglePlace(place.name)}
                activeOpacity={0.85}
              >
                <Image
                  source={resolveImageSource(place.images[0])}
                  style={styles.placeThumb}
                  resizeMode="cover"
                />
                <View style={styles.placeBody}>
                  <Text style={styles.placeName} numberOfLines={1}>
                    {place.name}
                  </Text>
                  <Text style={styles.placeMeta} numberOfLines={1}>
                    {place.category} · {place.city}
                  </Text>
                  <Text style={styles.placeNote} numberOfLines={1}>
                    {place.description}
                  </Text>
                </View>
                <View style={[styles.radioCircle, isSelected && styles.radioCircleActive]}>
                  {isSelected && <Check size={14} color={Colors.white} strokeWidth={3} />}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 14) + 6 }]}>
        <TouchableOpacity
          style={styles.nextBtn}
          onPress={handleNext}
          activeOpacity={0.88}
        >
          <Text style={styles.nextBtnText}>Tiếp tục</Text>
          <ArrowRight size={18} color={Colors.white} />
        </TouchableOpacity>
      </View>
    </AppBackground>
  );
};

const styles = StyleSheet.create({
  content: {
    padding: 18,
    gap: 14,
    paddingBottom: 110,
  },
  intro: {
    gap: 4,
  },
  eyebrow: {
    fontSize: 10.5,
    fontWeight: '800',
    color: Colors.secondary,
    letterSpacing: 0.9,
  },
  title: {
    fontSize: 23,
    fontWeight: '800',
    color: Colors.primary,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 13,
    color: Colors.textSecondary,
    lineHeight: 19,
  },
  filterRow: {
    gap: 8,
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
  filterText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: Colors.textSecondary,
  },
  filterTextActive: {
    color: Colors.white,
  },
  countRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  countMeta: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  countSelected: {
    fontSize: 12.5,
    fontWeight: '800',
    color: Colors.primary,
  },
  placeList: {
    gap: 10,
  },
  placeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: Colors.card,
    borderRadius: 18,
    padding: 11,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  placeRowSelected: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primaryLight,
  },
  placeThumb: {
    width: 58,
    height: 58,
    borderRadius: 14,
  },
  placeBody: {
    flex: 1,
    gap: 2,
  },
  placeName: {
    fontSize: 14,
    fontWeight: '800',
    color: Colors.primary,
  },
  placeMeta: {
    fontSize: 11.5,
    fontWeight: '600',
    color: Colors.secondary,
  },
  placeNote: {
    fontSize: 11.5,
    color: Colors.textSecondary,
  },
  radioCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: Colors.border,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioCircleActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  footer: {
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
  nextBtn: {
    backgroundColor: Colors.primary,
    borderRadius: 999,
    paddingVertical: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  nextBtnText: {
    color: Colors.white,
    fontSize: 15,
    fontWeight: '800',
  },
});
