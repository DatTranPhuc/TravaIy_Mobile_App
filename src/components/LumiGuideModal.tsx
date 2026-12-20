import React, { useEffect, useState } from 'react';
import {
  Dimensions,
  Image,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { ArrowLeft, ArrowRight, X } from 'lucide-react-native';
import { LocalImages } from '../assets/images';
import { Colors } from '../theme/colors';

export interface GuideStep {
  title: string;
  text: string;
  mascot: keyof typeof LocalImages;
  isPill?: boolean;
}

const HOME_GUIDE_STEPS: GuideStep[] = [
  {
    title: 'Bắt đầu chuyến đi mới',
    text: 'Chạm Chọn điểm đến để chọn thành phố, ngày đi và để Lumi lên lịch trình cho bạn.',
    mascot: 'mascotNonla',
    isPill: true,
  },
  {
    title: 'Tìm chỗ ở & Bản đồ ảnh',
    text: 'Mở nhanh bộ sưu tập khách sạn theo ngân sách hoặc xem lại ảnh kỷ niệm trên bản đồ.',
    mascot: 'mascotMap',
  },
  {
    title: 'Tiếp tục kế hoạch đang có',
    text: 'Chạm vào thẻ chuyến đi để vào thẳng lịch hôm nay, lịch từng ngày và công cụ nhóm.',
    mascot: 'mascotTour',
  },
  {
    title: 'Trợ lý & Hướng dẫn Lumi',
    text: 'Mở Hỏi Lumi để hỏi lịch, chi tiêu, đường đi; hoặc bấm nút ? trên đầu trang để xem lại hướng dẫn.',
    mascot: 'mascotAnnounce',
    isPill: true,
  },
];

interface SpotRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface LumiGuideModalProps {
  visible: boolean;
  onClose: () => void;
  targetRefs?: React.RefObject<React.ComponentRef<typeof View> | null>[];
  onStepChange?: (stepIndex: number) => void;
}

export const LumiGuideModal: React.FC<LumiGuideModalProps> = ({
  visible,
  onClose,
  targetRefs = [],
  onStepChange,
}) => {
  const [step, setStep] = useState(0);
  const [spot, setSpot] = useState<SpotRect | null>(null);
  const [cardHeight, setCardHeight] = useState(210);

  const { width: screenW, height: screenH } = Dimensions.get('window');

  useEffect(() => {
    if (visible) {
      setStep(0);
    }
  }, [visible]);

  useEffect(() => {
    if (!visible) return;
    onStepChange?.(step);

    const timer = setTimeout(() => {
      const ref = targetRefs[step];
      if (!ref?.current?.measureInWindow) {
        setSpot(null);
        return;
      }
      ref.current.measureInWindow((x, y, width, height) => {
        if (width > 0 && height > 0) {
          const pad = 6;
          setSpot({
            x: Math.max(4, x - pad),
            y: Math.max(4, y - pad),
            width: Math.min(screenW - 8, width + pad * 2),
            height: height + pad * 2,
          });
        } else {
          setSpot(null);
        }
      });
    }, 80);

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible, step]);

  const current = HOME_GUIDE_STEPS[step] || HOME_GUIDE_STEPS[0];
  const isFirst = step === 0;
  const isLast = step === HOME_GUIDE_STEPS.length - 1;

  const cardWidth = Math.min(340, screenW - 28);
  const cardLeft = (screenW - cardWidth) / 2;

  const placeBelow = spot ? spot.y + spot.height / 2 < screenH * 0.55 : true;
  const cardTop = spot
    ? placeBelow
      ? Math.min(screenH - cardHeight - 24, spot.y + spot.height + 14)
      : Math.max(24, spot.y - cardHeight - 14)
    : (screenH - cardHeight) / 2;

  const targetCenterX = spot ? spot.x + spot.width / 2 : screenW / 2;
  const arrowLeft = Math.max(24, Math.min(cardWidth - 38, targetCenterX - cardLeft - 7));

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <View style={styles.root}>
        {/* 4-rect Spotlight Scrim */}
        {spot ? (
          <>
            <Pressable
              style={[styles.scrim, { top: 0, left: 0, right: 0, height: spot.y }]}
              onPress={onClose}
            />
            <Pressable
              style={[
                styles.scrim,
                { top: spot.y, left: 0, width: spot.x, height: spot.height },
              ]}
              onPress={onClose}
            />
            <Pressable
              style={[
                styles.scrim,
                {
                  top: spot.y,
                  left: spot.x + spot.width,
                  right: 0,
                  height: spot.height,
                },
              ]}
              onPress={onClose}
            />
            <Pressable
              style={[
                styles.scrim,
                { top: spot.y + spot.height, left: 0, right: 0, bottom: 0 },
              ]}
              onPress={onClose}
            />

            {/* Spotlight Ring around Target */}
            <View
              pointerEvents="none"
              style={[
                styles.spotlightRing,
                {
                  top: spot.y,
                  left: spot.x,
                  width: spot.width,
                  height: spot.height,
                  borderRadius: current.isPill ? 999 : 20,
                },
              ]}
            />
          </>
        ) : (
          <Pressable style={[StyleSheet.absoluteFill, styles.scrim]} onPress={onClose} />
        )}

        {/* Anchored Speech-Bubble Card */}
        <View
          onLayout={(e) => setCardHeight(e.nativeEvent.layout.height)}
          style={[
            styles.card,
            {
              width: cardWidth,
              left: cardLeft,
              top: cardTop,
            },
          ]}
        >
          {spot && placeBelow && (
            <View style={[styles.pointerUp, { left: arrowLeft }]} />
          )}
          {spot && !placeBelow && (
            <View style={[styles.pointerDown, { left: arrowLeft }]} />
          )}

          <TouchableOpacity
            style={styles.closeBtn}
            onPress={onClose}
            accessibilityLabel="Đóng hướng dẫn"
          >
            <X size={17} color="#64748B" />
          </TouchableOpacity>

          <View style={styles.topRow}>
            <Image
              source={LocalImages[current.mascot]}
              style={styles.mascot}
              resizeMode="contain"
            />
            <View style={styles.headerCopy}>
              <Text style={styles.category}>
                Trang chủ · {step + 1}/{HOME_GUIDE_STEPS.length}
              </Text>
              <Text style={styles.title}>{current.title}</Text>
            </View>
          </View>

          <Text style={styles.bodyText}>{current.text}</Text>

          <View style={styles.progressRow}>
            {HOME_GUIDE_STEPS.map((_, idx) => (
              <View
                key={idx}
                style={[
                  styles.progressDot,
                  idx === step && styles.progressDotActive,
                ]}
              />
            ))}
          </View>

          <View style={styles.actionsRow}>
            <TouchableOpacity
              style={[styles.prevBtn, isFirst && styles.prevBtnDisabled]}
              disabled={isFirst}
              onPress={() => setStep((s) => Math.max(0, s - 1))}
            >
              <ArrowLeft size={14} color={isFirst ? '#94A3B8' : '#0F2C59'} />
              <Text style={[styles.prevText, isFirst && { color: '#94A3B8' }]}>
                Trước
              </Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.skipBtn} onPress={onClose}>
              <Text style={styles.skipText}>Bỏ qua</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.nextBtn}
              onPress={() => (isLast ? onClose() : setStep((s) => s + 1))}
              activeOpacity={0.88}
            >
              <Text style={styles.nextText}>
                {isLast ? 'Đã hiểu' : 'Tiếp theo'}
              </Text>
              <ArrowRight size={15} color="#FFA62B" />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  scrim: {
    position: 'absolute',
    backgroundColor: 'rgba(15, 44, 89, 0.56)',
  },
  spotlightRing: {
    position: 'absolute',
    borderWidth: 2.5,
    borderColor: '#FFA62B',
    shadowColor: '#FFA62B',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 12,
  },
  card: {
    position: 'absolute',
    backgroundColor: Colors.white,
    borderRadius: 24,
    padding: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.22,
    shadowRadius: 24,
    elevation: 14,
  },
  pointerUp: {
    position: 'absolute',
    top: -7,
    width: 14,
    height: 14,
    backgroundColor: Colors.white,
    transform: [{ rotate: '45deg' }],
  },
  pointerDown: {
    position: 'absolute',
    bottom: -7,
    width: 14,
    height: 14,
    backgroundColor: Colors.white,
    transform: [{ rotate: '45deg' }],
  },
  closeBtn: {
    position: 'absolute',
    top: 14,
    right: 14,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingRight: 28,
    marginBottom: 10,
  },
  mascot: {
    width: 62,
    height: 62,
  },
  headerCopy: {
    flex: 1,
  },
  category: {
    fontSize: 11,
    fontWeight: '800',
    color: '#FFA62B',
    marginBottom: 3,
  },
  title: {
    fontSize: 17,
    fontWeight: '800',
    color: '#0F2C59',
    lineHeight: 22,
  },
  bodyText: {
    fontSize: 13,
    lineHeight: 20,
    color: '#4A5F7A',
    marginBottom: 14,
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 16,
  },
  progressDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#CBD5E1',
  },
  progressDotActive: {
    width: 22,
    backgroundColor: '#0F2C59',
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  prevBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  prevBtnDisabled: {
    opacity: 0.5,
  },
  prevText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#0F2C59',
  },
  skipBtn: {
    backgroundColor: '#EFF3FF',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
  },
  skipText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#0F2C59',
  },
  nextBtn: {
    backgroundColor: '#0F2C59',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 999,
  },
  nextText: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.white,
  },
});
