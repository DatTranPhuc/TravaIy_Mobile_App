import React from 'react';
import {
  Image,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Check, Clock, Navigation, X } from 'lucide-react-native';
import type { LocatedItem } from '../../features/travel/model';
import { Colors } from '../../theme/colors';
import { resolveImageSource } from '../../theme/imageHelper';

interface ActivityDetailModalProps {
  item: LocatedItem | null;
  onClose: () => void;
  onOpenMap: () => void;
  onMarkComplete: (id: string) => void;
}

export const ActivityDetailModal: React.FC<ActivityDetailModalProps> = ({
  item,
  onClose,
  onOpenMap,
  onMarkComplete,
}) => {
  return (
    <Modal
      visible={!!item}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.backdrop}>
        <View style={styles.card}>
          {item && (
            <>
              <View style={styles.header}>
                <Text style={styles.title}>{item.placeName}</Text>
                <TouchableOpacity onPress={onClose}>
                  <X size={20} color={Colors.textSecondary} />
                </TouchableOpacity>
              </View>

              <Image
                source={resolveImageSource(item.image)}
                style={styles.img}
                resizeMode="cover"
              />

              <View style={styles.detailsRow}>
                <View style={styles.badge}>
                  <Clock size={13} color={Colors.primary} />
                  <Text style={styles.badgeText}>
                    {item.time} · {item.duration}
                  </Text>
                </View>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{item.cost || 'Miễn phí'}</Text>
                </View>
              </View>

              <Text style={styles.note}>{item.note}</Text>

              <View style={styles.actionButtons}>
                <TouchableOpacity style={styles.directBtn} onPress={onOpenMap}>
                  <Navigation size={16} color={Colors.primary} />
                  <Text style={styles.directBtnText}>Xem bản đồ</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.navBtn}
                  onPress={() => onMarkComplete(item.id)}
                >
                  <Check size={16} color={Colors.white} />
                  <Text style={styles.navBtnText}>Hoàn thành</Text>
                </TouchableOpacity>
              </View>
            </>
          )}
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(7, 21, 51, 0.5)',
    justifyContent: 'flex-end',
  },
  card: {
    backgroundColor: Colors.card,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    gap: 14,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 17.5,
    fontWeight: '800',
    color: Colors.primary,
    flex: 1,
  },
  img: { width: '100%', height: 160, borderRadius: 16 },
  detailsRow: { flexDirection: 'row', gap: 10 },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
  },
  badgeText: { fontSize: 12, fontWeight: '700', color: Colors.primary },
  note: { fontSize: 12.5, color: '#475569', lineHeight: 18 },
  actionButtons: { flexDirection: 'row', gap: 10, marginTop: 4 },
  navBtn: {
    flex: 1,
    backgroundColor: Colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 13,
    borderRadius: 16,
  },
  navBtnText: { fontSize: 13, fontWeight: '700', color: Colors.white },
  directBtn: {
    flex: 1,
    backgroundColor: Colors.primaryLight,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 13,
    borderRadius: 16,
  },
  directBtnText: { fontSize: 13, fontWeight: '700', color: Colors.primary },
});
