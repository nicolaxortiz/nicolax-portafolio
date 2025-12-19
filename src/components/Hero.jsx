import { Box, Typography, Button, Grid } from "@mui/material";
import avatar from "../assets/avatar.png";
import nicolasAvatar from "../assets/nicolas.jpg";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import EmailIcon from "@mui/icons-material/Email";
import React from "react";

export default function Hero() {
  return (
    <Box
      id="contacto"
      sx={{
        paddingTop: 20,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        width: "80%",
        marginX: "auto",
        mb: 10,
      }}
    >
      <Grid container spacing={4} alignItems="center">
        <Grid item size={12}>
          <img
            src={nicolasAvatar}
            style={{ borderRadius: "50%", width: "150px" }}
          />
        </Grid>
        <Grid item size={12}>
          <Typography variant="h2" color="primary" fontWeight={600}>
            Hola, soy Nicolas Santiago
          </Typography>
          <Typography
            variant="h5"
            sx={{ my: 2, maxWidth: "600px", mx: "auto", lineHeight: 1.6 }}
            fontWeight={600}
            color="secondary"
          >
            Ingeniero de Sistemas.{" "}
            <Typography
              component="span"
              color="blue"
              fontWeight={600}
              variant="h5"
            >
              Desarrollador Web
            </Typography>{" "}
            apasionado por crear soluciones digitales.{" "}
            <Typography
              component="span"
              color="green"
              fontWeight={600}
              variant="h5"
            >
              De Bucaramanga, Colombia
            </Typography>
            .
          </Typography>
        </Grid>

        <Grid item size={12}>
          <Grid
            container
            spacing={2}
            alignItems="center"
            sx={{ width: "60%", mx: "auto" }}
          >
            <Grid item size={{ md: 4, xs: 12 }}>
              <Button
                variant="outlined"
                size="large"
                fullWidth
                startIcon={<GitHubIcon />}
                onClick={() =>
                  window.open("https://github.com/nicolaxortiz", "_blank")
                }
              >
                Github
              </Button>
            </Grid>
            <Grid item size={{ md: 4, xs: 12 }}>
              <Button
                variant="outlined"
                size="large"
                fullWidth
                startIcon={<LinkedInIcon />}
                onClick={() =>
                  window.open(
                    "https://www.linkedin.com/in/nicolaxortiz/",
                    "_blank"
                  )
                }
              >
                Linkedin
              </Button>
            </Grid>
            <Grid item size={{ md: 4, xs: 12 }}>
              <Button
                variant="outlined"
                size="large"
                fullWidth
                startIcon={<EmailIcon />}
                onClick={() =>
                  (window.location.href = "mailto:nicolaxortiz@gmail.com")
                }
              >
                Email
              </Button>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </Box>
  );
}
