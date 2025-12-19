import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import CodeIcon from "@mui/icons-material/Code";
import CodeOffIcon from "@mui/icons-material/CodeOff";
import Typography from "@mui/material/Typography";
import { Grid } from "@mui/material";
import ProjectCard from "./ProjectCard";
import { SiReact, SiNodedotjs, SiMongodb, SiPostgresql } from "react-icons/si";
import ss_sis_dec_1 from "../assets/ss-sis-dec-1.png";
import ss_sis_dec_2 from "../assets/ss-sis-dec-2.png";
import ss_sis_dec_3 from "../assets/ss-sis-dec-3.png";
import ss_sis_dec_4 from "../assets/ss-sis-dec-4.png";
import ss_app_fin_1 from "../assets/ss-app-fin-1.png";
import ss_app_fin_2 from "../assets/ss-app-fin-2.png";
import ss_app_fin_3 from "../assets/ss-app-fin-3.png";
import ss_app_fin_4 from "../assets/ss-app-fin-4.png";
import ss_sis_doc_1 from "../assets/ss-sis-doc-1.png";
import ss_sis_doc_2 from "../assets/ss-sis-doc-2.png";
import ss_sis_doc_3 from "../assets/ss-sis-doc-3.png";
import ss_sis_doc_4 from "../assets/ss-sis-doc-4.png";
import ss_app_qr_1 from "../assets/ss-app-qr-1.png";
import ss_app_qr_2 from "../assets/ss-app-qr-2.png";
import ss_app_qr_3 from "../assets/ss-app-qr-3.png";
import ss_app_qr_4 from "../assets/ss-app-qr-4.png";
import ss_adm_vib_1 from "../assets/ss-adm-vib-1.png";
import ss_adm_vib_2 from "../assets/ss-adm-vib-2.png";
import ss_adm_vib_3 from "../assets/ss-adm-vib-3.png";
import ss_adm_vib_4 from "../assets/ss-adm-vib-4.png";

export default function Projects() {
  return (
    <Box
      id="proyectos"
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
      <Stack direction="row" spacing={2} sx={{ alignItems: "center", mb: 4 }}>
        <Typography variant="h3" color="primary" fontWeight={600}>
          Proyectos
        </Typography>
      </Stack>

      <Grid container spacing={4}>
        <ProjectCard
          title="Sistema de administracion de facturas de venta"
          description="Herramienta para la gestión y administración de facturas de venta, permitiendo a las empresas llevar un control eficiente de sus transacciones comerciales y de sus clientes."
          technologies={[
            { name: "React", icon: SiReact },
            { name: "Node", icon: SiNodedotjs },
            { name: "MongoDB", icon: SiMongodb },
          ]}
          images={[ss_adm_vib_1, ss_adm_vib_2, ss_adm_vib_3, ss_adm_vib_4]}
          demoUrl="https://vibranium-manager-front.vercel.app/"
          repoUrl="https://github.com/nicolaxortiz/vibranium-manager-front"
        />

        <ProjectCard
          title="Gestor de actividades académicas"
          description="Sistema encargado de administrar las actividades y horario de los docentes de un centro universitario en periodos académicos."
          technologies={[
            { name: "React", icon: SiReact },
            { name: "Node", icon: SiNodedotjs },
            { name: "PostgreSQL", icon: SiPostgresql },
          ]}
          images={[ss_sis_dec_1, ss_sis_dec_2, ss_sis_dec_3, ss_sis_dec_4]}
          demoUrl="https://sistema-decanatura-react.vercel.app/"
          repoUrl="https://github.com/nicolaxortiz/sistema-decanatura-react"
        />

        <ProjectCard
          title="Gestor de finanzas personales"
          description="Aplicación financiera para el manejo de ingresos, gastos y presupuestos personales clasificados en cuentas especificas"
          technologies={[
            { name: "React", icon: SiReact },
            { name: "Node", icon: SiNodedotjs },
            { name: "PostgreSQL", icon: SiPostgresql },
          ]}
          images={[ss_app_fin_1, ss_app_fin_2, ss_app_fin_3, ss_app_fin_4]}
          demoUrl="https://financial-app-kohl.vercel.app/"
          repoUrl="https://github.com/nicolaxortiz/financial-app"
        />

        <ProjectCard
          title="Generador de documentos laborales"
          description="Plataforma para generar documentos laborales del área de recursos humanos, como contratos y certificaciones de nómina dentro de una empresa."
          technologies={[
            { name: "React", icon: SiReact },
            { name: "Node", icon: SiNodedotjs },
            { name: "MongoDB", icon: SiMongodb },
          ]}
          images={[ss_sis_doc_1, ss_sis_doc_2, ss_sis_doc_3, ss_sis_doc_4]}
          demoUrl="https://document-generator-sigma.vercel.app/"
          repoUrl="https://github.com/nicolaxortiz/document-generator"
        />

        <ProjectCard
          title="Aplicacion de gestion de asistencia"
          description="Aplicación para el seguimiento y gestión de la asistencia de empleados en una organización, facilitando el control de horarios y ausencias mediante la tecnologia QR."
          technologies={[
            { name: "React Native", icon: SiReact },
            { name: "Node", icon: SiNodedotjs },
            { name: "MongoDB", icon: SiMongodb },
          ]}
          images={[ss_app_qr_1, ss_app_qr_2, ss_app_qr_3, ss_app_qr_4]}
          demoUrl="https://youtube.com/shorts/Q98bfoJsoG8"
          repoUrl="https://github.com/nicolaxortiz/assistance-qr"
        />
      </Grid>
    </Box>
  );
}
