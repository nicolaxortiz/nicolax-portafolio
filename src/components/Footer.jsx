import React from "react";
import {
  Box,
  Typography,
  IconButton,
  Stack,
  Divider,
  Link,
} from "@mui/material";
import {
  GitHub,
  LinkedIn,
  Instagram,
  Mail,
  Twitter, // o X si prefieres
} from "@mui/icons-material";

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        py: 6,
        mt: 10,
        backgroundColor: "background.paper",
        borderTop: "1px solid",
        borderColor: "divider",
      }}
    >
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={4}
        justifyContent="space-between"
        alignItems="center"
        sx={{ px: 4, maxWidth: "lg", mx: "auto" }}
      >
        <Typography variant="body2" color="text.pimary" align="center">
          © {new Date().getFullYear()} Nicolas Santiago Ortiz Pedraza. Hecho con
          amor y React.
        </Typography>

        <Stack direction="row" spacing={1}>
          <IconButton
            aria-label="GitHub"
            component="a"
            href="https://github.com/nicolaxortiz"
            target="_blank"
            color="inherit"
            sx={{ "&:hover": { color: "primary.main" } }}
          >
            <GitHub />
          </IconButton>

          <IconButton
            aria-label="LinkedIn"
            component="a"
            href="https://linkedin.com/in/nicolaxortiz"
            target="_blank"
            color="inherit"
            sx={{ "&:hover": { color: "primary.main" } }}
          >
            <LinkedIn />
          </IconButton>

          <IconButton
            aria-label="Instagram"
            component="a"
            href="https://instagram.com/nicolaxortiz"
            target="_blank"
            color="inherit"
            sx={{ "&:hover": { color: "primary.main" } }}
          >
            <Instagram />
          </IconButton>

          <IconButton
            aria-label="Twitter / X"
            component="a"
            href="https://twitter.com/nicolaxortiz01"
            target="_blank"
            color="inherit"
            sx={{ "&:hover": { color: "primary.main" } }}
          >
            <Twitter />
          </IconButton>

          <IconButton
            aria-label="Email"
            component="a"
            href="mailto:nicolaxortiz@gmail.com"
            color="inherit"
            sx={{ "&:hover": { color: "primary.main" } }}
          >
            <Mail />
          </IconButton>
        </Stack>
      </Stack>
    </Box>
  );
}
