import React from "react";
import {
  Box,
  Button,
  Container,
  Grid,
  Stack,
  Typography,
  Paper,
} from "@mui/material";
import ExploreNeighbourhood from "./ExploreNeighbourhood"

const tabs = [
  "Flat For Sale",
  "Flat For Rent",
  "Commercial Space",
  "Residence Space",
  "PG/Co-Living",
];

const citySections = [
  {
    title: "Flats For Sale In Bangalore",
    items: [
      "Flats For Sale In Bangalore",
      "Flats For Sale In Koramangala",
      "Flats For Sale In Marathahalli",
      "Flats For Sale In HSR Layout",
      "Flats For Sale In Whitefield",
      "Flats For Sale In Indira Nagar",
      "Flats For Sale In Bellandur",
      "Flats For Sale In Chandra Layout",
      "Flats For Sale In J. P. Nagar",
      "Flats For Sale In BTM Layout",
      "Flats For Sale In Jayanagar",
    ],
  },
  {
    title: "Flats For Sale In Chennai",
    items: [
      "Flats For Sale In Bangalore",
      "Flats For Sale In Koramangala",
      "Flats For Sale In Marathahalli",
      "Flats For Sale In HSR Layout",
      "Flats For Sale In Whitefield",
      "Flats For Sale In Indira Nagar",
      "Flats For Sale In Bellandur",
      "Flats For Sale In Chandra Layout",
      "Flats For Sale In J. P. Nagar",
      "Flats For Sale In BTM Layout",
      "Flats For Sale In Jayanagar",
    ],
  },
  {
    title: "Flats For Sale In Hyderabad",
    items: [
      "Flats For Sale In Bangalore",
      "Flats For Sale In Koramangala",
      "Flats For Sale In Marathahalli",
      "Flats For Sale In HSR Layout",
      "Flats For Sale In Whitefield",
      "Flats For Sale In Indira Nagar",
      "Flats For Sale In Bellandur",
      "Flats For Sale In Chandra Layout",
      "Flats For Sale In J. P. Nagar",
      "Flats For Sale In BTM Layout",
      "Flats For Sale In Jayanagar",
    ],
  },
  {
    title: "Flats For Sale In Delhi",
    items: [
      "Flats For Sale In Bangalore",
      "Flats For Sale In Koramangala",
      "Flats For Sale In Marathahalli",
      "Flats For Sale In HSR Layout",
      "Flats For Sale In Whitefield",
      "Flats For Sale In Indira Nagar",
      "Flats For Sale In Bellandur",
      "Flats For Sale In Chandra Layout",
      "Flats For Sale In J. P. Nagar",
      "Flats For Sale In BTM Layout",
      "Flats For Sale In Jayanagar",
    ],
  },
];

export default function PropertySection() {
  return (
    <Box sx={{  minHeight: "100vh" }}>
      <ExploreNeighbourhood/>
      <Box
        sx={{
          backgroundImage:
            "linear-gradient(rgba(48,39,99,0.75), rgba(48,39,99,0.75)), url('https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1600&auto=format&fit=crop')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          py: 3,
        }}
      >

          <Grid container sx={{justifyContent:"space-evenly",alignItems:"centers"}}>
            <Grid
              item
              xs={12}
              md={6}
              sx={{
                borderLeft: { md: "1px solid rgba(255,255,255,0.3)" },
                textAlign: "center",
                color: "#fff",
                py: 4,
              }}
            >
              <Typography variant="h4" fontWeight={700} gutterBottom>
                Find Property
              </Typography>

              <Typography variant="body1" sx={{ mb: 3 }}>
                Select from thousands of options
              </Typography>

              <Button
                variant="contained"
                sx={{
                  bgcolor: "#ff5a1f",
                  px: 4,
                  py: 1.2,
                  borderRadius: 2,
                  textTransform: "none",
                  fontSize: 16,
                  "&:hover": {
                    bgcolor: "#e54d13",
                  },
                }}
              >
                Find Property
              </Button>
            </Grid>
            <Grid
              item
              xs={12}
              md={6}
              sx={{
                borderLeft: { md: "1px solid rgba(255,255,255,0.3)" },
                textAlign: "center",
                color: "#fff",
                py: 4,
              }}
            >
              <Typography variant="h4" fontWeight={700} gutterBottom>
                List Your Property
              </Typography>

              <Typography variant="body1" sx={{ mb: 3 }}>
                For Free. Without any brokerage.
              </Typography>

              <Button
                variant="contained"
                sx={{
                  bgcolor: "#ff5a1f",
                  px: 4,
                  py: 1.2,
                  borderRadius: 2,
                  textTransform: "none",
                  fontSize: 16,
                  "&:hover": {
                    bgcolor: "#e54d13",
                  },
                }}
              >
                Free Posting
              </Button>
            </Grid>
          </Grid>
      </Box>

      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={3}
          sx={{ mb: 6,justifyContent:"space-around" }}
        >
          {tabs.map((tab, index) => (
            <Button
              key={tab}
              variant="outlined"
              sx={{
                minWidth: 140,
                py: 1,
                borderRadius: 2,
                textTransform: "none",
                fontSize: 14,
                borderColor: "#cfcfcf",
                color: index === 0 ? "#fff" : "#222",
                bgcolor: index === 0 ? "#ff9800" : "#fff",
                "&:hover": {
                  bgcolor: index === 0 ? "#fb8c00" : "#fafafa",
                },
              }}
            >
              {tab}
            </Button>
          ))}
        </Stack>
        <Grid container spacing={5}>
          {citySections.map((section) => (
            <Grid item xs={12} sm={6} md={3} key={section.title}>
              <Paper
                elevation={0}
                sx={{
                  bgcolor: "transparent",
                }}
              >
                <Typography
                  variant="h6"
                  fontWeight={700}
                  sx={{ mb: 3, color: "#222" }}
                >
                  {section.title}
                </Typography>

                <Stack spacing={1.5}>
                  {section.items.map((item) => (
                    <Typography
                      key={item}
                      variant="body1"
                      sx={{
                        color: "#333",
                        cursor: "pointer",
                        "&:hover": {
                          color: "#ff9800",
                        },
                      }}
                    >
                      {item}
                    </Typography>
                  ))}
                </Stack>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}