import { createTheme } from "@mui/material/styles";
import { PaletteColorOptions } from "@mui/material";

declare module "@mui/material/styles" {
  interface Palette {
    accent: Palette['primary'];
    neutral: Palette['primary'];
  }
  interface PaletteOptions {
    accent?: PaletteColorOptions;
    neutral?: PaletteColorOptions;
  }
}

const theme = createTheme({
  palette: {
    primary: {
      main: '#1C2C4C',           // Deep Navy
      contrastText: '#F4F1EA',   // Soft Ivory
    },
    secondary: {
      main: '#3E5C76',           // Slate Blue
      contrastText: '#F4F1EA',
    },
    accent: {
      main: '#D9CBB3',           // Warm Beige
      contrastText: '#1C2C4C',
      light: '#E8DDC9',          // Optional hover shade
    },
    neutral: {
      main: '#F4F1EA',
      contrastText: '#1C2C4C',
    },
    error: {
      main: '#B00020',
    },
  },
  typography: {
    fontFamily: 'Roboto, sans-serif',
  },
  components: {
    MuiButton: { styleOverrides: { root: { textTransform: "none" } } },
    MuiChip: { styleOverrides: { root: { fontWeight: "bold" } } },
    MuiCssBaseline: {
      styleOverrides: {
        body:{
          backgroundColor: '#F4F1EA',
          color: '#1C2C4C',
        },
      },
    },
  },
});

export default theme;