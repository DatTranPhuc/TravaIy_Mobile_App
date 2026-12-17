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
import {
  ArrowRight,
  Building2,
  Calendar,
  Check,
  ChevronRight,
  SlidersHorizontal,
  Star,
} from 'lucide-react-native';
import { AppBackground } from '../../components/AppBackground';
import { WizardHeader } from '../../components/WizardHeader';
import { STAYS } from '../../features/travel/fixtures';
import { useTravel } from '../../features/travel/TravelContext';
import { Colors } from '../../theme/colors';
import { resolveImageSource } from '../../theme/imageHelper';

export const WizardStayScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { wizardData, setWizardData } = useTravel();
  const [selectedStayId, setSelectedStayId] = useState<string | undefined>(
    wizardData.stayId || STAYS[0].id
  );

  const count = wizardData.companionType === 'solo' ? 1 : wizardData.companionCount || 4;
  const roomCount = Math.max(1, Math.ceil(count / 2));
  const nights = 2;
  const budgetPerNight = Math.round((wizardData.budgetAmount || 2500000) * 0.35);

  const stays = useMemo(() => {
    const dest = (wizardData.destination || '').toLowerCase();
    const matched = STAYS.filter((s) => s.area.toLowerCase().includes(dest));
    return matched.length > 0 ? matched : STAYS;
  }, [wizardData.destination]);

  const inBudgetCount = stays.filter((s) => s.price <= budgetPerNight).length;

  const handleContinue = (skipStay = false) => {
    setWizardData((prev) => ({
      ...prev,
      stayId: skipStay ? undefined : selectedStayId,
      stayRoomCount: roomCount,
      hotelBudgetPerNight: budgetPerNight,
    }));
    navigation.navigate('WizardSummary');
  };

  return (
    <AppBackground>
      <StatusBar barStyle="dark-content" />
      <WizardHeader
        navigation={navigation}
        step={4}
        titleContext={`${wizardData.destination || 'Việt Nam'} · ${count} người · ${nights} đêm`}
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.intro}>
          <Text style={styles.title}>Khách sạn hợp ngân sách</Text>
          <Text style={styles.subtitle}>
            Chọn điểm lưu trú để Lumi tối ưu lộ trình xuất phát mỗi ngày.
          </Text>
        </View>

        {/* Dark Navy Budget Banner */}
        <View style={styles.budgetBanner}>
          <View style={styles.budgetInfo}>
            <Text style={styles.budgetEyebrow}>NGÂN SÁCH CHỖ Ở</Text>
            <Text style={styles.budgetMain}>
              {budgetPerNight.toLocaleString('vi-VN')}đ/phòng/đêm
            </Text>
            <Text style={styles.budgetSub}>
              {roomCount} phòng · tối đa {(budgetPerNight * roomCount * nights).toLocaleString('vi-VN')}đ ({nights} đêm)
            </Text>
          </View>
          <TouchableOpacity
            style={styles.filterCircle}
            onPress={() => navigation.navigate('Stays')}
          >
            <SlidersHorizontal size={17} color={Colors.white} />
          </TouchableOpacity>
        </View>

        {/* Action Cards */}
        <View style={styles.actionRow}>
          <View style={styles.actionCard}>
            <Calendar size={16} color={Colors.secondary} />
            <Text style={styles.actionText} numberOfLines={2}>
              Ở theo ngày chuyến đi ({nights} đêm)
            </Text>
          </View>

          <TouchableOpacity
            style={styles.actionCard}
            onPress={() => navigation.navigate('Stays')}
            activeOpacity={0.85}
          >
            <Building2 size={16} color={Colors.primary} />
            <Text style={styles.actionText} numberOfLines={2}>
              Khám phá thêm chỗ ở
            </Text>
            <ChevronRight size={15} color={Colors.textSecondary} />
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionHeading}>
          Gợi ý cho chuyến đi · {inBudgetCount} trong ngân sách
        </Text>

        {/* Stay Cards */}
        <View style={styles.stayList}>
          {stays.map((stay) => {
            const isSelected = selectedStayId === stay.id;
            const withinBudget = stay.price <= budgetPerNight;
            const overBy = stay.price - budgetPerNight;

            return (
              <TouchableOpacity
                key={stay.id}
                style={[styles.stayCard, isSelected && styles.stayCardSelected]}
                onPress={() => setSelectedStayId(stay.id)}
                activeOpacity={0.88}
              >
                <Image
                  source={resolveImageSource(stay.image)}
                  style={styles.stayImg}
                  resizeMode="cover"
                />

                <View style={styles.stayBody}>
                  <View style={styles.stayTopRow}>
                    <View
                      style={[
                        styles.budgetTag,
                        withinBudget ? styles.budgetTagOk : styles.budgetTagWarn,
                      ]}
                    >
                      <Text
                        style={[
                          styles.budgetTagText,
                          withinBudget ? styles.budgetTagTextOk : styles.budgetTagTextWarn,
                        ]}
                      >
                        {withinBudget
                          ? 'Trong ngân sách'
                          : `Vượt ${overBy.toLocaleString('vi-VN')}đ`}
                      </Text>
                    </View>
                    <View style={styles.ratingRow}>
                      <Star size={12} color={Colors.secondary} fill={Colors.secondary} />
                      <Text style={styles.ratingText}>{stay.rating}</Text>
                    </View>
                  </View>

                  <Text style={styles.stayName}>{stay.name}</Text>
                  <Text style={styles.stayArea}>{stay.area}</Text>

                  <View style={styles.stayBottomRow}>
                    <Text style={styles.stayPrice}>
                      {stay.price.toLocaleString('vi-VN')}đ{' '}
                      <Text style={styles.stayUnit}>/ đêm</Text>
                    </Text>

                    <View
                      style={[
                        styles.selectPill,
                        isSelected && styles.selectPillActive,
                      ]}
                    >
                      {isSelected && <Check size={13} color={Colors.white} strokeWidth={3} />}
                      <Text
                        style={[
                          styles.selectPillText,
                          isSelected && styles.selectPillTextActive,
                        ]}
                      >
                        {isSelected ? 'Đã chọn' : 'Chọn'}
                      </Text>
                    </View>
                  </View>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 14) + 6 }]}>
        <TouchableOpacity
          style={styles.nextBtn}
          onPress={() => handleContinue(false)}
          activeOpacity={0.88}
        >
          <Text style={styles.nextBtnText}>Tiếp tục</Text>
          <ArrowRight size={18} color={Colors.white} />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.skipBtn}
          onPress={() => handleContinue(true)}
        >
          <Text style={styles.skipText}>Để sau, chọn cách lên lịch ›</Text>
        </TouchableOpacity>
      </View>
    </AppBackground>
  );
};

const styles = StyleSheet.create({
  content: {
    padding: 18,
    gap: 14,
    paddingBottom: 132,
  },
  intro: {
    gap: 4,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.primary,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 12.5,
    color: Colors.textSecondary,
  },
  budgetBanner: {
    backgroundColor: Colors.primary,
    borderRadius: 20,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  budgetInfo: {
    flex: 1,
    gap: 2,
  },
  budgetEyebrow: {
    fontSize: 10,
    fontWeight: '800',
    color: Colors.secondary,
    letterSpacing: 0.8,
  },
  budgetMain: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.white,
  },
  budgetSub: {
    fontSize: 11.5,
    color: 'rgba(255, 255, 255, 0.78)',
  },
  filterCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255, 255, 255, 0.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionRow: {
    flexDirection: 'row',
    gap: 10,
  },
  actionCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  actionText: {
    flex: 1,
    fontSize: 12,
    fontWeight: '700',
    color: Colors.primary,
  },
  sectionHeading: {
    fontSize: 13.5,
    fontWeight: '800',
    color: Colors.primary,
  },
  stayList: {
    gap: 12,
  },
  stayCard: {
    backgroundColor: Colors.card,
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1.5,
    borderColor: Colors.border,
  },
  stayCardSelected: {
    borderColor: Colors.primary,
  },
  stayImg: {
    width: '100%',
    height: 138,
  },
  stayBody: {
    padding: 14,
    gap: 4,
  },
  stayTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 2,
  },
  budgetTag: {
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 999,
    borderWidth: 1,
  },
  budgetTagOk: {
    backgroundColor: Colors.mintSoft,
    borderColor: Colors.successBorder,
  },
  budgetTagWarn: {
    backgroundColor: Colors.amberSoft,
    borderColor: Colors.amberBorder,
  },
  budgetTagText: {
    fontSize: 10.5,
    fontWeight: '800',
  },
  budgetTagTextOk: {
    color: Colors.success,
  },
  budgetTagTextWarn: {
    color: Colors.warning,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '800',
    color: Colors.primary,
  },
  stayName: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.primary,
  },
  stayArea: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  stayBottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 6,
  },
  stayPrice: {
    fontSize: 15,
    fontWeight: '800',
    color: Colors.primary,
  },
  stayUnit: {
    fontSize: 11.5,
    fontWeight: '500',
    color: Colors.textSecondary,
  },
  selectPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
  },
  selectPillActive: {
    backgroundColor: Colors.primary,
  },
  selectPillText: {
    fontSize: 12.5,
    fontWeight: '800',
    color: Colors.primary,
  },
  selectPillTextActive: {
    color: Colors.white,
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
    gap: 8,
  },
  nextBtn: {
    backgroundColor: Colors.primary,
    borderRadius: 999,
    paddingVertical: 14,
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
  skipBtn: {
    alignItems: 'center',
    paddingVertical: 2,
  },
  skipText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: Colors.textSecondary,
  },
});
