import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Briefcase,
  Compass,
  Home,
  PlusCircle,
  User,
} from 'lucide-react-native';
import { Colors } from '../theme/colors';

interface FloatingTabBarProps extends BottomTabBarProps {
  onOpenCreate: () => void;
}

const TAB_META: Record<
  string,
  { label: string; Icon: React.ComponentType<{ size?: number; color?: string; strokeWidth?: number }> }
> = {
  HomeTab: { label: 'Trang chủ', Icon: Home },
  ExploreTab: { label: 'Khám phá', Icon: Compass },
  TripsTab: { label: 'Chuyến đi', Icon: Briefcase },
  ProfileTab: { label: 'Tài khoản', Icon: User },
};

/**
 * Floating centered pill navigation bar with 5 items:
 * Trang chủ | + Tạo chuyến (opens modal) | Khám phá | Chuyến đi | Tài khoản
 */
export const FloatingTabBar: React.FC<FloatingTabBarProps> = ({
  state,
  navigation,
  onOpenCreate,
}) => {
  const insets = useSafeAreaInsets();

  const renderRouteButton = (route: (typeof state.routes)[number], index: number) => {
    const isFocused = state.index === index;
    const meta = TAB_META[route.name] || { label: route.name, Icon: Home };
    const { Icon, label } = meta;

    const onPress = () => {
      const event = navigation.emit({
        type: 'tabPress',
        target: route.key,
        canPreventDefault: true,
      });

      if (!isFocused && !event.defaultPrevented) {
        navigation.navigate(route.name);
      }
    };

    return (
      <TouchableOpacity
        key={route.key}
        accessibilityRole="button"
        accessibilityState={isFocused ? { selected: true } : {}}
        accessibilityLabel={label}
        onPress={onPress}
        activeOpacity={0.85}
        style={[styles.tabItem, isFocused && styles.tabItemActive]}
      >
        <Icon
          size={19}
          color={isFocused ? '#FBBF24' : Colors.secondary}
          strokeWidth={isFocused ? 2.2 : 1.9}
        />
        {isFocused && (
          <>
            <Text style={styles.activeLabel} numberOfLines={1}>
              {label}
            </Text>
            <View style={styles.activeDot} />
          </>
        )}
      </TouchableOpacity>
    );
  };

  const firstRoute = state.routes[0];
  const restRoutes = state.routes.slice(1);

  return (
    <View
      pointerEvents="box-none"
      style={[
        styles.wrapper,
        { bottom: Math.max(insets.bottom, 10) + 8 },
      ]}
    >
      <View style={styles.pill}>
        {firstRoute && renderRouteButton(firstRoute, 0)}

        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel="Tạo chuyến"
          onPress={onOpenCreate}
          activeOpacity={0.8}
          style={styles.tabItem}
        >
          <PlusCircle size={20} color={Colors.secondary} strokeWidth={1.9} />
        </TouchableOpacity>

        {restRoutes.map((route, idx) => renderRouteButton(route, idx + 1))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    left: 16,
    right: 16,
    alignItems: 'center',
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 6,
    gap: 4,
    borderWidth: 1,
    borderColor: Colors.borderSoft,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.14,
    shadowRadius: 20,
    elevation: 10,
  },
  tabItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 11,
    paddingVertical: 10,
    borderRadius: 999,
    gap: 6,
  },
  tabItemActive: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  activeLabel: {
    color: Colors.white,
    fontSize: 12.5,
    fontWeight: '800',
  },
  activeDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: '#FBBF24',
  },
});
