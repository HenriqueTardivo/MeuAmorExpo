import { useMemo, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';

import { AddItemSheet, type AddKind } from '@/components/add-item-sheet';
import { DateRow } from '@/components/date-row';
import { Card, Fab, Screen, Text } from '@/components/ui';
import { daysUntil } from '@/lib/countdown';
import { useAppStore } from '@/store/useAppStore';
import { spacing } from '@/theme';

export default function DatesScreen() {
  const dates = useAppStore((s) => s.dates);
  const [sheet, setSheet] = useState<AddKind>(null);

  const sorted = useMemo(
    () =>
      [...dates].sort(
        (a, b) => daysUntil(new Date(a.date)) - daysUntil(new Date(b.date)),
      ),
    [dates],
  );

  return (
    <Screen padded={false}>
      <View style={styles.header}>
        <Text variant="title">Datas importantes</Text>
      </View>

      <FlatList
        data={sorted}
        keyExtractor={(d) => d.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <Card>
            <Text variant="muted">Nenhuma data cadastrada ainda.</Text>
          </Card>
        }
        renderItem={({ item }) => (
          <Card>
            <DateRow item={item} />
          </Card>
        )}
      />

      <Fab onPress={() => setSheet('date')} />
      <AddItemSheet kind={sheet} onClose={() => setSheet(null)} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { paddingHorizontal: spacing.xl, paddingTop: spacing.lg },
  list: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
    paddingBottom: 100,
    gap: spacing.md,
  },
});
