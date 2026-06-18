/**
 * THE YOT — "Stone & Silk" design system.
 * A warm, editorial luxury palette: stone paper, charcoal ink, sage + clay accents.
 */

export const colors = {
  // Surfaces
  canvas: '#EFE8DA',
  canvasAlt: '#E7DECB',
  surface: '#F7F2E7',
  surfaceRaised: '#FBF7EE',

  // Ink / text
  ink: '#211E18',
  inkSoft: '#3C362D',
  stone: '#6B6357',
  stoneLight: '#978D7C',

  // Lines
  line: '#D9D0BE',
  lineSoft: '#E4DCCC',

  // Accents
  sage: '#6E7355',
  sageDark: '#565B40',
  clay: '#9C3B2C',
  claySoft: '#B9554420',
  gold: '#A98B5D',

  // Dark sections
  dark: '#19170F',
  darkAlt: '#23201A',
  onDark: '#EFE8D8',
  onDarkSoft: '#A89E89',

  // Status
  success: '#5E6B45',
  danger: '#9C3B2C',
  warn: '#B07A2E',

  white: '#FFFFFF',
} as const;

export const font = {
  display: 'PlayfairDisplay_600SemiBold',
  displayBold: 'PlayfairDisplay_700Bold',
  displayMed: 'PlayfairDisplay_500Medium',
  serif: 'CormorantGaramond_500Medium',
  serifReg: 'CormorantGaramond_400Regular',
  serifSemi: 'CormorantGaramond_600SemiBold',
  sans: 'Inter_400Regular',
  sansMed: 'Inter_500Medium',
  sansSemi: 'Inter_600SemiBold',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 48,
} as const;

export const radius = {
  sm: 6,
  md: 10,
  lg: 16,
  xl: 22,
  pill: 999,
} as const;

/** Shared letter-spacing for the small uppercase "kicker" labels. */
export const tracking = {
  label: 2.5,
  tight: 1.2,
} as const;
