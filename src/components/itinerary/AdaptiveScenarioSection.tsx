import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  ArrowRight,
  Clock,
  CloudRain,
  Coffee,
  Sparkles,
} from 'lucide-react-native';
import type {
  AdaptiveScenarioId,
  AdaptiveScenarioPreview,
} from '../../features/travel/adaptiveSchedule';
import { Colors } from '../../theme/colors';

interface AdaptiveScenarioSectionProps {
  activeScenario: AdaptiveScenarioId | null;
  preview: AdaptiveScenarioPreview | null;
  onSelectScenario: (id: AdaptiveScenarioId) => void;
  onKeepCurrent: () => void;
  onApplyPreview: () => void;
}

export const AdaptiveScenarioSection: React.FC<AdaptiveScenarioSectionProps> = ({
  activeScenario,
  preview,
  onSelectScenario,
  onKeepCurrent,
  onApplyPreview,
}) => {
  return (
    <View style={styles.section}>
      <View style={styles.header}>
        <Sparkles size={14} color={Colors.secondary} />
        <Text style={styles.eyebrow}>AI THÍCH ỨNG TẠI CHỖ</Text>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chipsRow}
      >
        <TouchableOpacity
          style={[styles.chip, activeScenario === 'delay' && styles.chipActive]}
          onPress={() => onSelectScenario('delay')}
          activeOpacity={0.85}
        >
          <Clock
            size={14}
            color={activeScenario === 'delay' ? Colors.white : Colors.secondary}
          />
          <Text
            style={[
              styles.chipText,
              activeScenario === 'delay' && styles.chipTextActive,
            ]}
          >
            Khởi hành trễ 60 phút
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.chip, activeScenario === 'rain' && styles.chipActive]}
          onPress={() => onSelectScenario('rain')}
          activeOpacity={0.85}
        >
          <CloudRain
            size={14}
            color={activeScenario === 'rain' ? Colors.white : Colors.accent}
          />
          <Text
            style={[
              styles.chipText,
              activeScenario === 'rain' && styles.chipTextActive,
            ]}
          >
            Chiều nay có mưa
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.chip, activeScenario === 'rest' && styles.chipActive]}
          onPress={() => onSelectScenario('rest')}
          activeOpacity={0.85}
        >
          <Coffee
            size={14}
            color={activeScenario === 'rest' ? Colors.white : Colors.success}
          />
          <Text
            style={[
              styles.chipText,
              activeScenario === 'rest' && styles.chipTextActive,
            ]}
          >
            Nhóm muốn nghỉ ngơi
          </Text>
        </TouchableOpacity>
      </ScrollView>

      {preview && (
        <View style={styles.diffCard}>
          <Text style={styles.diffTitle}>Đề xuất Lumi: {preview.title}</Text>
          <Text style={styles.diffSummary}>{preview.summary}</Text>

          <View style={styles.diffBox}>
            <View style={styles.diffColumn}>
              <Text style={styles.diffTagOld}>TRƯỚC</Text>
              <Text style={styles.diffTextOld} numberOfLines={1}>
                {preview.beforeLabel}
              </Text>
            </View>
            <ArrowRight size={14} color={Colors.secondary} />
            <View style={styles.diffColumn}>
              <Text style={styles.diffTagNew}>MỚI</Text>
              <Text style={styles.diffTextNew} numberOfLines={1}>
                {preview.afterLabel}
              </Text>
            </View>
          </View>

          <View style={styles.diffActions}>
            <TouchableOpacity
              style={styles.diffKeepBtn}
              onPress={onKeepCurrent}
              activeOpacity={0.85}
            >
              <Text style={styles.diffKeepText}>Giữ lịch hiện tại</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.diffApplyBtn}
              onPress={onApplyPreview}
              activeOpacity={0.88}
            >
              <Text style={styles.diffApplyText}>Áp dụng đề xuất</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  section: { gap: 10 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  eyebrow: {
    fontSize: 11,
    fontWeight: '800',
    color: Colors.primary,
    letterSpacing: 0.6,
  },
  chipsRow: { gap: 8 },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.card,
    borderRadius: 999,
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderWidth: 1,
    borderColor: Colors.borderSoft,
  },
  chipActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  chipText: { fontSize: 12.5, fontWeight: '700', color: Colors.text },
  chipTextActive: { color: Colors.white },
  diffCard: {
    backgroundColor: Colors.card,
    borderRadius: 20,
    padding: 14,
    borderWidth: 1.5,
    borderColor: Colors.amberBorder,
    gap: 10,
  },
  diffTitle: { fontSize: 14, fontWeight: '800', color: Colors.primary },
  diffSummary: { fontSize: 12, color: Colors.textSecondary, lineHeight: 17 },
  diffBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Colors.surfaceMuted,
    padding: 10,
    borderRadius: 14,
  },
  diffColumn: { flex: 1, gap: 2 },
  diffTagOld: { fontSize: 9.5, fontWeight: '800', color: Colors.textSecondary },
  diffTextOld: {
    fontSize: 11.5,
    color: Colors.textSecondary,
    textDecorationLine: 'line-through',
  },
  diffTagNew: { fontSize: 9.5, fontWeight: '800', color: Colors.success },
  diffTextNew: { fontSize: 11.5, fontWeight: '700', color: Colors.primary },
  diffActions: { flexDirection: 'row', gap: 10 },
  diffKeepBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 14,
    alignItems: 'center',
    backgroundColor: Colors.surfaceMuted,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  diffKeepText: { fontSize: 12.5, fontWeight: '700', color: Colors.textSecondary },
  diffApplyBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 14,
    alignItems: 'center',
    backgroundColor: Colors.success,
  },
  diffApplyText: { fontSize: 12.5, fontWeight: '800', color: Colors.white },
});
