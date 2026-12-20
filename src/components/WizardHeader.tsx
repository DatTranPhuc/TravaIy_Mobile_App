import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, HelpCircle, X } from 'lucide-react-native';
import { Colors } from '../theme/colors';

interface WizardHeaderProps {
  navigation: any;
  step: number;
  totalSteps?: number;
  titleContext?: string;
  onHelpPress?: () => void;
}

/**
 * 6-segment Wizard header matching the Web Prototype (`Bước X/6 · [Destination]`).
 */
export const WizardHeader: React.FC<WizardHeaderProps> = ({
  navigation,
  step,
  totalSteps = 6,
  titleContext,
  onHelpPress,
}) => {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.wrapper, { paddingTop: Math.max(insets.top, 10) + 6 }]}>
      <View style={styles.topRow}>
        <TouchableOpacity
          style={styles.circleBtn}
          onPress={() => navigation.goBack()}
          activeOpacity={0.8}
          accessibilityLabel="Quay lại"
        >
          <ArrowLeft size={20} color={Colors.primary} />
        </TouchableOpacity>

        <Text style={styles.title} numberOfLines={1}>
          Bước {step}/{totalSteps}
          {titleContext ? ` · ${titleContext}` : ''}
        </Text>

        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          {onHelpPress && (
            <TouchableOpacity
              style={styles.circleBtn}
              onPress={onHelpPress}
              activeOpacity={0.8}
              accessibilityLabel="Hướng dẫn Lumi"
            >
              <HelpCircle size={18} color="#FFA62B" />
            </TouchableOpacity>
          )}
          <TouchableOpacity
            style={styles.circleBtn}
            onPress={() => navigation.navigate('MainTabs')}
            activeOpacity={0.8}
            accessibilityLabel="Đóng"
          >
            <X size={19} color={Colors.textSecondary} />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.segmentsRow}>
        {Array.from({ length: totalSteps }, (_, idx) => {
          const segNumber = idx + 1;
          const isCurrent = segNumber === step;
          const isDone = segNumber < step;
          return (
            <View
              key={segNumber}
              style={[
                styles.segment,
                isDone && styles.segmentDone,
                isCurrent && styles.segmentCurrent,
              ]}
            />
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: 'rgba(255, 255, 255, 0.94)',
    paddingHorizontal: 18,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderSoft,
    gap: 10,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  circleBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.surfaceMuted,
    borderWidth: 1,
    borderColor: Colors.borderSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    flex: 1,
    textAlign: 'center',
    fontSize: 13.5,
    fontWeight: '800',
    color: Colors.primary,
  },
  segmentsRow: {
    flexDirection: 'row',
    gap: 6,
  },
  segment: {
    flex: 1,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#E0E7F3',
  },
  segmentDone: {
    backgroundColor: '#93B2F8',
  },
  segmentCurrent: {
    backgroundColor: Colors.primaryDeep,
  },
});
