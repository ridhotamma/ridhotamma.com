import { createTheme } from '@mui/material/styles';
import { colors, fonts, fontWeights } from '~/theme/tokens';

const focusRing = {
  outline: '3px solid var(--color-focus)',
  outlineOffset: '3px',
};

export const muiTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: colors.primary,
      dark: colors.primaryHover,
      light: colors.primaryHover,
      contrastText: colors.onPrimary,
    },
    secondary: {
      main: colors.surfaceSoft,
      dark: colors.surfaceSoftStrong,
      light: colors.surfaceSoft,
      contrastText: colors.primary,
    },
    error: {
      main: colors.accentMagenta,
      dark: colors.accentMagenta,
      light: colors.accentMagenta,
      contrastText: colors.onPrimary,
    },
    background: {
      default: colors.canvas,
      paper: colors.canvas,
    },
    text: {
      primary: colors.primary,
      secondary: colors.muted,
      disabled: colors.muted,
    },
    divider: colors.hairline,
    action: {
      hover: colors.surfaceSoft,
      selected: colors.surfaceSoftStrong,
      focus: colors.primary,
      disabled: colors.muted,
      disabledBackground: colors.surfaceSoft,
    },
  },
  shape: {
    borderRadius: 12,
  },
  typography: {
    fontFamily: fonts.sans,
    fontWeightLight: fontWeights.regular,
    fontWeightRegular: fontWeights.regular,
    fontWeightMedium: fontWeights.medium,
    fontWeightBold: fontWeights.bold,
    button: {
      fontFamily: fonts.sans,
      fontSize: 'var(--text-base)',
      fontWeight: fontWeights.medium,
      lineHeight: 1.4,
      letterSpacing: 0,
      textTransform: 'none',
    },
  },
  components: {
    MuiPaper: {
      defaultProps: {
        elevation: 0,
      },
      styleOverrides: {
        root: {
          boxShadow: 'none',
          backgroundImage: 'none',
        },
      },
    },
    MuiButtonBase: {
      styleOverrides: {
        root: {
          '&:focus-visible': focusRing,
        },
      },
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true,
        disableRipple: true,
      },
      styleOverrides: {
        root: {
          minHeight: 48,
          padding: '0 var(--space-lg)',
          borderRadius: 'var(--radius-pill)',
          border: 0,
          boxShadow: 'none',
          fontFamily: fonts.sans,
          fontSize: 'var(--text-base)',
          fontWeight: fontWeights.medium,
          lineHeight: 1.4,
          letterSpacing: 0,
          textTransform: 'none',
          whiteSpace: 'nowrap',
          transition:
            'background-color var(--dur-short) var(--ease-out), color var(--dur-short) var(--ease-out)',
          '&:focus-visible': focusRing,
          '&.Mui-disabled': {
            opacity: 0.55,
            cursor: 'not-allowed',
          },
          '&:active': {
            backgroundColor: 'var(--color-primary)',
          },
          '@media (prefers-reduced-motion: reduce)': {
            transition: 'none',
          },
        },
        contained: {
          backgroundColor: 'var(--variant-containedBg)',
          color: 'var(--variant-containedColor)',
          boxShadow: 'none',
          '&:hover': {
            boxShadow: 'none',
          },
        },
        outlined: {
          border: '1px solid var(--color-ink)',
          backgroundColor: 'transparent',
          color: 'var(--color-ink)',
          '&:hover': {
            borderColor: 'var(--color-ink)',
            backgroundColor: 'var(--color-surface-soft)',
          },
          '&:active': {
            backgroundColor: 'var(--color-surface-soft-strong)',
          },
        },
        text: {
          backgroundColor: 'transparent',
        },
      },
    },
    MuiIconButton: {
      defaultProps: {
        disableRipple: true,
      },
      styleOverrides: {
        root: {
          '&:focus-visible': focusRing,
          '&.Mui-disabled': {
            opacity: 0.55,
            cursor: 'not-allowed',
          },
          '@media (prefers-reduced-motion: reduce)': {
            transition: 'none',
          },
        },
      },
    },
    MuiToggleButtonGroup: {
      styleOverrides: {
        root: {
          display: 'flex',
          flexWrap: 'wrap',
          gap: 'var(--space-xs)',
          border: 0,
        },
        grouped: {
          margin: 0,
          borderRadius: 'var(--radius-pill)',
          '&:not(:first-of-type)': {
            marginLeft: 0,
            borderLeft: '1px solid var(--color-muted)',
          },
        },
      },
    },
    MuiToggleButton: {
      defaultProps: {
        disableRipple: true,
      },
      styleOverrides: {
        root: {
          minHeight: 48,
          padding: 'var(--space-xs) var(--space-md)',
          border: '1px solid var(--color-muted)',
          borderRadius: 'var(--radius-pill)',
          backgroundColor: 'var(--color-canvas)',
          color: 'var(--color-ink)',
          fontFamily: fonts.sans,
          fontSize: 'var(--text-sm)',
          fontWeight: fontWeights.medium,
          lineHeight: 1.4,
          letterSpacing: 0,
          textAlign: 'center',
          textTransform: 'none',
          whiteSpace: 'normal',
          transition:
            'background-color var(--dur-short) var(--ease-out), color var(--dur-short) var(--ease-out), border-color var(--dur-short) var(--ease-out)',
          '&:hover': {
            backgroundColor: 'var(--color-surface-soft)',
            borderColor: 'var(--color-muted)',
          },
          '&:focus-visible': focusRing,
          '&.Mui-selected': {
            backgroundColor: 'var(--color-primary)',
            borderColor: 'var(--color-primary)',
            color: 'var(--color-on-primary)',
            '&:hover': {
              backgroundColor: 'var(--color-primary-hover)',
              borderColor: 'var(--color-primary-hover)',
            },
          },
          '&.Mui-selected.Mui-focusVisible': focusRing,
          '&.Mui-disabled': {
            opacity: 0.55,
            cursor: 'not-allowed',
          },
          '@media (prefers-reduced-motion: reduce)': {
            transition: 'none',
          },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          padding: 0,
          borderRadius: 'var(--radius-md)',
          backgroundColor: 'transparent',
          fontFamily: fonts.sans,
          fontSize: 'var(--text-base)',
          fontWeight: fontWeights.regular,
          letterSpacing: 0,
          color: 'var(--color-ink)',
          '& .MuiOutlinedInput-notchedOutline': {
            border: 0,
          },
          '&.Mui-focused .MuiOutlinedInput-input': {
            outline: '2px solid var(--color-focus)',
            outlineOffset: '-2px',
          },
          '&.Mui-error .MuiOutlinedInput-input': {
            borderColor: 'var(--color-error)',
          },
          '&.Mui-focused.Mui-error .MuiOutlinedInput-input': {
            outlineColor: 'var(--color-error)',
          },
          '&.Mui-disabled': {
            opacity: 0.55,
            cursor: 'not-allowed',
          },
          '&.Mui-disabled .MuiOutlinedInput-input': {
            backgroundColor: 'var(--color-surface-soft)',
            cursor: 'not-allowed',
          },
          '& input::placeholder, & textarea::placeholder': {
            color: 'var(--color-muted)',
            opacity: 1,
          },
        },
        input: {
          boxSizing: 'border-box',
          width: '100%',
          minHeight: 48,
          padding: 'var(--space-sm) var(--space-md)',
          border: '1px solid var(--color-muted)',
          borderRadius: 'var(--radius-md)',
          backgroundColor: 'var(--color-canvas)',
          color: 'var(--color-ink)',
          fontFamily: fonts.sans,
          fontSize: 'var(--text-base)',
          lineHeight: 1.5,
          transition: 'border-color var(--dur-short) var(--ease-out)',
          '&:hover': {
            borderColor: 'var(--color-ink)',
          },
          '&.MuiInputBase-inputMultiline': {
            padding: 'var(--space-sm) var(--space-md)',
          },
          '@media (prefers-reduced-motion: reduce)': {
            transition: 'none',
          },
        },
      },
    },
    MuiFormHelperText: {
      styleOverrides: {
        root: {
          marginLeft: 0,
          marginRight: 0,
          marginTop: 'var(--space-xxs)',
          fontFamily: fonts.sans,
          fontSize: 'var(--text-sm)',
          fontWeight: fontWeights.regular,
          color: 'var(--color-muted)',
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: 'var(--color-canvas)',
          color: 'var(--color-ink)',
          boxShadow: 'none',
        },
      },
    },
    MuiSnackbarContent: {
      styleOverrides: {
        root: {
          minWidth: 'auto',
          padding: 'var(--space-sm) var(--space-lg)',
          borderRadius: 'var(--radius-pill)',
          backgroundColor: 'var(--color-primary)',
          color: 'var(--color-on-primary)',
          fontFamily: fonts.sans,
          fontSize: 'var(--text-sm)',
          fontWeight: fontWeights.regular,
          boxShadow: 'none',
        },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          padding: 'var(--space-xxs) var(--space-xs)',
          borderRadius: 'var(--radius-sm)',
          backgroundColor: 'var(--color-primary)',
          color: 'var(--color-on-primary)',
          fontFamily: fonts.sans,
          fontSize: 'var(--text-xs)',
          fontWeight: fontWeights.regular,
          boxShadow: 'none',
        },
        arrow: {
          color: 'var(--color-primary)',
        },
      },
    },
  },
});

export type AppTheme = typeof muiTheme;
