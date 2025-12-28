import { createTheme, alpha } from '@mui/material/styles';

type PaletteMode = 'light' | 'dark';

// Accent colors for bold & colorful look
export const accentColors = {
  cyan: '#06B6D4',
  violet: '#8B5CF6',
  rose: '#F43F5E',
  amber: '#F59E0B',
  emerald: '#10B981',
  indigo: '#6366F1',
};

// Gradient presets for card borders
export const gradients = {
  primary: 'linear-gradient(90deg, #6366F1, #EC4899)',
  ocean: 'linear-gradient(90deg, #06B6D4, #8B5CF6)',
  forest: 'linear-gradient(90deg, #10B981, #3B82F6)',
  sunset: 'linear-gradient(90deg, #F59E0B, #EF4444)',
  cosmic: 'linear-gradient(135deg, #6366F1 0%, #EC4899 50%, #F59E0B 100%)',
};

// Card gradient array for rotating colors
export const cardGradients = [
  gradients.primary,
  gradients.ocean,
  gradients.forest,
  gradients.sunset,
];

// Light mode colors
export const lightColors = {
  primary: {
    main: '#6366F1',
    light: '#818CF8',
    dark: '#4F46E5',
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  },
  secondary: {
    main: '#EC4899',
    light: '#F472B6',
    dark: '#DB2777',
  },
  success: {
    main: '#10B981',
    light: '#34D399',
    dark: '#059669',
    bg: '#ECFDF5',
  },
  error: {
    main: '#EF4444',
    light: '#F87171',
    dark: '#DC2626',
    bg: '#FEF2F2',
  },
  warning: {
    main: '#F59E0B',
    light: '#FBBF24',
    dark: '#D97706',
    bg: '#FFFBEB',
  },
  grey: {
    50: '#F9FAFB',
    100: '#F3F4F6',
    200: '#E5E7EB',
    300: '#D1D5DB',
    400: '#9CA3AF',
    500: '#6B7280',
    600: '#4B5563',
    700: '#374151',
    800: '#1F2937',
    900: '#111827',
  },
  background: {
    default: '#F8FAFC',
    paper: '#FFFFFF',
  },
  text: {
    primary: '#111827',
    secondary: '#4B5563',
  },
};

// Dark mode colors
export const darkColors = {
  primary: {
    main: '#818CF8',
    light: '#A5B4FC',
    dark: '#6366F1',
    gradient: 'linear-gradient(135deg, #818CF8 0%, #A78BFA 100%)',
  },
  secondary: {
    main: '#F472B6',
    light: '#F9A8D4',
    dark: '#EC4899',
  },
  success: {
    main: '#34D399',
    light: '#6EE7B7',
    dark: '#10B981',
    bg: '#064E3B',
  },
  error: {
    main: '#F87171',
    light: '#FCA5A5',
    dark: '#EF4444',
    bg: '#7F1D1D',
  },
  warning: {
    main: '#FBBF24',
    light: '#FCD34D',
    dark: '#F59E0B',
    bg: '#78350F',
  },
  grey: {
    50: '#1F2937',
    100: '#374151',
    200: '#4B5563',
    300: '#6B7280',
    400: '#9CA3AF',
    500: '#D1D5DB',
    600: '#E5E7EB',
    700: '#F3F4F6',
    800: '#F9FAFB',
    900: '#FFFFFF',
  },
  background: {
    default: '#0F172A',
    paper: '#1E293B',
  },
  text: {
    primary: '#F1F5F9',
    secondary: '#94A3B8',
  },
};

// Light mode shadows
export const lightShadows = {
  card: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.06)',
  cardHover: '0 20px 40px rgba(0,0,0,0.12), 0 8px 16px rgba(0,0,0,0.08)',
  elevated: '0 25px 50px -12px rgba(0,0,0,0.25)',
  button: '0 4px 14px rgba(99, 102, 241, 0.4)',
};

// Dark mode shadows
export const darkShadows = {
  card: '0 1px 3px rgba(0,0,0,0.3), 0 1px 2px rgba(0,0,0,0.24)',
  cardHover: '0 20px 40px rgba(0,0,0,0.4), 0 8px 16px rgba(0,0,0,0.3)',
  elevated: '0 25px 50px -12px rgba(0,0,0,0.5)',
  button: '0 4px 14px rgba(129, 140, 248, 0.5)',
};

// Chip colors for colorful requirement tags
export const chipColors = [
  { bg: (mode: PaletteMode) => alpha(mode === 'light' ? lightColors.primary.main : darkColors.primary.main, 0.12), text: (mode: PaletteMode) => mode === 'light' ? lightColors.primary.dark : darkColors.primary.light },
  { bg: (mode: PaletteMode) => alpha(mode === 'light' ? lightColors.secondary.main : darkColors.secondary.main, 0.12), text: (mode: PaletteMode) => mode === 'light' ? lightColors.secondary.dark : darkColors.secondary.light },
  { bg: (_mode: PaletteMode) => alpha(accentColors.cyan, 0.12), text: (_mode: PaletteMode) => '#0891B2' },
  { bg: (_mode: PaletteMode) => alpha(accentColors.violet, 0.12), text: (mode: PaletteMode) => mode === 'light' ? '#7C3AED' : '#A78BFA' },
];

// Get theme-aware colors
export function getColors(mode: PaletteMode) {
  return mode === 'light' ? lightColors : darkColors;
}

// Get theme-aware shadows
export function getShadows(mode: PaletteMode) {
  return mode === 'light' ? lightShadows : darkShadows;
}

// Create theme based on mode
export function getTheme(mode: PaletteMode) {
  const colors = getColors(mode);
  const shadows = getShadows(mode);

  return createTheme({
    palette: {
      mode,
      primary: colors.primary,
      secondary: colors.secondary,
      success: colors.success,
      error: colors.error,
      warning: colors.warning,
      grey: colors.grey,
      background: colors.background,
      text: colors.text,
    },
    typography: {
      fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
      h1: {
        fontWeight: 800,
        letterSpacing: '-0.02em',
      },
      h2: {
        fontWeight: 700,
        letterSpacing: '-0.01em',
      },
      h3: {
        fontWeight: 700,
        letterSpacing: '-0.01em',
      },
      h4: {
        fontWeight: 700,
        letterSpacing: '-0.01em',
      },
      h5: {
        fontWeight: 600,
      },
      h6: {
        fontWeight: 600,
      },
      subtitle1: {
        fontWeight: 500,
        color: colors.text.secondary,
      },
      body1: {
        lineHeight: 1.7,
      },
      body2: {
        lineHeight: 1.6,
      },
    },
    shape: {
      borderRadius: 12,
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            scrollBehavior: 'smooth',
            transition: 'background-color 0.3s ease, color 0.3s ease',
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            boxShadow: shadows.card,
            borderRadius: 16,
            border: `1px solid ${alpha(mode === 'light' ? colors.grey[200] : colors.grey[200], 0.8)}`,
            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            backgroundColor: colors.background.paper,
            '&:hover': {
              transform: 'translateY(-8px)',
              boxShadow: shadows.cardHover,
              borderColor: alpha(colors.primary.main, 0.3),
            },
          },
        },
      },
      MuiCardActionArea: {
        styleOverrides: {
          root: {
            '&:hover .MuiCardActionArea-focusHighlight': {
              opacity: 0.03,
            },
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: 'none',
            fontWeight: 600,
            borderRadius: 10,
            padding: '10px 24px',
            transition: 'all 0.2s ease-in-out',
          },
          contained: {
            boxShadow: 'none',
            '&:hover': {
              boxShadow: shadows.button,
              transform: 'translateY(-1px)',
            },
          },
          outlined: {
            borderWidth: 2,
            '&:hover': {
              borderWidth: 2,
              backgroundColor: alpha(colors.primary.main, 0.04),
            },
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            fontWeight: 500,
            borderRadius: 8,
            transition: 'transform 0.2s ease',
            '&:hover': {
              transform: 'scale(1.05)',
            },
          },
          outlined: {
            borderColor: colors.grey[200],
            '&:hover': {
              backgroundColor: colors.grey[50],
            },
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
            backgroundColor: colors.background.paper,
          },
          elevation1: {
            boxShadow: shadows.card,
          },
          elevation2: {
            boxShadow: shadows.cardHover,
          },
        },
      },
      MuiTextField: {
        styleOverrides: {
          root: {
            '& .MuiOutlinedInput-root': {
              borderRadius: 10,
              transition: 'all 0.2s ease-in-out',
              '&:hover': {
                '& .MuiOutlinedInput-notchedOutline': {
                  borderColor: colors.primary.main,
                },
              },
              '&.Mui-focused': {
                '& .MuiOutlinedInput-notchedOutline': {
                  borderWidth: 2,
                },
              },
            },
          },
        },
      },
      MuiAlert: {
        styleOverrides: {
          root: {
            borderRadius: 12,
          },
          standardSuccess: {
            backgroundColor: colors.success.bg,
            color: mode === 'light' ? colors.success.dark : colors.success.light,
          },
          standardError: {
            backgroundColor: colors.error.bg,
            color: mode === 'light' ? colors.error.dark : colors.error.light,
          },
          standardWarning: {
            backgroundColor: colors.warning.bg,
            color: mode === 'light' ? colors.warning.dark : colors.warning.light,
          },
        },
      },
      MuiLinearProgress: {
        styleOverrides: {
          root: {
            borderRadius: 4,
            height: 8,
            backgroundColor: colors.grey[100],
          },
          bar: {
            borderRadius: 4,
          },
        },
      },
      MuiSkeleton: {
        styleOverrides: {
          root: {
            backgroundColor: colors.grey[100],
          },
        },
      },
    },
  });
}

export const theme = getTheme('light');
export const colors = lightColors;
export const shadows = lightShadows;
