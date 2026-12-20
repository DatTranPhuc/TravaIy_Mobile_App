import React from 'react';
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
import { ArrowLeft, ArrowRight, BedDouble, Check, ChevronRight } from 'lucide-react-native';
import { AppBackground } from '../../components/AppBackground';
import { STAYS } from '../../features/travel/fixtures';
import { money } from '../../features/travel/format';
import { useTravel } from '../../features/travel/TravelContext';
import { rankStays } from '../../features/travel/wizardPlan';
import { Colors } from '../../theme/colors';
import { resolveImageSource } from '../../theme/imageHelper';

const INTERESTS = ['Ẩm thực', 'Văn hóa', 'Thiên nhiên', 'Chụp ảnh', 'Thư giãn'];

export const WizardPreferencesScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { wizardData, setWizardData } = useTravel();
  const stays = rankStays(STAYS, wizardData);

  const toggleInterest = (value: string) => {
    setWizardData((prev) => {
      if (prev.interests.includes(value)) {
        return { ...prev, interests: prev.interests.filter((i) => i !== value) };
      }
      if (prev.interests.length >= 3) {
        return { ...prev, interests: [...prev.interests.slice(1), value] };
      }
      return { ...prev, interests: [...prev.interests, value] };
    });
  };

  return (
    <AppBackground>
      <StatusBar barStyle="dark-content" />

      <View style={[styles.header, { paddingTop: Math.max(insets.top, 10) + 6 }]}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <ArrowLeft size={20} color="#0F2C59" />
        </TouchableOpacity>
        <View style={styles.headerCopy}>
          <Text style={styles.headerTitle}>Tinh chỉnh chuyến đi</Text>
          <Text style={styles.headerSub}>Bạn đã có lịch. Chọn thêm nếu muốn.</Text>
        </View>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        contentContainerStyle={styles.body}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Sở thích chuyến đi</Text>
          <Text style={styles.help}>
            Chọn tối đa 3 sở thích. Bấm lại để bỏ chọn hoặc đổi sang sở thích mới.
          </Text>
          <View style={styles.chipRow}>
            {INTERESTS.map((val) => {
              const active = wizardData.interests.includes(val);
              return (
                <TouchableOpacity
                  key={val}
                  style={[styles.chip, active && styles.chipActive]}
                  onPress={() => toggleInterest(val)}
                >
                  <Text style={[styles.chipText, active && styles.chipTextActive]}>{val}</Text>
                  {active && <Check size={13} color={Colors.white} />}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.headingWithIcon}>
            <BedDouble size={18} color="#E59A28" />
            <Text style={styles.sectionTitle}>Chỗ ở · Không bắt buộc</Text>
          </View>
          <Text style={styles.help}>
            Chọn để gợi ý thứ tự điểm đến quanh chỗ ở. Giá mẫu, chưa kiểm tra phòng trống.
          </Text>

          <TouchableOpacity
            style={[styles.noStayBtn, !wizardData.stayId && styles.stayActive]}
            onPress={() =>
              setWizardData((prev) => ({
                ...prev,
                stayId: undefined,
                checkIn: undefined,
                checkOut: undefined,
              }))
            }
          >
            <Text style={styles.noStayText}>Để sau</Text>
            {!wizardData.stayId && <Check size={15} color="#0F2C59" />}
          </TouchableOpacity>

          {stays.map(({ stay }) => {
            const active = wizardData.stayId === stay.id;
            return (
              <TouchableOpacity
                key={stay.id}
                style={[styles.stayRow, active && styles.stayActive]}
                onPress={() =>
                  setWizardData((prev) => ({
                    ...prev,
                    stayId: stay.id,
                    stayDatesMode: 'trip',
                    checkIn: prev.startDate,
                    checkOut: prev.endDate,
                  }))
                }
              >
                <Image
                  source={resolveImageSource(stay.image)}
                  style={styles.stayThumb}
                />
                <View style={styles.stayCopy}>
                  <Text style={styles.stayName}>{stay.name}</Text>
                  <Text style={styles.stayPrice}>{money(stay.price)}/phòng/đêm</Text>
                </View>
                {active && <Check size={17} color="#0F2C59" />}
              </TouchableOpacity>
            );
          })}
        </View>

        <TouchableOpacity
          style={styles.packageRow}
          onPress={() => navigation.navigate('TripSubscription')}
        >
          <View style={styles.packageCopy}>
            <Text style={styles.packageTitle}>Gói chuyến đi</Text>
            <Text style={styles.packageSub}>Xem lượt tạo lịch và các gói tuỳ chọn</Text>
          </View>
          <ChevronRight size={18} color="#0F2C59" />
        </TouchableOpacity>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 14) + 6 }]}>
        <TouchableOpacity style={styles.ctaBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.ctaText}>Xem lịch đã tinh chỉnh</Text>
          <ArrowRight size={18} color={Colors.white} />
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 14,
    paddingBottom: 14,
    backgroundColor: 'rgba(255,255,255,0.92)',
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerCopy: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0F2C59',
  },
  headerSub: {
    fontSize: 11,
    color: '#454652',
    marginTop: 2,
  },
  headerSpacer: {
    width: 36,
  },
  body: {
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 28,
    gap: 18,
  },
  section: {
    backgroundColor: Colors.white,
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E8EEFB',
  },
  headingWithIcon: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  sectionTitle: {
    fontSize: 15.5,
    fontWeight: '700',
    color: '#0F2C59',
    marginBottom: 8,
  },
  help: {
    fontSize: 11.5,
    lineHeight: 17,
    color: '#657D9A',
    marginBottom: 14,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    borderWidth: 1,
    borderColor: '#D6E2F3',
    backgroundColor: '#F8FAFF',
    paddingHorizontal: 13,
    paddingVertical: 10,
    borderRadius: 13,
  },
  chipActive: {
    backgroundColor: '#183D70',
    borderColor: '#183D70',
  },
  chipText: {
    fontSize: 12,
    color: '#0F2C59',
    fontWeight: '600',
  },
  chipTextActive: {
    color: Colors.white,
  },
  noStayBtn: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: '#DCE5F3',
  },
  stayActive: {
    backgroundColor: '#EDF3FC',
    borderColor: '#244C80',
  },
  noStayText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#0F2C59',
  },
  stayRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1,
    borderColor: '#DCE5F3',
    borderRadius: 15,
    padding: 9,
    marginTop: 10,
  },
  stayThumb: {
    width: 56,
    height: 58,
    borderRadius: 10,
  },
  stayCopy: {
    flex: 1,
  },
  stayName: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#0F2C59',
  },
  stayPrice: {
    fontSize: 11,
    color: '#637B9A',
    marginTop: 3,
  },
  packageRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E8EEFB',
  },
  packageCopy: {
    flex: 1,
  },
  packageTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F2C59',
  },
  packageSub: {
    fontSize: 11.5,
    color: '#64748B',
    marginTop: 3,
  },
  footer: {
    backgroundColor: '#FCFDFF',
    borderTopWidth: 1,
    borderTopColor: '#E8EEFB',
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  ctaBtn: {
    height: 48,
    borderRadius: 999,
    backgroundColor: '#0F2C59',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  ctaText: {
    color: Colors.white,
    fontSize: 14.5,
    fontWeight: '700',
  },
});
