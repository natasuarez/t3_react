import { createTheme } from '@mui/material/styles'

const taskflowTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#0D9488', // Teal esmeralda vibrante
      light: '#2DD4BF',
      dark: '#0F766E',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#EA580C', // Coral / naranja cálido para acciones y alertas
      light: '#FB923C',
      dark: '#C2410C',
      contrastText: '#FFFFFF',
    },
    background: {
      default: '#F4F7FB', // Fondo claro limpio, sin negro
      paper: '#FFFFFF',
    },
    text: {
      primary: '#0F172A',
      secondary: '#475569',
    },
  },
  shape: {
    borderRadius: 14,
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h4: { fontWeight: 700, letterSpacing: '-0.02em' },
    h6: { fontWeight: 600 },
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          border: '1px solid #E2E8F0',
          boxShadow: '0 6px 24px rgba(15, 23, 42, 0.05)',
          transition: 'transform 0.2s ease, box-shadow 0.2s ease',
          '&:hover': {
            boxShadow: '0 12px 30px rgba(13, 148, 136, 0.10)',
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
        },
      },
    },
  },
})

export default taskflowTheme