import React from 'react';
import {
  Alert,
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
  ChevronLeft,
  Download,
  Plane,
  QrCode,
  Share2,
  ShieldCheck,
  Sparkles,
  Trash2,
} from 'lucide-react-native';
import { LocalImages } from '../../assets/images';
import { AppBackground } from '../../components/AppBackground';
import { Colors } from '../../theme/colors';

interface Props {
  navigation: any;
}

const BARCODE_BARS = [3, 1, 2, 4, 1, 3, 2, 1, 2, 3, 1, 4, 2, 1, 3, 1, 2, 2, 4, 1, 3, 2, 1, 3, 2, 1, 4, 2];

export const TravelDocumentDetailScreen: React.FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();

  const handleDelete = () => {
    Alert.alert('Xóa tài liệu', 'Bạn có chắc chắn muốn xóa vé máy bay này khỏi ví?', [
      { text: 'Hủy', style: 'cancel' },
      {
        text: 'Xóa',
        style: 'destructive',
        onPress: () => {
          Alert.alert('Đã xóa', 'Đã xóa tài liệu khỏi ví!');
          navigation.goBack();
        },
      },
    ]);
  };

  return (
    <AppBackground>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View style={[styles.header, { paddingTop: Math.max(insets.top, 10) + 6 }]}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
          activeOpacity={0.8}
        >
          <ChevronLeft size={22} color={Colors.primary} />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Thẻ lên máy bay</Text>

        <View style={styles.headerRight}>
          <TouchableOpacity
            style={styles.headerIconBtn}
            onPress={() => Alert.alert('Chia sẻ', 'Đã sao chép liên kết chia sẻ vé!')}
          >
            <Share2 size={18} color={Colors.primary} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerIconBtn} onPress={handleDelete}>
            <Trash2 size={18} color={Colors.danger} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Offline Ready Notice */}
        <View style={styles.offlineNotice}>
          <ShieldCheck size={16} color={Colors.success} />
          <Text style={styles.offlineText}>
            Đã lưu ngoại tuyến an toàn · Mở được khi không có mạng tại sân bay
          </Text>
        </View>

        {/* Airline Boarding Pass Card (matching web prototype navy header + gold accents) */}
        <View style={styles.ticketCard}>
          <View style={styles.ticketHeaderNavy}>
            <View style={styles.airlineRow}>
              <View style={styles.planeIconBg}>
                <Plane size={18} color={Colors.primary} />
              </View>
              <View>
                <Text style={styles.airlineName}>VietJet Air · VJ628</Text>
                <Text style={styles.flightNumber}>Mã đặt chỗ (PNR): VJ88291</Text>
              </View>
            </View>
            <View style={styles.economyBadge}>
              <Text style={styles.economyBadgeText}>Economy</Text>
            </View>
          </View>

          {/* Route Departure -> Arrival */}
          <View style={styles.routeRow}>
            <View style={styles.airportBox}>
              <Text style={styles.airportCode}>SGN</Text>
              <Text style={styles.airportCity}>TP. Hồ Chí Minh</Text>
              <Text style={styles.flightTime}>06:15 · T1</Text>
            </View>

            <View style={styles.flightDurationBox}>
              <Text style={styles.durationText}>1h 25m</Text>
              <View style={styles.flightLine}>
                <View style={styles.flightDot} />
                <View style={styles.flightDash} />
                <Plane
                  size={15}
                  color={Colors.secondary}
                  style={{ transform: [{ rotate: '45deg' }] }}
                />
                <View style={styles.flightDash} />
                <View style={styles.flightDot} />
              </View>
              <Text style={styles.directText}>Bay thẳng</Text>
            </View>

            <View style={[styles.airportBox, styles.airportRight]}>
              <Text style={styles.airportCode}>VTG</Text>
              <Text style={styles.airportCity}>Vũng Tàu</Text>
              <Text style={styles.flightTime}>07:40 · Bãi Sau</Text>
            </View>
          </View>

          {/* Dotted Cut Separator */}
          <View style={styles.ticketCutRow}>
            <View style={styles.cutCircleLeft} />
            <View style={styles.cutLine} />
            <View style={styles.cutCircleRight} />
          </View>

          {/* Passenger & Boarding Details */}
          <View style={styles.passengerGrid}>
            <View style={styles.gridItem}>
              <Text style={styles.gridLabel}>HÀNH KHÁCH</Text>
              <Text style={styles.gridVal}>HOANG / NAM MR</Text>
            </View>

            <View style={styles.gridItem}>
              <Text style={styles.gridLabel}>NGÀY BAY</Text>
              <Text style={styles.gridVal}>17/10/2026</Text>
            </View>

            <View style={styles.gridItem}>
              <Text style={styles.gridLabel}>LÊN MÁY BAY</Text>
              <Text style={styles.gridVal}>05:35</Text>
            </View>

            <View style={styles.gridItem}>
              <Text style={styles.gridLabel}>CỬA · GHẾ</Text>
              <Text style={[styles.gridVal, { color: Colors.primary }]}>Gate 04 · 14A</Text>
            </View>
          </View>

          {/* Barcode & QR Zone */}
          <View style={styles.barcodeZone}>
            <View style={styles.qrWrap}>
              <QrCode size={96} color={Colors.primary} />
            </View>
            <View style={styles.barsRow}>
              {BARCODE_BARS.map((w, idx) => (
                <View
                  key={idx}
                  style={[
                    styles.barLine,
                    { width: w, backgroundColor: idx % 2 === 0 ? Colors.primary : '#1E293B' },
                  ]}
                />
              ))}
            </View>
            <Text style={styles.barcodeCode}>VJ628-SGN-DAD-171026</Text>
            <Text style={styles.barcodeHelp}>
              Xuất trình mã này tại cửa an ninh và cổng lên máy bay
            </Text>
          </View>
        </View>

        {/* Bé Sao Lumi AI Reminder Box (matching web prototype) */}
        <View style={styles.lumiReminderCard}>
          <Image
            source={LocalImages.mascotMap}
            style={styles.lumiImg}
            resizeMode="contain"
          />
          <View style={styles.lumiBody}>
            <View style={styles.lumiBadgeRow}>
              <Sparkles size={12} color={Colors.secondary} />
              <Text style={styles.lumiEyebrow}>NHẮC NHỞ TỪ BÉ SAO LUMI</Text>
            </View>
            <Text style={styles.lumiDesc}>
              Bạn nên có mặt tại sân bay Tân Sơn Nhất trước 04:45 (trước giờ bay 90 phút) để làm thủ tục và ký gửi hành lý thuận tiện.
            </Text>
          </View>
        </View>

        {/* Action Button */}
        <TouchableOpacity
          style={styles.downloadBtn}
          onPress={() => Alert.alert('Lưu vé thành công ✨', 'Đã lưu thẻ lên máy bay vào thư viện ảnh!')}
          activeOpacity={0.86}
        >
          <Download size={18} color={Colors.white} />
          <Text style={styles.downloadBtnText}>Tải thẻ lên máy bay (PDF / Ảnh)</Text>
        </TouchableOpacity>
      </ScrollView>
    </AppBackground>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingBottom: 12,
    backgroundColor: Colors.card,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderSoft,
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: Colors.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 16.5,
    fontWeight: '800',
    color: Colors.primary,
  },
  headerRight: {
    flexDirection: 'row',
    gap: 8,
  },
  headerIconBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: Colors.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: 18,
    gap: 14,
    paddingBottom: 40,
  },
  offlineNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Colors.mintSoft,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#A7F3D0',
  },
  offlineText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: Colors.success,
    flex: 1,
  },
  ticketCard: {
    backgroundColor: Colors.card,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: Colors.borderSoft,
    overflow: 'hidden',
    elevation: 5,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
  },
  ticketHeaderNavy: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: Colors.primary,
  },
  airlineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  planeIconBg: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FBBF24',
    alignItems: 'center',
    justifyContent: 'center',
  },
  airlineName: {
    fontSize: 14.5,
    fontWeight: '800',
    color: Colors.white,
  },
  flightNumber: {
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: 1,
  },
  economyBadge: {
    backgroundColor: 'rgba(245, 158, 11, 0.22)',
    borderWidth: 1,
    borderColor: '#FBBF24',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  economyBadgeText: {
    fontSize: 10.5,
    fontWeight: '800',
    color: '#FBBF24',
  },
  routeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 18,
  },
  airportBox: {
    gap: 2,
    flex: 1,
  },
  airportRight: {
    alignItems: 'flex-end',
  },
  airportCode: {
    fontSize: 27,
    fontWeight: '900',
    color: Colors.primary,
  },
  airportCity: {
    fontSize: 11.5,
    color: Colors.textSecondary,
  },
  flightTime: {
    fontSize: 13,
    fontWeight: '800',
    color: Colors.text,
    marginTop: 4,
  },
  flightDurationBox: {
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 6,
  },
  durationText: {
    fontSize: 10.5,
    color: Colors.textSecondary,
    fontWeight: '700',
  },
  flightLine: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  flightDash: {
    width: 18,
    height: 1.5,
    backgroundColor: Colors.border,
  },
  flightDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: Colors.secondary,
  },
  directText: {
    fontSize: 9.5,
    color: Colors.success,
    fontWeight: '800',
  },
  ticketCutRow: {
    position: 'relative',
    height: 24,
    justifyContent: 'center',
  },
  cutCircleLeft: {
    position: 'absolute',
    left: -12,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.borderSoft,
  },
  cutCircleRight: {
    position: 'absolute',
    right: -12,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.borderSoft,
  },
  cutLine: {
    borderStyle: 'dashed',
    borderWidth: 1,
    borderColor: Colors.border,
    marginHorizontal: 16,
  },
  passengerGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    paddingVertical: 14,
    gap: 14,
  },
  gridItem: {
    width: '46%',
    gap: 2,
  },
  gridLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: '#94A3B8',
    letterSpacing: 0.8,
  },
  gridVal: {
    fontSize: 13.5,
    fontWeight: '800',
    color: Colors.text,
  },
  barcodeZone: {
    alignItems: 'center',
    backgroundColor: Colors.surfaceMuted,
    paddingVertical: 18,
    paddingHorizontal: 16,
    borderTopWidth: 1,
    borderTopColor: Colors.borderSoft,
    gap: 10,
  },
  qrWrap: {
    padding: 10,
    backgroundColor: Colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.borderSoft,
  },
  barsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    height: 28,
  },
  barLine: {
    height: '100%',
    borderRadius: 1,
  },
  barcodeCode: {
    fontSize: 12.5,
    fontWeight: '800',
    color: Colors.primary,
    letterSpacing: 1.5,
  },
  barcodeHelp: {
    fontSize: 10.5,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  lumiReminderCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: Colors.amberSoft,
    borderRadius: 20,
    padding: 14,
    borderWidth: 1,
    borderColor: Colors.amberBorder,
  },
  lumiImg: {
    width: 48,
    height: 48,
  },
  lumiBody: {
    flex: 1,
  },
  lumiBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginBottom: 3,
  },
  lumiEyebrow: {
    fontSize: 10,
    fontWeight: '800',
    color: '#B45309',
    letterSpacing: 0.6,
  },
  lumiDesc: {
    fontSize: 12,
    color: '#475569',
    lineHeight: 17,
  },
  downloadBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: Colors.primary,
    paddingVertical: 15,
    borderRadius: 999,
  },
  downloadBtnText: {
    fontSize: 13.5,
    fontWeight: '800',
    color: Colors.white,
  },
});
