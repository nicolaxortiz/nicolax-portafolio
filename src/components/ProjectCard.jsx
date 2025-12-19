import { useState } from "react";
import {
  Grid,
  Stack,
  Typography,
  Button,
  Box,
  IconButton,
} from "@mui/material";
import NavigateBeforeIcon from "@mui/icons-material/NavigateBefore";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import GitHubIcon from "@mui/icons-material/GitHub";

export default function ProjectCard({
  title,
  description,
  technologies,
  images,
  demoUrl,
  repoUrl,
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <Grid item size={{ xs: 12, md: 6 }}>
      <Stack sx={{ marginX: "auto" }} spacing={1}>
        <Box
          sx={{
            position: "relative",
            borderRadius: "20px",
            overflow: "hidden",
            boxShadow: 3,
            transition: "box-shadow 0.3s",
            "&:hover": { boxShadow: 6 },
          }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <img
            src={images[currentIndex]}
            alt={`${title} - ${currentIndex + 1}`}
            style={{
              width: "100%",
              height: "auto",
              display: "block",
              borderRadius: "20px",
            }}
          />

          {images.length > 1 && (
            <>
              <IconButton
                onClick={handlePrev}
                sx={{
                  position: "absolute",
                  opacity: isHovered ? 1 : 0,
                  transition: "opacity 0.4s ease",
                  zIndex: 100,
                  top: "50%",
                  left: 12,
                  transform: "translateY(-50%)",
                  bgcolor: "rgba(0,0,0,0.5)",
                  color: "white",
                  "&:hover": { bgcolor: "rgba(0,0,0,0.8)" },
                }}
              >
                <NavigateBeforeIcon />
              </IconButton>
              <IconButton
                onClick={handleNext}
                sx={{
                  position: "absolute",
                  opacity: isHovered ? 1 : 0,
                  transition: "opacity 0.4s ease",
                  top: "50%",
                  zIndex: 100,
                  right: 12,
                  transform: "translateY(-50%)",
                  bgcolor: "rgba(0,0,0,0.5)",
                  color: "white",
                  "&:hover": { bgcolor: "rgba(0,0,0,0.8)" },
                }}
              >
                <NavigateNextIcon />
              </IconButton>
            </>
          )}
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              bgcolor: "rgba(0, 0, 0, 0.55)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              opacity: isHovered ? 1 : 0,
              transition: "opacity 0.4s ease",
              pointerEvents: isHovered ? "auto" : "none",
            }}
          >
            <Stack direction="row" spacing={3}>
              {demoUrl && (
                <Button
                  variant="contained"
                  color="blue"
                  size="medium"
                  startIcon={<OpenInNewIcon />}
                  sx={{ minWidth: 140 }}
                  onClick={() => window.open(demoUrl, "_blank")}
                >
                  Demo
                </Button>
              )}

              {repoUrl && (
                <Button
                  variant="contained"
                  color="blue"
                  size="medium"
                  startIcon={<GitHubIcon />}
                  sx={{ minWidth: 140 }}
                  onClick={() => window.open(repoUrl, "_blank")}
                >
                  Código
                </Button>
              )}
            </Stack>
          </Box>
        </Box>

        <Typography variant="h5" fontWeight={600}>
          {title}
        </Typography>

        <Stack direction="row" spacing={1} flexWrap="wrap">
          {technologies.map((tech) => (
            <Button
              key={tech.name}
              variant="contained"
              color="green"
              size="small"
              startIcon={<tech.icon size={20} />}
              sx={{ width: "fit-content" }}
            >
              {tech.name}
            </Button>
          ))}
        </Stack>

        <Typography variant="body1" color="text.secondary">
          {description}
        </Typography>
      </Stack>
    </Grid>
  );
}
