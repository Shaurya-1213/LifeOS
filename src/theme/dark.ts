import { colors } from './colors';
import { typography } from './typography';
import { spacing } from './spacing';
import { radius } from './radius';
import { shadows } from './shadows';

export const darkTheme = {
  colors: {
    ...colors,
    background: '#000000',
    text: '#FFFFFF',
    card: '#1C1C1E',
  },
  typography,
  spacing,
  radius,
  shadows,
};