import React from "react";
import { Grid, Paper, Stack, Typography } from "@mui/material";

export default function ToolCard({ title, icon: Icon, description }) {
  const [isHovered, setIsHovered] = React.useState(false);
  return (
    <Grid item size={{ xs: 12, md: 3 }}>
      <Paper
        elevation={4}
        sx={{
          borderRadius: 5,
          cursor: "pointer",
          transition: "all 0.3s ease",
          "&:hover": {
            boxShadow: 8,
          },
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <Stack
          direction="row"
          spacing={3}
          sx={{
            padding: 1,
            alignItems: "center",
            justifyContent: "left",
            pl: 4,
            transition: "all 0.3s ease",
          }}
        >
          <Icon
            size={40}
            style={{
              color: isHovered ? "#0C8599" : "inherit",
              transform: isHovered ? "translateY(-2px)" : "translateY(0)",
              transition: "all 0.3s ease",
            }}
          />
          <Stack>
            <Typography
              fontWeight={600}
              sx={{
                color: isHovered ? "blue.main" : "primary",
                transform: isHovered ? "translateX(3px)" : "translateX(0)",
                transition: "all 0.3s ease",
                display: "inline-block",
              }}
            >
              {title}
            </Typography>
            <Typography variant="body2" color="textSecondary" fontWeight={500}>
              {description}
            </Typography>
          </Stack>
        </Stack>
      </Paper>
    </Grid>
  );
}
