import { createTheme } from "@mui/material/styles";

export const getTheme = (darkMode) =>
  createTheme({
    palette: {
      mode: darkMode ? "dark" : "light",
      primary: { main: darkMode ? "#ffffffff" : "#121212" },
      secondary: { main: darkMode ? "#f1f1f1ff" : "#3a3a3aff" },

      blue: {
        main: "#0C8599",
        light: "#209eb4ff",
        dark: "#05768aff",
        contrastText: "#ffffffff",
      },
      green: { main: "rgb(9 146 104 / 1)", contrastText: "#ffffffff" },
      imgBg: { main: darkMode ? "#ffffff" : "rgba(189, 189, 189, 1)" },
      background: {
        default: darkMode ? "#121212" : "#f0f0f0",
        paper: darkMode ? "#121212" : "#f0f0f0",
      },
    },
    typography: {
      fontFamily: '"Red Hat Text", "Roboto", "Helvetica", "Arial", sans-serif',
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: "none",
            fontWeight: 600,
            borderRadius: 20,
          },
        },
      },
    },
  });
