import { DefaultTheme, DarkTheme } from '@react-navigation/native';
import { lightTheme } from './light';
import { darkTheme } from './dark';

export const navigationLightTheme = { ...DefaultTheme, colors: { ...DefaultTheme.colors, primary: lightTheme.colors.primary, background: lightTheme.colors.background, card: lightTheme.colors.card, text: lightTheme.colors.text, } };

export const navigationDarkTheme = { ...DarkTheme, colors: { ...DarkTheme.colors, primary: darkTheme.colors.primary, background: darkTheme.colors.background, card: darkTheme.colors.card, text: darkTheme.colors.text, } };
