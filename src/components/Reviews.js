import React from "react";

import {
  Box,
  Typography,
  Grid,
  Card,
  Stack,
  Avatar,
  Button,
} from "@mui/material";

import RouterOutlinedIcon from "@mui/icons-material/RouterOutlined";
import SecurityOutlinedIcon from "@mui/icons-material/SecurityOutlined";
import LocationCityOutlinedIcon from "@mui/icons-material/LocationCityOutlined";
import CleaningServicesOutlinedIcon from "@mui/icons-material/CleaningServicesOutlined";
import ConstructionOutlinedIcon from "@mui/icons-material/ConstructionOutlined";
import WifiOutlinedIcon from "@mui/icons-material/WifiOutlined";

const ratingData = [
  {
    icon: <RouterOutlinedIcon />,
    score: "2/5",
    label: "Connectivity",
  },
  {
    icon: <SecurityOutlinedIcon />,
    score: "2/5",
    label: "Safety",
  },
  {
    icon: <LocationCityOutlinedIcon />,
    score: "2/5",
    label: "Livability Score",
  },
  {
    icon: <CleaningServicesOutlinedIcon />,
    score: "2/5",
    label: "Cleanliness & Maintenance",
  },
  {
    icon: <ConstructionOutlinedIcon />,
    score: "2/5",
    label: "Construction Quality",
  },
  {
    icon: <WifiOutlinedIcon />,
    score: "2/5",
    label: "WFH Index",
  },
];

const reviewData = [
  {
    name: "Person Name",
    username: "@person",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Person Name",
    username: "@person",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Person Name",
    username: "@person",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
  },
  {
    name: "Person Name",
    username: "@person",
    image: "https://randomuser.me/api/portraits/women/12.jpg",
  },
];

const Reviews = () => {
  return (
    <Box
      sx={{
        pt: 4,
        pb: 5,
        borderBottom: "1px solid #e5e5e5",
      }}
    >
      {/* TITLE */}

      <Typography
        sx={{
          fontSize: "38px",
          fontWeight: 700,
          color: "#111",
          mb: 3,
        }}
      >
        Reviews
      </Typography>

      {/* RATINGS CARD */}

      <Box
        sx={{
          bgcolor: "#f8f8f8",
          borderRadius: "14px",
          px: 3,
          py: 3,
          border: "1px solid #eeeeee",
        }}
      >
        <Typography
          sx={{
            fontSize: "15px",
            fontWeight: 500,
            color: "#333",
            mb: 3,
          }}
        >
          Ratings based on Guru Ji Builders And Developers 1 features
        </Typography>

        <Grid container sx={{ justifyContent: "space-around" }}>
          {ratingData.map((item, index) => (
            <Grid item xs={6} sm={4} md={2} key={index}>
              <Box
                sx={{
                  textAlign: "center",
                  position: "relative",
                }}
              >
                {index !== ratingData.length - 1 && (
                  <Box
                    sx={{
                      position: "absolute",
                      right: 0,
                      top: 10,
                      width: "1px",
                      height: "52px",
                      bgcolor: "#dddddd",
                    }}
                  />
                )}

                <Box
                  sx={{
                    color: "#111",
                    mb: 0.5,

                    "& svg": {
                      fontSize: 30,
                    },
                  }}
                >
                  {item.icon}
                </Box>
                <Typography
                  sx={{
                    fontSize: "14px",
                    fontWeight: 700,
                    color: "#222",
                    lineHeight: 1.2,
                  }}
                >
                  {item.score}
                </Typography>
                <Typography
                  sx={{
                    fontSize: "12px",
                    color: "#888",
                    mt: 0.5,
                  }}
                >
                  {item.label}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Box>
      <Box
        sx={{
          mt: 4,
          overflowX: "auto",
          display: "flex",
          gap: 3,
          pb: 1,

          "&::-webkit-scrollbar": {
            display: "none",
          },
        }}
      >
        {reviewData.map((review, index) => (
          <Card
            key={index}
            elevation={0}
            sx={{
              minWidth: 330,
              maxWidth: 330,
              borderRadius: "14px",
              border: "1px solid #f0f0f0",
              p: 2.5,
              boxShadow: "0px 8px 25px rgba(0,0,0,0.04)",
              flexShrink: 0,
            }}
          >
            <Stack direction="row" spacing={1.5}>
              <Avatar
                src={review.image}
                sx={{
                  width: 42,
                  height: 42,
                }}
              />

              <Box>
                <Typography
                  sx={{
                    fontSize: "18px",
                    fontWeight: 600,
                    color: "#111",
                    lineHeight: 1.2,
                  }}
                >
                  {review.name}
                </Typography>

                <Typography
                  sx={{
                    fontSize: "14px",
                    color: "#999",
                  }}
                >
                  {review.username}
                </Typography>
              </Box>
            </Stack>

            <Typography
              sx={{
                mt: 2,
                fontSize: "14px",
                lineHeight: "24px",
                color: "#444",
              }}
            >
              Wow not to be an Influencer but I just had to sign up for renter's
              insurance and it was so easy???{" "}
              <Box
                component="span"
                sx={{
                  color: "#ff5a00",
                  fontWeight: 500,
                }}
              >
                @Property_Fish
              </Box>{" "}
              can you tackle health insurance next, thanks!!!!
            </Typography>
          </Card>
        ))}
      </Box>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          mt: 4,
        }}
      >
        <Button
          variant="contained"
          sx={{
            width: 320,
            height: 52,
            bgcolor: "#ff5a00",
            borderRadius: "8px",
            textTransform: "none",
            fontSize: "16px",
            fontWeight: 500,
            boxShadow: "none",

            "&:hover": {
              bgcolor: "#e65100",
              boxShadow: "none",
            },
          }}
        >
          Write a Review
        </Button>
      </Box>
    </Box>
  );
};

export default Reviews;