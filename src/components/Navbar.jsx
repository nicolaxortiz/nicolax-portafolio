import React, { useState, useEffect } from "react";
import { AppBar, Toolbar, Button, IconButton, Stack } from "@mui/material";
import { Brightness4, Brightness7 } from "@mui/icons-material";

export default function Navbar({ toggleDarkMode, darkMode }) {
  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        backgroundColor: "transparent",
        backdropFilter: "none",
        transition: "all 0.3s",
      }}
    >
      <Toolbar sx={{ justifyContent: "center" }}>
        <Stack
          direction="row"
          spacing={{ xs: 1, md: 4 }}
          sx={{
            width: { xs: "100%", md: "auto" },
            display: { xs: "flex", md: "flex" },
            backgroundColor: "rgba(255, 255, 255, 0.15)",
            backdropFilter: "blur(10px)",
            borderRadius: "20px",
            px: { xs: "0px", md: "20px" },
          }}
        >
          <Button color="primary" href="#contacto">
            Contacto
          </Button>
          <Button color="primary" href="#educacion">
            Educación
          </Button>
          <Button color="primary" href="#habilidades">
            Habilidades
          </Button>
          <Button color="primary" href="#proyectos">
            Proyectos
          </Button>

          <IconButton color="primary" onClick={toggleDarkMode}>
            {darkMode ? <Brightness7 /> : <Brightness4 />}
          </IconButton>
        </Stack>
      </Toolbar>
    </AppBar>
  );
}
