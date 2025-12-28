import { useTheme } from '@mui/material/styles';
import { getColors, getShadows, lightColors, darkColors, lightShadows, darkShadows } from '../theme/theme';

export function useColors() {
  const theme = useTheme();
  return getColors(theme.palette.mode);
}

export function useShadows() {
  const theme = useTheme();
  return getShadows(theme.palette.mode);
}

export function useThemeMode() {
  const theme = useTheme();
  return theme.palette.mode;
}

export { lightColors, darkColors, lightShadows, darkShadows };
