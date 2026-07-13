import { useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';

import { AddItemSheet, type AddKind } from '@/components/add-item-sheet';
import { TaskRow } from '@/components/task-row';
import { Card, Fab, Screen, Segmented, Text } from '@/components/ui';
import { useAppStore } from '@/store/useAppStore';
import { spacing } from '@/theme';

type Filter = 'all' | 'you' | 'partner';

export default function TasksScreen() {
  const tasks = useAppStore((s) => s.tasks);
  const [filter, setFilter] = useState<Filter>('all');
  const [sheet, setSheet] = useState<AddKind>(null);

  const filtered =
    filter === 'all' ? tasks : tasks.filter((t) => t.who === filter);

  return (
    <Screen padded={false}>
      <View style={styles.header}>
        <Text variant="title">Tarefas</Text>
        <Segmented<Filter>
          options={[
            { value: 'all', label: 'Todas' },
            { value: 'you', label: 'Minhas' },
            { value: 'partner', label: 'Parceiro(a)' },
          ]}
          value={filter}
          onChange={setFilter}
        />
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(t) => t.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <Card>
            <Text variant="muted">Nenhuma tarefa aqui ainda.</Text>
          </Card>
        }
        renderItem={({ item }) => (
          <Card>
            <TaskRow task={item} />
          </Card>
        )}
      />

      <Fab onPress={() => setSheet('task')} />
      <AddItemSheet kind={sheet} onClose={() => setSheet(null)} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
    gap: spacing.lg,
  },
  list: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
    paddingBottom: 100,
    gap: spacing.md,
  },
});
