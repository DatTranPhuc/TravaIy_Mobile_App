import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  ArrowLeft,
  CalendarDays,
  Camera,
  Compass,
  CreditCard,
  MapPin,
  ShieldCheck,
  Users,
} from 'lucide-react-native';
import { useTravel } from '../features/travel/TravelContext';
import { Colors } from '../theme/colors';

export type WorkspaceTabId =
  | 'overview'
  | 'itinerary'
  | 'map'
  | 'preparation'
  | 'group'
  | 'memories';

interface TripWorkspaceHeaderProps {
  navigation: any;
  activeTab: WorkspaceTabId;
  rightAction?: React.ReactNode;
}

const WORKSPACE_TABS: {
  id: WorkspaceTabId;
  label: string;
  screen: string;
  params?: Record<string, any>;
  Icon: React.ComponentType<{ size?: number; color?: string }>;
}[] = [
  { id: 'overview', label: 'Tổng quan', screen: 'TripOverview', Icon: Compass },
  { id: 'itinerary', label: 'Lịch trình', screen: 'DayItinerary', Icon: CalendarDays },
  {
    id: 'map',
    label: 'Bản đồ',
    screen: 'MapView',
    params: { fromWorkspace: true },
    Icon: MapPin,
  },
  { id: 'preparation', label: 'Chuẩn bị', screen: 'TripPreparation', Icon: ShieldCheck },
  { id: 'group', label: 'Nhóm', screen: 'GroupSpace', Icon: Users },
  { id: 'memories', label: 'Kỷ niệm', screen: 'JournalAlbum', Icon: Camera },
];

/**
 * Sticky Trip Workspace header + 6-tab sub-navigation matching the web prototype.
 */
export const TripWorkspaceHeader: React.FC<TripWorkspaceHeaderProps> = ({
  navigation,
  activeTab,
  rightAction,
}) => {
  const insets = useSafeAreaInsets();
  const { plan } = useTravel();

  const handleBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.navigate('MainTabs');
    }
  };

  return (
    <View style={[styles.wrapper, { paddingTop: Math.max(insets.top, 10) + 6 }]}>
      <View style={styles.topRow}>
        <TouchableOpacity
          style={styles.iconBtn}
          onPress={handleBack}
          activeOpacity={0.8}
          accessibilityLabel="Quay lại"
        >
          <ArrowLeft size={20} color={Colors.primary} />
        </TouchableOpacity>

        <View style={styles.titleBlock}>
          <Text style={styles.title} numberOfLines={1}>
            {plan.destination} · {plan.days} ngày
          </Text>
          <Text style={styles.subtitle} numberOfLines={1}>
            {plan.dates} · {plan.estimatedCostPerPerson}
          </Text>
        </View>

        {rightAction || (
          <TouchableOpacity
            style={styles.iconBtn}
            onPress={() => navigation.navigate('TravelWallet')}
            activeOpacity={0.8}
            accessibilityLabel="Ví giấy tờ"
          >
            <CreditCard size={19} color={Colors.secondary} />
          </TouchableOpacity>
        )}
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.tabsRow}
      >
        {WORKSPACE_TABS.map((tab) => {
          const isActive = tab.id === activeTab;
          const Icon = tab.Icon;
          return (
            <TouchableOpacity
              key={tab.id}
              style={[styles.tabPill, isActive && styles.tabPillActive]}
              onPress={() => {
                if (!isActive) {
                  navigation.replace(tab.screen, tab.params);
                }
              }}
              activeOpacity={0.85}
            >
              <Icon size={14} color={isActive ? '#FBBF24' : Colors.textSecondary} />
              <Text style={[styles.tabLabel, isActive && styles.tabLabelActive]}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: Colors.card,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderSoft,
    paddingBottom: 10,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    gap: 10,
    marginBottom: 10,
  },
  iconBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: Colors.surfaceMuted,
    borderWidth: 1,
    borderColor: Colors.borderSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleBlock: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.primary,
  },
  subtitle: {
    fontSize: 11.5,
    color: Colors.textSecondary,
    marginTop: 1,
  },
  tabsRow: {
    paddingHorizontal: 16,
    gap: 8,
  },
  tabPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: Colors.surfaceMuted,
    borderWidth: 1,
    borderColor: Colors.borderSoft,
  },
  tabPillActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  tabLabel: {
    fontSize: 12.5,
    fontWeight: '700',
    color: Colors.textSecondary,
  },
  tabLabelActive: {
    color: Colors.white,
  },
});
