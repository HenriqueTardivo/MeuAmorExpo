/**
 * Design tokens do app "Meu Amor".
 * Paleta e tipografia extraídas do protótipo (Claude Design).
 */

export const colors = {
  /** Acento primário — coração, botões, destaques */
  primary: '#E0316B',
  /** Rosa escuro — pressed / texto sobre rosa claro */
  primaryDark: '#C41F58',
  /** Rosa claro — chips, badges, realces suaves */
  primarySoft: '#FDEAF0',

  /** Fundo das telas */
  background: '#F4EEF1',
  /** Superfície de cards */
  surface: '#FFFFFF',
  /** Superfície secundária */
  surfaceAlt: '#F1E9EC',

  /** Texto principal */
  ink: '#2B2530',
  /** Texto secundário */
  inkMuted: '#8B8792',
  /** Texto terciário */
  inkSubtle: '#5B5560',

  /** Bordas e divisores */
  border: '#E7E1E4',
  borderStrong: '#C6C0C4',

  white: '#FFFFFF',
  /** Sucesso / concluído */
  success: '#1E7A3D',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  pill: 999,
} as const;

/** Nomes de fontes registrados via @expo-google-fonts */
export const fonts = {
  /** Títulos / headings */
  heading: 'Poppins_600SemiBold',
  headingBold: 'Poppins_700Bold',
  /** Corpo / textos */
  body: 'Inter_400Regular',
  bodyMedium: 'Inter_500Medium',
  bodySemiBold: 'Inter_600SemiBold',
} as const;

export const shadow = {
  card: {
    shadowColor: '#2B2530',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 2,
  },
} as const;

export const theme = { colors, spacing, radius, fonts, shadow } as const;
export type Theme = typeof theme;
