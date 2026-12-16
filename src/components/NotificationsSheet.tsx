import React from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Bell,
  CheckCheck,
  CloudSun,
  MessageCircle,
  Sparkles,
  X,
} from 'lucide-react-native';
import { Colors } from '../theme/colors';
import type { NotificationItem } from '../types/travel';

interface NotificationsSheetProps {
  visible: boolean;
  notifications: NotificationItem[];
  onClose: () => void;
  onMarkAllRead: () => void;
  onSelectNotification: (item: NotificationItem) => void;
}

export const NotificationsSheet: React.FC<NotificationsSheetProps> = ({
  visible,
  notifications,
  onClose,
  onMarkAllRead,
  onSelectNotification,
}) => {
  const insets = useSafeAreaInsets();
  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const renderTypeIcon = (type: NotificationItem['type']) => {
    if (type === 'weather') {
      return (
        <View style={[styles.typeIcon, { backgroundColor: Colors.amberSoft }]}>
          <CloudSun size={18} color={Colors.secondary} />
        </View>
      );
    }
    if (type === 'social') {
      return (
        <View style={[styles.typeIcon, { backgroundColor: Colors.indigoSoft }]}>
          <MessageCircle size={18} color={Colors.accent} />
        </View>
      );
    }
    return (
      <View style={[styles.typeIcon, { backgroundColor: Colors.primaryLight }]}>
        <Sparkles size={18} color={Colors.primary} />
      </View>
    );
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable
          style={[styles.sheet, { paddingBottom: Math.max(insets.bottom, 16) + 12 }]}
          onPress={(e) => e.stopPropagation()}
        >
          <View style={styles.handle} />

          <View style={styles.header}>
            <View style={styles.titleRow}>
              <View style={styles.bellWrap}>
                <Bell size={18} color={Colors.secondary} />
              </View>
              <View>
                <Text style={styles.title}>Thông báo</Text>
                <Text style={styles.subtitle}>
                  {unreadCount > 0 ? `${unreadCount} thông báo chưa đọc` : 'Đã xem tất cả'}
                </Text>
              </View>
            </View>

            <View style={styles.headerActions}>
              {unreadCount > 0 && (
                <TouchableOpacity
                  style={styles.markReadBtn}
                  onPress={onMarkAllRead}
                  activeOpacity={0.8}
                >
                  <CheckCheck size={14} color={Colors.primary} />
                  <Text style={styles.markReadText}>Đọc hết</Text>
                </TouchableOpacity>
              )}
              <TouchableOpacity
                style={styles.closeBtn}
                onPress={onClose}
                activeOpacity={0.8}
              >
                <X size={18} color={Colors.textSecondary} />
              </TouchableOpacity>
            </View>
          </View>

          <ScrollView style={styles.list} showsVerticalScrollIndicator={false}>
            {notifications.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={[styles.itemCard, !item.isRead && styles.itemUnread]}
                onPress={() => onSelectNotification(item)}
                activeOpacity={0.85}
              >
                {renderTypeIcon(item.type)}
                <View style={styles.itemBody}>
                  <View style={styles.itemTop}>
                    <Text style={styles.itemTitle} numberOfLines={1}>
                      {item.title}
                    </Text>
                    <Text style={styles.itemTime}>{item.timeAgo}</Text>
                  </View>
                  <Text style={styles.itemMessage}>{item.message}</Text>
                </View>
                {!item.isRead && <View style={styles.unreadDot} />}
              </TouchableOpacity>
            ))}
          </ScrollView>
        </Pressable>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(7, 21, 51, 0.45)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: Colors.card,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 20,
    paddingTop: 10,
    maxHeight: '72%',
  },
  handle: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.border,
    marginBottom: 14,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  bellWrap: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: Colors.amberSoft,
    borderWidth: 1,
    borderColor: Colors.amberBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 17,
    fontWeight: '800',
    color: Colors.primary,
  },
  subtitle: {
    fontSize: 11.5,
    color: Colors.textSecondary,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  markReadBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },
  markReadText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: Colors.primary,
  },
  closeBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: Colors.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  list: {
    marginBottom: 4,
  },
  itemCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    padding: 13,
    borderRadius: 18,
    backgroundColor: Colors.surfaceMuted,
    borderWidth: 1,
    borderColor: Colors.borderSoft,
    marginBottom: 10,
  },
  itemUnread: {
    backgroundColor: Colors.white,
    borderColor: '#DBEAFE',
  },
  typeIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemBody: {
    flex: 1,
  },
  itemTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 3,
  },
  itemTitle: {
    fontSize: 13.5,
    fontWeight: '800',
    color: Colors.text,
    flex: 1,
  },
  itemTime: {
    fontSize: 11,
    color: Colors.textSecondary,
  },
  itemMessage: {
    fontSize: 12.5,
    color: '#475569',
    lineHeight: 18,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.secondary,
    marginTop: 4,
  },
});
