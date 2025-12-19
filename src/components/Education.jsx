import Box from "@mui/material/Box";
import Timeline from "@mui/lab/Timeline";
import TimelineItem, { timelineItemClasses } from "@mui/lab/TimelineItem";
import TimelineSeparator from "@mui/lab/TimelineSeparator";
import TimelineConnector from "@mui/lab/TimelineConnector";
import TimelineContent from "@mui/lab/TimelineContent";
import TimelineDot from "@mui/lab/TimelineDot";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import SchoolIcon from "@mui/icons-material/School";
import ComputerIcon from "@mui/icons-material/Computer";
import AutoStoriesIcon from "@mui/icons-material/AutoStories";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import Grid from "@mui/material/Grid";

export default function Education() {
  return (
    <Box
      id="educacion"
      sx={{
        paddingTop: 10,
        display: "flex",
        alignItems: "center",
        flexDirection: "column",
        width: "80%",
        marginX: "auto",
        marginBottom: 10,
      }}
    >
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography variant="h3" color="primary" fontWeight={600}>
          Educación
        </Typography>
      </Stack>

      <Timeline
        sx={{
          [`& .${timelineItemClasses.root}:before`]: {
            flex: 0,
            padding: 0,
          },
        }}
      >
        <TimelineItem>
          <TimelineSeparator>
            <TimelineConnector />
            <TimelineDot color="blue">
              <SchoolIcon />
            </TimelineDot>
            <TimelineConnector />
          </TimelineSeparator>
          <TimelineContent sx={{ py: "12px", px: 2 }}>
            <Grid container spacing={{ md: 4, xs: 2 }}>
              <Grid item size={{ xs: 12, md: 5 }}>
                <Typography variant="h5" fontWeight={600} color="blue">
                  Ingeniería de sistemas
                </Typography>
                <Typography fontWeight={600}>
                  Unidades Tecnológicas de Santander
                </Typography>
                <Typography>2023-2025</Typography>
              </Grid>
              <Grid item size={{ xs: 12, md: 7 }}>
                <Typography>
                  Culminé mis carrera universitaria, fortaleciendo mis
                  conocimientos en diferentes areas, como la gestion de
                  proyectos, arquitecturas de software y frameworks. Ademas,
                  expandí mi stack de tecnologias de desarrollo, implementando
                  nuevas herramientas, buenas practicas y tecnicas de
                  programacion.
                </Typography>
              </Grid>
            </Grid>
          </TimelineContent>
        </TimelineItem>
        <TimelineItem>
          <TimelineSeparator>
            <TimelineConnector />
            <TimelineDot color="blue">
              <ComputerIcon />
            </TimelineDot>
            <TimelineConnector />
          </TimelineSeparator>
          <TimelineContent sx={{ py: "12px", px: 2 }}>
            <Grid container spacing={{ md: 4, xs: 2 }}>
              <Grid item size={{ xs: 12, md: 5 }}>
                <Typography variant="h5" fontWeight={600} color="blue">
                  Cursos
                </Typography>
                <Typography fontWeight={600}>Platzi</Typography>
                <Typography>2022-2023</Typography>
              </Grid>
              <Grid item size={{ xs: 12, md: 7 }}>
                <Typography>
                  Durante este periodo estuve adquiriendo y fortaleciendo mis
                  conocimientos de tecnologias importantes para la planeacion y
                  desarrollo de soluciones organizacionales. Entre estas
                  tecnologias estan: React.JS, React Native, Flutter, MongoDB y
                  Prompt Engineering.
                </Typography>
              </Grid>
            </Grid>
          </TimelineContent>
        </TimelineItem>
        <TimelineItem>
          <TimelineSeparator>
            <TimelineConnector />
            <TimelineDot color="blue">
              <SchoolIcon />
            </TimelineDot>
            <TimelineConnector />
          </TimelineSeparator>
          <TimelineContent sx={{ py: "12px", px: 2 }}>
            <Grid container spacing={{ md: 4, xs: 2 }}>
              <Grid item size={{ xs: 12, md: 5 }}>
                <Typography variant="h5" fontWeight={600} color="blue">
                  Tecnología en desarrollo de sistemas informáticos
                </Typography>
                <Typography fontWeight={600}>
                  Unidades Tecnológicas de Santander
                </Typography>
                <Typography>2020-2023</Typography>
              </Grid>
              <Grid item size={{ xs: 12, md: 7 }}>
                <Typography>
                  Me especialice en el desarrollo de soluciones
                  organizacionales, desarrollando aplicativos de gestion y
                  administracion. Consolidando asi mi stack de tecnologias de
                  desarrollo y a su vez conociendo las nuevas herramientas que
                  surgian y facilitaban mi proceso de desarrollo.
                </Typography>
              </Grid>
            </Grid>
          </TimelineContent>
        </TimelineItem>
        <TimelineItem>
          <TimelineSeparator>
            <TimelineConnector />
            <TimelineDot color="blue">
              <MenuBookIcon />
            </TimelineDot>
            <TimelineConnector />
          </TimelineSeparator>
          <TimelineContent sx={{ py: "12px", px: 2 }}>
            <Grid container spacing={{ md: 4, xs: 2 }}>
              <Grid item size={{ xs: 12, md: 5 }}>
                <Typography variant="h5" fontWeight={600} color="blue">
                  Bachiller técnico
                </Typography>
                <Typography fontWeight={600}>
                  I.E Tecnico Rafael Garcia Herreros
                </Typography>
                <Typography>2019</Typography>
              </Grid>
              <Grid item size={{ xs: 12, md: 7 }}>
                <Typography>
                  Finalicé mis estudios de secundaria con el titulo técnico de
                  especialidad en informática, dando mis primeros pasos en el
                  mundo de la programacion y el desarrollo web.
                </Typography>
              </Grid>
            </Grid>
          </TimelineContent>
        </TimelineItem>
      </Timeline>
    </Box>
  );
}
