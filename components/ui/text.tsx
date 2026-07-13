import { Text as RNText, StyleSheet, TextProps } from 'react-native';

import { colors, fonts } from '@/theme';

type Variant = 'title' | 'heading' | 'subtitle' | 'body' | 'label' | 'muted';

type Props = TextProps & {
  variant?: Variant;
  color?: string;
};

/** Texto tipografado com as fontes do tema (Poppins/Inter). */
export function Text({ variant = 'body', color, style, ...rest }: Props) {
  return (
    <RNText
      style={[styles[variant], color ? { color } : null, style]}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  title: { fontFamily: fonts.headingBold, fontSize: 28, color: colors.ink },
  heading: { fontFamily: fonts.heading, fontSize: 20, color: colors.ink },
  subtitle: { fontFamily: fonts.bodySemiBold, fontSize: 16, color: colors.ink },
  body: { fontFamily: fonts.body, fontSize: 15, color: colors.ink },
  label: { fontFamily: fonts.bodyMedium, fontSize: 13, color: colors.inkMuted },
  muted: { fontFamily: fonts.body, fontSize: 14, color: colors.inkMuted },
});
