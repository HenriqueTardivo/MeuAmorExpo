import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, View } from 'react-native';

import { Avatar, Text } from '@/components/ui';
import { useAppStore, type Task } from '@/store/useAppStore';
import { colors, radius, spacing } from '@/theme';

type Props = { task: Task };

export function TaskRow({ task }: Props) {
  const toggleTask = useAppStore((s) => s.toggleTask);
  const partnerName = useAppStore((s) => s.partner.name);
  const whoName = task.who === 'you' ? 'Você' : partnerName;

  return (
    <Pressable
      style={styles.row}
      onPress={() => toggleTask(task.id)}
      hitSlop={4}
    >
      <View style={[styles.check, task.done && styles.checkDone]}>
        {task.done ? (
          <Ionicons name="checkmark" size={16} color={colors.white} />
        ) : null}
      </View>

      <View style={styles.body}>
        <Text
          variant="subtitle"
          style={task.done ? styles.doneText : undefined}
          numberOfLines={2}
        >
          {task.title}
        </Text>
        <Text variant="label">{whoName}</Text>
      </View>

      <Avatar name={whoName} size={32} variant={task.who} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.sm,
  },
  check: {
    width: 24,
    height: 24,
    borderRadius: radius.sm,
    borderWidth: 2,
    borderColor: colors.borderStrong,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkDone: { backgroundColor: colors.primary, borderColor: colors.primary },
  body: { flex: 1, gap: 2 },
  doneText: {
    textDecorationLine: 'line-through',
    color: colors.inkMuted,
  },
});
