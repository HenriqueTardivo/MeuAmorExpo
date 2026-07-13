import { ReactNode } from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { Edge, SafeAreaView } from 'react-native-safe-area-context';

import { colors, spacing } from '@/theme';

type Props = {
  children: ReactNode;
  style?: ViewStyle;
  /** Padding horizontal padrão nas laterais. */
  padded?: boolean;
  edges?: Edge[];
};

/** Contêiner base de tela com fundo do tema e safe area. */
export function Screen({
  children,
  style,
  padded = true,
  edges = ['top', 'left', 'right'],
}: Props) {
  return (
    <SafeAreaView style={styles.safe} edges={edges}>
      <View style={[styles.content, padded && styles.padded, style]}>
        {children}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { flex: 1 },
  padded: { paddingHorizontal: spacing.xl },
});
