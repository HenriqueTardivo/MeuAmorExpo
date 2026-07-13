import { ReactNode } from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import {
  Edge,
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

import { colors, spacing } from '@/theme';

type Props = {
  children: ReactNode;
  /** Estilo do container de conteúdo (ex.: justifyContent, gap). */
  contentStyle?: ViewStyle;
  /** Elementos posicionados de forma fixa sobre a tela (ex.: botão voltar). */
  floating?: ReactNode;
  /** Espaço extra entre o campo focado e o topo do teclado (px). */
  bottomOffset?: number;
  edges?: Edge[];
};

/**
 * Tela com teclado tratado para telas com inputs:
 * - Ao focar um input, a página rola automaticamente para deixá-lo (e o botão
 *   logo abaixo) visível acima do teclado — em iOS e Android.
 * - Tocar fora dos campos fecha o teclado (keyboardShouldPersistTaps="handled").
 *
 * Requer o <KeyboardProvider> no layout raiz (app/_layout.tsx).
 */
export function KeyboardAwareScreen({
  children,
  contentStyle,
  floating,
  bottomOffset = 80,
  edges = ['top', 'left', 'right'],
}: Props) {
  const insets = useSafeAreaInsets();
  return (
    <SafeAreaView style={styles.safe} edges={edges}>
      <KeyboardAwareScrollView
        style={styles.flex}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        bottomOffset={bottomOffset}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.inner, contentStyle]}>{children}</View>
      </KeyboardAwareScrollView>
      {/* Elementos fixos (ex.: botão voltar) sobre o conteúdo rolável.
          Compensa o inset do topo, já que absolutos ignoram o padding do safe area. */}
      {floating ? (
        <View
          pointerEvents="box-none"
          style={[styles.floating, { top: insets.top }]}
        >
          {floating}
        </View>
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  flex: { flex: 1 },
  content: {
    flexGrow: 1,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
  },
  inner: { flex: 1 },
  floating: { position: 'absolute', left: 0, right: 0 },
});
