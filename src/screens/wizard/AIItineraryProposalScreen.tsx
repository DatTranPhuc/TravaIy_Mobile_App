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
import { ArrowLeft, BedDouble, Check, ChevronRight, Pencil } from 'lucide-react-native';
import { LocalImages } from '../../assets/images';
import { AppBackground } from '../../components/AppBackground';
import { STAYS } from '../../features/travel/fixtures';
import { useTravel } from '../../features/travel/TravelContext';
import { tripService } from '../../services';
import { Colors } from '../../theme/colors';
import { resolveImageSource } from '../../theme/imageHelper';

export const AIItineraryProposalScreen: React.FC<{ navigation: any }> = ({
  navigation,
}) => {
  const insets = useSafeAreaInsets();
  const { plan, setPlan, wizardData, accessFor, accessLimit, consumeAI } = useTravel();
  const stay = STAYS.find((s) => s.id === (plan.stayId || wizardData.stayId));
  const total = plan.daysSchedule.reduce((n, d) => n + d.items.length, 0);
  const access = accessFor(plan.id);
  const remaining = Math.max(0, accessLimit(access.tier) - access.used);

  const handleRegenerate = async () => {
    consumeAI(plan.id, `regen-${Date.now()}`);
    const next = await tripService.generateTripPlan(wizardData);
    setPlan(next);
  };

  return (
    <AppBackground>
      <StatusBar barStyle="dark-content" />

      <View style={[styles.header, { paddingTop: Math.max(insets.top, 10) + 6 }]}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <ArrowLeft size={20} color="#0F2C59" />
        </TouchableOpacity>
        <View style={styles.headerCopy}>
          <Text style={styles.headerTitle}>Lịch trình đề xuất</Text>
          <Text style={styles.headerSub}>Xem lại trước khi thêm vào chuyến đi.</Text>
        </View>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        contentContainerStyle={styles.body}
        showsVerticalScrollIndicator={false}
      >
        {/* Lumi Route Tip */}
        <View style={styles.lumiCard}>
          <Image
            source={LocalImages.mascotRoute}
            style={styles.lumiImg}
            resizeMode="contain"
          />
          <View style={styles.lumiCopy}>
            <Text style={styles.lumiEyebrow}>● GỢI Ý TỪ LUMI</Text>
            <Text style={styles.lumiText}>
              Mình đã xếp lịch gợi ý cùng giờ ăn và nghỉ. Bạn xem lại, rồi chỉnh theo nhịp riêng nhé!
            </Text>
          </View>
        </View>

        {/* Dark Navy Proposal Summary */}
        <View style={styles.summaryCard}>
          <Image
            source={resolveImageSource(plan.coverImage)}
            style={styles.summaryCover}
            resizeMode="cover"
          />
          <View style={styles.summaryCopy}>
            <Text style={styles.summaryEyebrow}>BẢN NHÁP CHUYẾN ĐI</Text>
            <Text style={styles.summaryTitle}>
              {plan.destination} · {plan.days} ngày
            </Text>
            <Text style={styles.summaryMeta}>{plan.dates}</Text>
            <Text style={styles.summaryMeta}>
              {total} hoạt động mẫu · {plan.estimatedCostPerPerson}/người
            </Text>
          </View>
        </View>

        {/* Stay Info Card */}
        {stay && (
          <View style={styles.stayAnchorCard}>
            <BedDouble size={20} color="#0F2C59" />
            <View style={styles.stayAnchorCopy}>
              <Text style={styles.stayAnchorName}>{stay.name}</Text>
              <Text style={styles.stayAnchorDates}>
                {plan.checkIn || wizardData.startDate} → {plan.checkOut || wizardData.endDate}
              </Text>
              <Text style={styles.stayAnchorNote}>
                Gợi ý lộ trình dựa trên tọa độ chỗ ở.
              </Text>
            </View>
          </View>
        )}

        {/* Refine Button */}
        <TouchableOpacity
          style={styles.refineBtn}
          onPress={() => navigation.navigate('WizardPreferences')}
          activeOpacity={0.85}
        >
          <View style={styles.refineCopy}>
            <Text style={styles.refineTitle}>Tinh chỉnh chuyến đi</Text>
            <Text style={styles.refineSub}>
              Khách sạn · Sở thích · Gói chuyến đi — chọn sau cũng được
            </Text>
          </View>
          <ChevronRight size={18} color="#193E70" />
        </TouchableOpacity>

        <Text style={styles.footnote}>
          Bản xem trước dùng dữ liệu mẫu; chưa gọi dịch vụ AI và chưa tính tuyến đường bộ.
        </Text>

        {/* Days Preview */}
        {plan.daysSchedule.map((day) => (
          <View key={day.dayNumber} style={styles.dayCard}>
            <Text style={styles.dayEyebrow}>
              NGÀY {day.dayNumber} · {day.dateText}
            </Text>
            <Text style={styles.dayTitle}>{day.title}</Text>

            {day.items.map((item) => (
              <View key={item.id} style={styles.itemRow}>
                <Text style={styles.itemTime}>{item.time}</Text>
                <View style={styles.itemCopy}>
                  <Text style={styles.itemName}>{item.placeName}</Text>
                  <Text style={styles.itemMeta}>
                    {item.category} · {item.duration}
                  </Text>
                </View>
                {item.image && (
                  <Image
                    source={resolveImageSource(item.image)}
                    style={styles.itemImg}
                    resizeMode="cover"
                  />
                )}
              </View>
            ))}

            {day.items.length === 0 && (
              <Text style={styles.emptyDay}>
                Chưa có hoạt động mẫu cho ngày này. Bạn có thể thêm sau khi lưu chuyến đi.
              </Text>
            )}
          </View>
        ))}
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 14) + 6 }]}>
        <TouchableOpacity style={styles.textBtn} onPress={handleRegenerate}>
          <Text style={styles.textBtnLabel}>
            Tạo phương án khác · Còn {remaining} lượt AI
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.approveBtn}
          onPress={() => navigation.navigate('TripOverview')}
          activeOpacity={0.88}
        >
          <Check size={18} color={Colors.white} />
          <Text style={styles.approveText}>Dùng lịch trình này</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.textBtn}
          onPress={() => navigation.navigate('ItineraryEdit', { dayNumber: 1 })}
        >
          <Pencil size={14} color="#0F2C59" />
          <Text style={styles.textBtnLabel}>Lưu và chỉnh lịch trình</Text>
          <ChevronRight size={15} color="#0F2C59" />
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
    paddingTop: 12,
    paddingBottom: 28,
    gap: 14,
  },
  lumiCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#FFFDF2',
    borderWidth: 1,
    borderColor: 'rgba(241,185,76,0.45)',
    borderRadius: 16,
    padding: 12,
  },
  lumiImg: {
    width: 44,
    height: 44,
  },
  lumiCopy: {
    flex: 1,
  },
  lumiEyebrow: {
    fontSize: 10,
    fontWeight: '800',
    color: '#D97706',
  },
  lumiText: {
    fontSize: 12,
    color: '#454652',
    lineHeight: 17,
    marginTop: 2,
  },
  summaryCard: {
    backgroundColor: '#0F2C59',
    borderRadius: 22,
    overflow: 'hidden',
  },
  summaryCover: {
    width: '100%',
    height: 158,
  },
  summaryCopy: {
    padding: 18,
  },
  summaryEyebrow: {
    fontSize: 9.5,
    fontWeight: '700',
    letterSpacing: 1.4,
    color: '#93B2F8',
  },
  summaryTitle: {
    fontSize: 23,
    fontWeight: '800',
    color: Colors.white,
    marginTop: 5,
    marginBottom: 4,
  },
  summaryMeta: {
    fontSize: 11.5,
    color: '#DCE6FF',
    marginTop: 4,
  },
  stayAnchorCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    backgroundColor: '#EFF3FF',
    borderRadius: 19,
    padding: 16,
  },
  stayAnchorCopy: {
    flex: 1,
  },
  stayAnchorName: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#0F2C59',
  },
  stayAnchorDates: {
    fontSize: 12,
    color: '#0F2C59',
    marginTop: 3,
  },
  stayAnchorNote: {
    fontSize: 10.5,
    color: '#4A5F7A',
    marginTop: 3,
  },
  refineBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    padding: 15,
    backgroundColor: '#EDF3FF',
    borderWidth: 1,
    borderColor: '#D5E1F3',
    borderRadius: 18,
  },
  refineCopy: {
    flex: 1,
  },
  refineTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#193E70',
  },
  refineSub: {
    fontSize: 10.5,
    color: '#647D9C',
    marginTop: 4,
  },
  footnote: {
    fontSize: 10.5,
    color: '#4A5F7A',
    lineHeight: 16,
  },
  dayCard: {
    borderWidth: 1,
    borderColor: '#E8EEFB',
    borderRadius: 21,
    backgroundColor: Colors.white,
    padding: 16,
  },
  dayEyebrow: {
    fontSize: 10.5,
    color: '#4A5F7A',
    fontWeight: '600',
  },
  dayTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#0F2C59',
    marginTop: 5,
    marginBottom: 12,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: '#E8EEFB',
    paddingVertical: 12,
  },
  itemTime: {
    fontSize: 11.5,
    color: '#4A5F7A',
    fontWeight: '600',
  },
  itemCopy: {
    flex: 1,
  },
  itemName: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#0F2C59',
  },
  itemMeta: {
    fontSize: 10.5,
    color: '#4A5F7A',
    marginTop: 3,
  },
  itemImg: {
    width: 48,
    height: 48,
    borderRadius: 12,
  },
  emptyDay: {
    fontSize: 12,
    color: '#4A5F7A',
    lineHeight: 18,
  },
  footer: {
    backgroundColor: '#FCFDFF',
    borderTopWidth: 1,
    borderTopColor: '#E8EEFB',
    paddingHorizontal: 20,
    paddingTop: 10,
    gap: 6,
  },
  textBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    paddingVertical: 6,
  },
  textBtnLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#0F2C59',
  },
  approveBtn: {
    height: 48,
    borderRadius: 999,
    backgroundColor: '#0F2C59',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  approveText: {
    color: Colors.white,
    fontSize: 14.5,
    fontWeight: '700',
  },
});
