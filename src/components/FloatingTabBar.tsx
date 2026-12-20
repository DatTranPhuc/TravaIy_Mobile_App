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
 * Floating centered pill navigation bar matching prototype BottomNav:
 * Trang chủ | + Tạo chuyến | Khám phá | Chuyến đi | Tài khoản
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
          size={isFocused ? 16 : 20}
          color="#FFA62B"
          strokeWidth={1.95}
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
        { bottom: Math.max(insets.bottom, 10) + 6 },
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
          <PlusCircle size={20} color="#FFA62B" strokeWidth={1.95} />
        </TouchableOpacity>

        {restRoutes.map((route, idx) => renderRouteButton(route, idx + 1))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    left: 14,
    right: 14,
    alignItems: 'center',
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderRadius: 999,
    paddingHorizontal: 10,
    height: 64,
    gap: 2,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 10,
  },
  tabItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: 40,
    height: 44,
    borderRadius: 999,
    gap: 6,
  },
  tabItemActive: {
    width: 'auto',
    backgroundColor: '#0F2C59',
    paddingHorizontal: 14,
    height: 44,
  },
  activeLabel: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: -0.2,
  },
  activeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#FFA62B',
  },
});
