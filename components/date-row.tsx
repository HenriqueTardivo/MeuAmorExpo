import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';

import { Text } from '@/components/ui';
import { daysLabel, daysUntil, formatDatePtBr } from '@/lib/countdown';
import { type ImportantDate } from '@/store/useAppStore';
import { colors, radius, spacing } from '@/theme';

type Props = { item: ImportantDate };

export function DateRow({ item }: Props) {
  const date = new Date(item.date);
  const days = daysUntil(date);

  return (
    <View style={styles.row}>
      <View style={styles.icon}>
        <Ionicons name="heart" size={20} color={colors.primary} />
      </View>
      <View style={styles.body}>
        <Text variant="subtitle" numberOfLines={1}>
          {item.title}
        </Text>
        <Text variant="label">{formatDatePtBr(date)}</Text>
      </View>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{daysLabel(days)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.sm,
  },
  icon: {
    width: 40,
    height: 40,
    borderRadius: radius.pill,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: { flex: 1, gap: 2 },
  badge: {
    backgroundColor: colors.primarySoft,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  badgeText: {
    color: colors.primaryDark,
    fontFamily: 'Inter_600SemiBold',
    fontSize: 13,
  },
});
