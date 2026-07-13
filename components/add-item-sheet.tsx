import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button, Input, Segmented, Sheet } from '@/components/ui';
import { useAppStore, type Who } from '@/store/useAppStore';
import { spacing } from '@/theme';

export type AddKind = 'task' | 'date' | null;

type Props = {
  kind: AddKind;
  onClose: () => void;
};

/** Bottom sheet reutilizável para adicionar Tarefa ou Data. */
export function AddItemSheet({ kind, onClose }: Props) {
  const addTask = useAppStore((s) => s.addTask);
  const addDate = useAppStore((s) => s.addDate);

  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [who, setWho] = useState<Who>('you');

  // Limpa o formulário sempre que o sheet abre.
  useEffect(() => {
    if (kind) {
      setTitle('');
      setDate('');
      setWho('you');
    }
  }, [kind]);

  const isTask = kind === 'task';

  const save = () => {
    const trimmed = title.trim();
    if (!trimmed) {
      onClose();
      return;
    }
    if (isTask) addTask(trimmed, who);
    else addDate(trimmed, date || new Date().toISOString().slice(0, 10));
    onClose();
  };

  return (
    <Sheet
      visible={kind !== null}
      onClose={onClose}
      title={isTask ? 'Nova tarefa' : 'Nova data'}
    >
      <Input
        label="Título"
        placeholder={isTask ? 'O que precisa ser feito?' : 'Qual é a ocasião?'}
        value={title}
        onChangeText={setTitle}
        autoFocus
      />

      {isTask ? (
        <View style={styles.field}>
          <Segmented<Who>
            options={[
              { value: 'you', label: 'Você' },
              { value: 'partner', label: 'Parceiro(a)' },
            ]}
            value={who}
            onChange={setWho}
          />
        </View>
      ) : (
        <Input
          label="Data (AAAA-MM-DD)"
          placeholder="2026-12-20"
          value={date}
          onChangeText={setDate}
        />
      )}

      <Button label="Salvar" onPress={save} />
    </Sheet>
  );
}

const styles = StyleSheet.create({
  field: { gap: spacing.xs },
});
