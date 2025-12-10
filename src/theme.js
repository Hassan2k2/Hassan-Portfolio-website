import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#0D9488", // teal
    },
    secondary: {
      main: "#F97316", // orange
    },
    background: {
      default: "#020617", // almost black
      paper: "rgba(15,23,42,0.9)", // card backgrounds
    },
    text: {
      primary: "#E5E7EB",
      secondary: "#9CA3AF",
    },
  },
  typography: {
    fontFamily: '"Space Grotesk", system-ui, -apple-system, BlinkMacSystemFont',
    h1: {
      fontWeight: 700,
      letterSpacing: "-0.03em",
    },
    h2: {
      fontWeight: 600,
      letterSpacing: "-0.02em",
    },
    h3: {
      fontWeight: 600,
    },
    body1: {
      fontSize: 16,
    },
  },
  shape: {
    borderRadius: 18,
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          backdropFilter: "blur(18px)",
        },
      },
    },
  },
});

export default theme;
