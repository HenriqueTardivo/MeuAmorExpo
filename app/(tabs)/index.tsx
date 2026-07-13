import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { AddItemSheet, type AddKind } from '@/components/add-item-sheet';
import { TaskRow } from '@/components/task-row';
import { Card, Screen, Text } from '@/components/ui';
import { daysLabel, daysUntil, formatDatePtBr } from '@/lib/countdown';
import { useAppStore } from '@/store/useAppStore';
import { colors, radius, spacing } from '@/theme';

export default function HomeScreen() {
  const router = useRouter();
  const userName = useAppStore((s) => s.userName);
  const tasks = useAppStore((s) => s.tasks);
  const dates = useAppStore((s) => s.dates);
  const [sheet, setSheet] = useState<AddKind>(null);

  const nextDate = useMemo(() => {
    return [...dates]
      .map((d) => ({ ...d, days: daysUntil(new Date(d.date)) }))
      .sort((a, b) => a.days - b.days)[0];
  }, [dates]);

  const todayTasks = tasks.filter((t) => !t.done).slice(0, 3);

  return (
    <Screen padded={false}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text variant="muted">Olá, {userName}</Text>
          <Text variant="title">Aqui está o resumo de vocês dois</Text>
        </View>

        {nextDate ? (
          <Card style={styles.nextDate}>
            <Text variant="label" color={colors.white}>
              Próxima data importante
            </Text>
            <Text variant="heading" color={colors.white}>
              {nextDate.title}
            </Text>
            <View style={styles.nextDateFooter}>
              <Ionicons name="calendar-outline" size={16} color={colors.white} />
              <Text variant="body" color={colors.white}>
                {formatDatePtBr(new Date(nextDate.date))} ·{' '}
                {daysLabel(nextDate.days)} restantes
              </Text>
            </View>
          </Card>
        ) : null}

        <View style={styles.quickActions}>
          <Pressable style={styles.quickBtn} onPress={() => setSheet('task')}>
            <Ionicons name="add" size={20} color={colors.primary} />
            <Text variant="subtitle" color={colors.primary}>
              Tarefa
            </Text>
          </Pressable>
          <Pressable style={styles.quickBtn} onPress={() => setSheet('date')}>
            <Ionicons name="add" size={20} color={colors.primary} />
            <Text variant="subtitle" color={colors.primary}>
              Data
            </Text>
          </Pressable>
        </View>

        <View style={styles.sectionHeader}>
          <Text variant="heading">Tarefas de hoje</Text>
          <Pressable onPress={() => router.push('/(tabs)/tasks')}>
            <Text variant="label" color={colors.primary}>
              Ver todas
            </Text>
          </Pressable>
        </View>

        <Card>
          {todayTasks.length === 0 ? (
            <Text variant="muted">Nenhuma tarefa pendente. 🎉</Text>
          ) : (
            todayTasks.map((task, i) => (
              <View key={task.id}>
                {i > 0 ? <View style={styles.divider} /> : null}
                <TaskRow task={task} />
              </View>
            ))
          )}
        </Card>
      </ScrollView>

      <AddItemSheet kind={sheet} onClose={() => setSheet(null)} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xxl,
    gap: spacing.lg,
  },
  header: { gap: spacing.xs },
  nextDate: { backgroundColor: colors.primary, gap: spacing.sm },
  nextDateFooter: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  quickActions: { flexDirection: 'row', gap: spacing.md },
  quickBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    paddingVertical: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  divider: { height: 1, backgroundColor: colors.border, marginVertical: spacing.xs },
});
