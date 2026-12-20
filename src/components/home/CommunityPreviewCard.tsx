import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import {
  ArrowUpRight,
  Heart,
  MessageCircle,
  Share2,
  Users,
} from 'lucide-react-native';
import { LocalImages } from '../../assets/images';
import { Colors } from '../../theme/colors';

interface CommunityPreviewCardProps {
  liked: boolean;
  onToggleLike: () => void;
  onOpenFeed: () => void;
}

export const CommunityPreviewCard: React.FC<CommunityPreviewCardProps> = ({
  liked,
  onToggleLike,
  onOpenFeed,
}) => {
  return (
    <View style={styles.sectionWrap}>
      <View style={styles.sectionTitleRow}>
        <View style={styles.commTitleGroup}>
          <Users size={19} color={Colors.primary} />
          <Text style={styles.sectionTitle}>Cộng đồng TravAIy</Text>
        </View>
        <TouchableOpacity onPress={onOpenFeed}>
          <Text style={styles.seeAllText}>Xem thêm ›</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={styles.communityCard}
        onPress={onOpenFeed}
        activeOpacity={0.9}
      >
        <View style={styles.commAuthorRow}>
          <View style={styles.commAvatar}>
            <Text style={styles.commAvatarText}>LC</Text>
          </View>
          <View style={styles.commAuthorInfo}>
            <Text style={styles.commAuthorName}>Linh Chi</Text>
            <Text style={styles.commTime}>2 giờ trước · Bãi Sao, Phú Quốc</Text>
          </View>
          <ArrowUpRight size={18} color={Colors.secondary} />
        </View>

        <View style={styles.commPostBodyRow}>
          <Text style={styles.commPostText}>
            Hoàng hôn ở Bãi Sao thật sự đẹp ngoài mong đợi! Nước biển trong xanh, cát trắng mịn.
          </Text>
          <Image
            source={LocalImages.beach}
            style={styles.commPostThumb}
            resizeMode="cover"
          />
        </View>

        <View style={styles.commActionsRow}>
          <TouchableOpacity style={styles.commActionBtn} onPress={onToggleLike}>
            <Heart
              size={18}
              color={liked ? Colors.danger : Colors.textSecondary}
              fill={liked ? Colors.danger : 'transparent'}
            />
            <Text style={styles.commActionText}>{liked ? 244 : 243}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.commActionBtn} onPress={onOpenFeed}>
            <MessageCircle size={18} color={Colors.textSecondary} />
            <Text style={styles.commActionText}>32</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.commActionBtn} onPress={onOpenFeed}>
            <Share2 size={18} color={Colors.textSecondary} />
          </TouchableOpacity>

          <Text style={styles.sampleBadge}>Bài mẫu</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  sectionWrap: { gap: 10 },
  sectionTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  commTitleGroup: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.primary,
  },
  seeAllText: { fontSize: 12.5, fontWeight: '700', color: Colors.primary },
  communityCard: {
    backgroundColor: Colors.card,
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.borderSoft,
    gap: 12,
  },
  commAuthorRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  commAvatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  commAvatarText: { color: Colors.white, fontSize: 13, fontWeight: '800' },
  commAuthorInfo: { flex: 1 },
  commAuthorName: { fontSize: 14, fontWeight: '800', color: Colors.text },
  commTime: { fontSize: 11, color: Colors.textSecondary },
  commPostBodyRow: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
    marginVertical: 2,
  },
  commPostText: { flex: 1, fontSize: 13, color: '#334155', lineHeight: 19 },
  commPostThumb: { width: 88, height: 96, borderRadius: 14 },
  commActionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    borderTopWidth: 1,
    borderTopColor: Colors.borderSoft,
    paddingTop: 10,
  },
  commActionBtn: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  commActionText: { fontSize: 12, fontWeight: '600', color: Colors.textSecondary },
  sampleBadge: {
    marginLeft: 'auto',
    fontSize: 11,
    color: Colors.textSecondary,
    backgroundColor: Colors.surfaceMuted,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
});
