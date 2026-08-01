import { colors } from './colors';
import { typography } from './typography';
import { spacing } from './spacing';
import { radius } from './radius';
import { shadows } from './shadows';

export const lightTheme = {
  colors: {
    ...colors,
    background: '#FFFFFF',
    text: '#000000',
    card: '#F2F2F7',
  },
  typography,
  spacing,
  radius,
  shadows,
};
