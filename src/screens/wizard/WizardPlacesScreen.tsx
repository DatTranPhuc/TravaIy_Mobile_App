import React, { useMemo, useState } from 'react';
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
import { ArrowRight, Check, Search } from 'lucide-react-native';
import { AppBackground } from '../../components/AppBackground';
import { WizardHeader } from '../../components/WizardHeader';
import { manualPlacesFor, type ManualPlace } from '../../features/travel/manualPlaces';
import { useTravel } from '../../features/travel/TravelContext';
import { Colors } from '../../theme/colors';
import { resolveImageSource } from '../../theme/imageHelper';

function placeGroup(place: ManualPlace) {
  if (/Ăn|Ẩm|Cà phê|Chợ|Buffet/i.test(`${place.category} ${place.name}`)) return 'Ăn uống';
  if (/trải nghiệm|vui chơi|giải trí|Làng Pháp/i.test(`${place.category} ${place.name}`)) {
    return 'Trải nghiệm';
  }
  return 'Tham quan';
}

export const WizardPlacesScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { wizardData, setWizardData } = useTravel();
  const [searchOpen, setSearchOpen] = useState(false);
  const [category, setCategory] = useState('Tất cả');
  const [query, setQuery] = useState('');
  const [selectedNames, setSelectedNames] = useState<string[]>(
    wizardData.mustVisitPlaces || []
  );

  const places = useMemo(() => {
    const raw = manualPlacesFor(wizardData.destination);
    return raw.filter(
      (place, index, all) =>
        all.findIndex(
          (p) => p.name.trim().toLowerCase() === place.name.trim().toLowerCase()
        ) === index
    );
  }, [wizardData.destination]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return places.filter(
      (p) =>
        (category === 'Tất cả' || placeGroup(p) === category) &&
        (!q || p.name.toLowerCase().includes(q))
    );
  }, [places, category, query]);

  const toggle = (name: string) => {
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
        totalSteps={6}
        titleContext={wizardData.destination || 'Việt Nam'}
      />

      <ScrollView
        contentContainerStyle={styles.body}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.titleRow}>
          <Text style={styles.title}>Chọn địa điểm bạn thích</Text>
          <TouchableOpacity
            style={[styles.searchIconBtn, searchOpen && styles.searchIconBtnActive]}
            onPress={() => {
              setSearchOpen((v) => !v);
              setQuery('');
            }}
            accessibilityLabel="Mở tìm địa điểm"
          >
            <Search size={17} color={searchOpen ? Colors.white : '#0F2C59'} />
          </TouchableOpacity>
        </View>

        <Text style={styles.intro}>
          Chưa cần xếp theo ngày, cứ chọn nơi bạn muốn ghé.
        </Text>

        {searchOpen && (
          <View style={styles.searchBox}>
            <Search size={16} color="#4A5F7A" />
            <TextInput
              style={styles.searchInput}
              placeholder="Tìm địa điểm…"
              placeholderTextColor="#94A3B8"
              value={query}
              onChangeText={setQuery}
            />
          </View>
        )}

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.catTabs}
        >
          {['Tất cả', 'Tham quan', 'Ăn uống', 'Trải nghiệm'].map((cat) => {
            const active = category === cat;
            return (
              <TouchableOpacity
                key={cat}
                style={[styles.catChip, active && styles.catChipActive]}
                onPress={() => setCategory(cat)}
              >
                <Text style={[styles.catText, active && styles.catTextActive]}>{cat}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <View style={styles.countRow}>
          <Text style={styles.countTotal}>{places.length} địa điểm mẫu</Text>
          <Text style={styles.countSelected}>Đã chọn {selectedNames.length}</Text>
        </View>

        <View style={styles.list}>
          {visible.map((p) => {
            const selected = selectedNames.includes(p.name);
            const group = placeGroup(p);
            return (
              <TouchableOpacity
                key={p.id}
                style={styles.itemRow}
                onPress={() => toggle(p.name)}
                activeOpacity={0.85}
              >
                <Image
                  source={resolveImageSource(p.image)}
                  style={styles.itemImg}
                  resizeMode="cover"
                />
                <View style={styles.itemCopy}>
                  <Text
                    style={[styles.itemName, selected && styles.itemNameSelected]}
                    numberOfLines={2}
                  >
                    {p.name.replace(/^Ăn sáng - |^Ăn trưa - /, '')}
                  </Text>
                  <Text style={styles.itemMeta}>
                    {group} · {p.duration || 'Khoảng 1 giờ'}
                  </Text>
                  <Text style={styles.itemDesc} numberOfLines={2}>
                    {group === 'Ăn uống'
                      ? 'Dừng chân thưởng thức hương vị địa phương.'
                      : group === 'Trải nghiệm'
                      ? 'Thêm một trải nghiệm thú vị cho chuyến đi.'
                      : 'Một điểm ghé để khám phá và lưu kỷ niệm.'}
                  </Text>
                </View>

                <View style={[styles.checkCircle, selected && styles.checkCircleActive]}>
                  {selected && <Check size={14} color={Colors.white} strokeWidth={3} />}
                </View>
              </TouchableOpacity>
            );
          })}

          {visible.length === 0 && (
            <Text style={styles.emptyText}>
              Chưa có điểm phù hợp. Thử danh mục hoặc tên khác.
            </Text>
          )}
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 14) + 6 }]}>
        <TouchableOpacity
          style={styles.nextBtn}
          onPress={handleNext}
          activeOpacity={0.88}
        >
          <Text style={styles.nextBtnText}>
            Tiếp tục{selectedNames.length > 0 ? ` · ${selectedNames.length} điểm đã chọn` : ''}
          </Text>
          <ArrowRight size={17} color={Colors.white} />
        </TouchableOpacity>
      </View>
    </AppBackground>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F4F8FD',
  },
  body: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 28,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 8,
  },
  title: {
    flex: 1,
    fontSize: 24,
    fontWeight: '800',
    color: '#12244B',
    letterSpacing: -0.6,
  },
  searchIconBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchIconBtnActive: {
    backgroundColor: '#0F2C59',
  },
  intro: {
    fontSize: 12.5,
    color: '#4A5F7A',
    marginBottom: 16,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: '#D7E1F4',
    backgroundColor: '#F7F9FE',
    borderRadius: 13,
    paddingHorizontal: 12,
    height: 42,
    marginBottom: 14,
  },
  searchInput: {
    flex: 1,
    fontSize: 12.5,
    color: '#31466C',
  },
  catTabs: {
    gap: 7,
    paddingBottom: 6,
  },
  catChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: '#DBE3F2',
    backgroundColor: Colors.white,
  },
  catChipActive: {
    backgroundColor: '#0F2C59',
    borderColor: '#0F2C59',
  },
  catText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#4A5F7A',
  },
  catTextActive: {
    color: Colors.white,
  },
  countRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 14,
    paddingBottom: 6,
  },
  countTotal: {
    fontSize: 11,
    color: '#4A5F7A',
  },
  countSelected: {
    fontSize: 11,
    fontWeight: '700',
    color: '#0F2C59',
  },
  list: {},
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#E8EDF6',
  },
  itemImg: {
    width: 74,
    height: 76,
    borderRadius: 14,
    backgroundColor: '#E8EEFB',
  },
  itemCopy: {
    flex: 1,
    gap: 4,
  },
  itemName: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#243858',
    lineHeight: 19,
  },
  itemNameSelected: {
    color: '#0F2C59',
  },
  itemMeta: {
    fontSize: 10.5,
    color: '#4A5F7A',
  },
  itemDesc: {
    fontSize: 10.5,
    color: '#4A5F7A',
    lineHeight: 16,
  },
  checkCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#A9B5C8',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.white,
  },
  checkCircleActive: {
    backgroundColor: '#0F2C59',
    borderColor: '#0F2C59',
  },
  emptyText: {
    paddingVertical: 30,
    textAlign: 'center',
    fontSize: 12.5,
    color: '#4A5F7A',
  },
  footer: {
    backgroundColor: '#FCFDFF',
    borderTopWidth: 1,
    borderTopColor: '#E8EEFB',
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  nextBtn: {
    height: 48,
    borderRadius: 999,
    backgroundColor: '#0F2C59',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  nextBtnText: {
    color: Colors.white,
    fontSize: 13.5,
    fontWeight: '700',
  },
});
