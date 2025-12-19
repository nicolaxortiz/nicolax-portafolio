import React from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import PsychologyIcon from "@mui/icons-material/Psychology";
import Typography from "@mui/material/Typography";
import { Button, Grid } from "@mui/material";
import {
  SiReact,
  SiNodedotjs,
  SiMongodb,
  SiPostgresql,
  SiExpress,
  SiMui,
  SiGithub,
  SiVsco,
  SiPostman,
} from "react-icons/si";
import { TbBrandTypescript } from "react-icons/tb";
import { VscVscode } from "react-icons/vsc";
import Paper from "@mui/material/Paper";
import ToolCard from "./ToolCard";

export default function Skills() {
  return (
    <Box
      id="habilidades"
      sx={{
        paddingTop: 10,
        display: "flex",
        flexDirection: "column",
        width: "80%",
        marginX: "auto",
        marginBottom: 10,
      }}
    >
      <Stack
        direction="row"
        spacing={2}
        sx={{ alignItems: "center", mb: 4, marginX: "auto" }}
      >
        <Typography variant="h3" color="primary" fontWeight={600}>
          Habilidades
        </Typography>
      </Stack>

      <Stack spacing={1} sx={{ mb: 4 }}>
        <Typography variant="h5" color="primary" fontWeight={600}>
          Stacks
        </Typography>

        <Grid container spacing={2}>
          <ToolCard
            title="JavaScript"
            icon={SiNodedotjs}
            description="Desarrollo Web"
          />

          <ToolCard
            title="TypeScript"
            icon={TbBrandTypescript}
            description="Desarrollo Nativo"
          />

          <ToolCard
            title="PostgreSQL"
            icon={SiPostgresql}
            description="Base de Datos Relacional"
          />

          <ToolCard
            title="MongoDB"
            icon={SiMongodb}
            description="Base de Datos NoSQL"
          />
        </Grid>
      </Stack>

      <Stack spacing={1} sx={{ mb: 4 }}>
        <Typography variant="h5" color="primary" fontWeight={600}>
          Frameworks
        </Typography>

        <Grid container spacing={2}>
          <ToolCard
            title="React"
            icon={SiReact}
            description="Desarrollo Frontend"
          />

          <ToolCard
            title="Express"
            icon={SiExpress}
            description="Desarrollo Backend"
          />

          <ToolCard title="MUI" icon={SiMui} description="Componentes UI" />
        </Grid>
      </Stack>

      <Stack spacing={1} sx={{ mb: 4 }}>
        <Typography variant="h5" color="primary" fontWeight={600}>
          Herramientas
        </Typography>

        <Grid container spacing={2}>
          <ToolCard
            title="Github"
            icon={SiGithub}
            description="Control de Versiones"
          />

          <ToolCard
            title="Visual Studio Code"
            icon={VscVscode}
            description="Editor de Código"
          />

          <ToolCard
            title="Postman"
            icon={SiPostman}
            description="API Testing"
          />
        </Grid>
      </Stack>
    </Box>
  );
}
