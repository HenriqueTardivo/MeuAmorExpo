import { StyleSheet, View } from 'react-native';

import { colors, fonts } from '@/theme';
import { Text } from './text';

type Props = {
  /** Nome ou label; usa a primeira letra. */
  name: string;
  size?: number;
  /** Cor de fundo; padrão usa o acento primário. */
  variant?: 'you' | 'partner';
};

export function Avatar({ name, size = 36, variant = 'you' }: Props) {
  const initial = name.trim().charAt(0).toUpperCase() || '?';
  const bg = variant === 'you' ? colors.primary : colors.primaryDark;
  return (
    <View
      style={[
        styles.base,
        { width: size, height: size, borderRadius: size / 2, backgroundColor: bg },
      ]}
    >
      <Text style={[styles.initial, { fontSize: size * 0.42 }]}>{initial}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  base: { alignItems: 'center', justifyContent: 'center' },
  initial: { color: colors.white, fontFamily: fonts.bodySemiBold },
});
