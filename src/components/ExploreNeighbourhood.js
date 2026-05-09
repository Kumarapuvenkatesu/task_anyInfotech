import React from "react";
import { Box, Typography, Paper, IconButton, Tooltip } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import LocationOnIcon from "@mui/icons-material/LocationOn";

export default function ExploreNeighbourhood() {
  return (
    <Box sx={{ p: 4, bgcolor: "#f5f5f5", minHeight: "100vh" }}>
      <Typography variant="h4" fontWeight={700} sx={{ mb: 3, color: "#111" }}>
        Explore Neighbourhood
      </Typography>
      <Box
        sx={{
          position: "relative",
          width: "100%",
          height: 500,
          borderRadius: 4,
          overflow: "hidden",
          backgroundImage:
            "url('https://maps.gstatic.com/tactile/basepage/pegman_sherlock.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <Box
          component="img"
          src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1600&auto=format&fit=crop"
          alt="map"
          sx={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
        <Paper
          elevation={4}
          sx={{
            position: "absolute",
            top: 55,
            left: "50%",
            transform: "translateX(-50%)",
            px: 3,
            py: 1.5,
            borderRadius: 3,
            fontWeight: 500,
            zIndex: 2,
          }}
        >
          Exact location provided later.
        </Paper>
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 110,
            height: 110,
            borderRadius: "50%",
            background: "rgba(255, 165, 0, 0.25)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Box
            sx={{
              width: 70,
              height: 70,
              borderRadius: "50%",
              background: "rgba(255, 165, 0, 0.35)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Box
              sx={{
                width: 46,
                height: 46,
                borderRadius: "50%",
                bgcolor: "#ff9800",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 4px 12px rgba(0,0,0,0.25)",
              }}
            >
              <LocationOnIcon sx={{ color: "#fff", fontSize: 26 }} />
            </Box>
          </Box>
        </Box>
        <Box
          sx={{
            position: "absolute",
            top: 20,
            right: 20,
            bgcolor: "#fff",
            borderRadius: 2,
            overflow: "hidden",
            boxShadow: 3,
            zIndex: 2,
          }}
        >
          <Tooltip title="Zoom In">
            <IconButton
              sx={{
                borderBottom: "1px solid #e0e0e0",
                borderRadius: 0,
              }}
            >
              <AddIcon />
            </IconButton>
          </Tooltip>

          <Tooltip title="Zoom Out">
            <IconButton sx={{ borderRadius: 0 }}>
              <RemoveIcon />
            </IconButton>
          </Tooltip>
        </Box>
      </Box>
    </Box>
  );
}