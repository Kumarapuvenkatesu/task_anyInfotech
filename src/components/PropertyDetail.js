import React from "react";

import {
  Box,
  Button,
  Card,
  CardContent,
  Grid,
  Typography,
  Select,
  MenuItem,
  Stack,
} from "@mui/material";

import IosShareIcon from "@mui/icons-material/IosShare";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import AppsIcon from "@mui/icons-material/Apps";

const PropertyDetail = () => {
  return (
    <Box
      sx={{
        width: "100%",
        // minWidth:"100vw",
        margin: "auto",
        py: 4,
        fontFamily: "Arial, sans-serif",
      }}
    >
      <Stack
        display="flex"
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        sx={{
          mb: 4,
          flexWrap: "wrap",
          width: "100%",
          justifyContent: {
            xs: "center",
            md: "space-between",
          },
        }}
      >
        <Stack  direction={{
    xs: "column",
    sm: "row",
  }} 
  gap={{xs:2}}
    spacing={2} alignItems="center" flexWrap="wrap">
          <Select
            defaultValue="Buy"
            size="small"
            sx={{
              width: "110px",
              height: "46px",
              borderRadius: "6px",
              bgcolor: "#fff",
            }}
          >
            <MenuItem value="Buy">Buy</MenuItem>
          </Select>

          <Stack
            direction="row"
            alignItems="center"
            spacing={2}
            sx={{
              border: "1px solid #ff8b00",
              borderBottomRightRadius: 6,
              borderTopRightRadius: 6,
              borderRadius:3,
            }}
          >
            <Box
              sx={{
                padding: "6px",
                display: "flex",
                alignItems: "center",
              }}
            >
              <Box
                sx={{
                  bgcolor: "#ff8b00",
                  color: "#fff",
                  display: "flex",
                  alignItems: "center",
                  fontSize: "14px",
                  fontWeight: 500,
                  px: 1.5,
                  borderRadius: "6px",
                }}
              >
                Ghaziabad ✕
              </Box>
            </Box>

            <Button
              variant="contained"
              sx={{
                width: "90px",
                height: "45px",
                bgcolor: "#ff5f00",
                borderRadius: "6px",
                textTransform: "none",
                fontSize: "16px",
                fontWeight: 600,
                boxShadow: "none",

                "&:hover": {
                  bgcolor: "#e55500",
                  boxShadow: "none",
                },
              }}
            >
              Search
            </Button>
          </Stack>
        </Stack>
        <Button
          sx={{
            bgcolor: "#ffeae1",
            color: "#ff6b00",
            textTransform: "none",
            px: 1.5,
            py: 0.5,
            borderRadius: "5px",

            "&:hover": {
              bgcolor: "#ffd9c8",
            },
          }}
        >
          Verify this Property
        </Button>
      </Stack>
      <Typography
        component={"p"}
        sx={{
          color: "#888",
          fontSize: "13px",
          mb: 3,
          display: "inline",
        }}
      >
        Home / New Delhi / South West Delhi / Dwarka /
        <Box
          component="span"
          sx={{
            color: "#ff7a00",
            ml: 0.5,
          }}
        >
          MorGuru Ji Builders And Developers 1
        </Box>
      </Typography>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          mb: 4,
          flexWrap: "wrap",
          gap: 3,
        }}
      >
        <Box>
          <Typography
            sx={{
              fontSize: {
                xs: "28px",
                md: "38px",
              },
              fontWeight: 700,
              color: "#222",
              mb: 1,
            }}
          >
            Guru Ji Builders And Developers 1
          </Typography>
          <Typography
            sx={{
              color: "#888",
              mb: 1,
              fontSize: "15px",
            }}
          >
            Marketed by{" "}
            <Box
              component="span"
              sx={{
                color: "#8c8c8c",
                fontWeight: 700,
                textDecoration: "underline",
              }}
            >
              GURU JI BUILDERS
            </Box>
          </Typography>
          <Typography
            sx={{
              color: "#777",
              fontSize: "15px",
            }}
          >
            Dwarka Mor, South West Delhi, New Delhi
          </Typography>
        </Box>
        <Box
          sx={{
            textAlign: {
              xs: "left",
              md: "right",
            },
          }}
        >
          <Typography
            sx={{
              color: "#999",
              fontSize: "13px",
              mb: 1,
            }}
          >
            Last updated: May 22, 2023
          </Typography>
          <Typography
            sx={{
              fontSize: {
                xs: "30px",
                md: "36px",
              },
              fontWeight: 500,
              mb: 2,
              color: "#222",
            }}
          >
            ₹15,000
            <Box
              component="span"
              sx={{
                fontSize: "22px",
                color: "#666",
                fontWeight: 400,
              }}
            >
              /month
            </Box>
          </Typography>

          <Stack
            direction="row"
            spacing={3}
            justifyContent={{
              xs: "flex-start",
              md: "flex-end",
            }}
            sx={{
              color: "#ff6b00",
            }}
          >
            <Stack direction="row" spacing={0.5} alignItems="center" sx={{cursor:"pointer"}}>
              <IosShareIcon sx={{ fontSize: "20px" }} />
              <Typography>Share</Typography>
            </Stack>
            <Stack direction="row" spacing={0.5} alignItems="center" sx={{cursor:"pointer"}}>
              <FavoriteBorderIcon sx={{ fontSize: "20px" }} />
              <Typography>Wishlist</Typography>
            </Stack>
          </Stack>
        </Box>
      </Box>
      <Grid
        container
        spacing={1.5}
        sx={{ mb: 2, display: "grid",  gridTemplateColumns: {
          xs: "1fr",
          sm: "1fr 1fr",
        },}}
      >
        <Grid item xs={12} md={6}>
          <Box
            component="img"
            src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200&auto=format&fit=crop"
            alt=""
            sx={{
              width: "100%",
              height: { xs: "300px", md: "520px" },
              objectFit: "cover",
              borderRadius: "14px",
            }}
          />
        </Grid>
        <Grid
          item
          xs={12}
          md={6}
          sx={{ display: "grid", gridTemplateColumns: "auto auto" }}
        >
          <Grid
            container
            spacing={1.5}
            sx={{ display: "grid",  gridTemplateColumns: {
          xs: "1fr",
          sm: "1fr 1fr",
        }, }}
          >
            <Grid item xs={6}>
              <Box
                component="img"
                src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=800&auto=format&fit=crop"
                alt=""
                sx={{
                  width: "100%",
                  height: "252px",
                  objectFit: "cover",
                  borderRadius: "14px",
                }}
              />
            </Grid>

            <Grid item xs={6}>
              <Box
                component="img"
                src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=800&auto=format&fit=crop"
                alt=""
                sx={{
                  width: "100%",
                  height: "252px",
                  objectFit: "cover",
                  borderRadius: "14px",
                }}
              />
            </Grid>
            <Grid item xs={6}>
              <Box
                component="img"
                src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800&auto=format&fit=crop"
                alt=""
                sx={{
                  width: "100%",
                  height: "252px",
                  objectFit: "cover",
                  borderRadius: "14px",
                }}
              />
            </Grid>
            <Grid item xs={6}>
              <Box sx={{ position: "relative" }}>
                <Box
                  component="img"
                  src="https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=800&auto=format&fit=crop"
                  alt=""
                  sx={{
                    width: "100%",
                    height: "252px",
                    objectFit: "cover",
                    borderRadius: "14px",
                  }}
                />
                <Button
                  variant="contained"
                  startIcon={<AppsIcon />}
                  sx={{
                    position: "absolute",
                    bottom: 16,
                    // left: 8,
                    right: 8,
                    background: "rgba(255, 255, 255, 0.12)",
                    backdropFilter: "blur(4px)",
                    WebkitBackdropFilter: "blur(12px)",
                    border: "none",
                    color: "#fff",
                    textTransform: "none",
                    borderRadius: "10px",
                    px: 2,
                    py: 1,

                    "&:hover": {
                      bgcolor: "rgba(0,0,0,0.8)",
                    },
                  }}
                >
                  Show all photos
                </Button>
              </Box>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
      <Grid container sx={{ justifyContent: "space-around" }}>
        {[
          {
            title: "1, 2, 3, 4 BHK Apartments",
            subtitle: "Configurations",
          },
          {
            title: "Ready to Move",
            subtitle: "Possession Status",
          },
          {
            title: "₹4.16 K/sq.ft",
            subtitle: "Avg. Price",
          },
          {
            title: "450.00 sq.ft - 1300.00 sq.ft.",
            subtitle: "(Builtup Area) Sizes",
          },
        ].map((item, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card
              elevation={0}
              sx={{
                border: "1px solid #e4e4e4",
                borderRadius: "12px",
                textAlign: "center",
                height: "100%",
              }}
            >
              <CardContent
                sx={{
                  py: 4,
                  px: 2,
                }}
              >
                <Typography
                  sx={{
                    fontSize: "18px",
                    fontWeight: 700,
                    color: "#222",
                    mb: 1.5,
                  }}
                >
                  {item.title}
                </Typography>

                <Typography
                  sx={{
                    color: "#ff6b00",
                    fontSize: "14px",
                  }}
                >
                  {item.subtitle}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default PropertyDetail;
