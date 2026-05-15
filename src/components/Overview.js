import React from "react";
import {
  Box,
  Grid,
  Typography,
  Card,
  CardContent,
  Stack,
  Avatar,
  Button,
  TextField,
  MenuItem,
  Checkbox,
  FormControlLabel,
  Tabs,
  Tab,
  Divider,
} from "@mui/material";

import RestaurantIcon from "@mui/icons-material/Restaurant";
import WeekendIcon from "@mui/icons-material/Weekend";
import BathtubIcon from "@mui/icons-material/Bathtub";
import ApartmentIcon from "@mui/icons-material/Apartment";
import LayersIcon from "@mui/icons-material/Layers";
import PhoneIcon from "@mui/icons-material/Phone";
import LocalParkingIcon from "@mui/icons-material/LocalParking";
import WifiIcon from "@mui/icons-material/Wifi";
import BedIcon from "@mui/icons-material/Bed";
import AcUnitIcon from "@mui/icons-material/AcUnit";
import DoorFrontIcon from "@mui/icons-material/DoorFront";
import WaterDropIcon from "@mui/icons-material/WaterDrop";
import BalconyIcon from "@mui/icons-material/Balcony";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import VerifiedIcon from "@mui/icons-material/Verified";
import FlagIcon from "@mui/icons-material/Flag";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import LocalParkingOutlinedIcon from "@mui/icons-material/LocalParkingOutlined";
import AcUnitOutlinedIcon from "@mui/icons-material/AcUnitOutlined";
import PetsOutlinedIcon from "@mui/icons-material/PetsOutlined";
import VideocamOutlinedIcon from "@mui/icons-material/VideocamOutlined";
import FilterVintageOutlinedIcon from "@mui/icons-material/FilterVintageOutlined";
import CleaningServicesOutlinedIcon from "@mui/icons-material/CleaningServicesOutlined";
import ElevatorOutlinedIcon from "@mui/icons-material/ElevatorOutlined";
import LocalGasStationOutlinedIcon from "@mui/icons-material/LocalGasStationOutlined";

const overviewData = [
  { icon: <WeekendIcon fontSize="small" />, text: "Semi Furnished" },
  { icon: <BalconyIcon fontSize="small" />, text: "1 Balcony" },
  {
    icon: <WaterDropIcon fontSize="small" />,
    text: "Corporation Water Supply",
  },
  { icon: <BedIcon fontSize="small" />, text: "2 Rooms" },
  { icon: <BathtubIcon fontSize="small" />, text: "2 Bathroom" },
  { icon: <LocalParkingIcon fontSize="small" />, text: "Free Parking" },
  { icon: <ApartmentIcon fontSize="small" />, text: "Gated Society" },
  { icon: <WifiIcon fontSize="small" />, text: "Wi-Fi" },
  { icon: <LayersIcon fontSize="small" />, text: "Floor 22/25" },
  { icon: <PhoneIcon fontSize="small" />, text: "Intercom" },
  { icon: <RestaurantIcon fontSize="small" />, text: "Non-Veg Allowed" },
  { icon: <ApartmentIcon fontSize="small" />, text: "Gated Society" },
];

const furnishingData = [
  { icon: <AcUnitIcon fontSize="small" />, text: "Geyser" },
  { icon: <DoorFrontIcon fontSize="small" />, text: "Cupboard" },
  { icon: <AcUnitIcon fontSize="small" />, text: "1 Fridge" },
  { icon: <BedIcon fontSize="small" />, text: "2 Beds" },
];

const amenitiesData = [
  {
    icon: <LockOutlinedIcon />,
    text: "Lock on every door",
  },
  {
    icon: <FilterVintageOutlinedIcon />,
    text: "Club House",
  },
  {
    icon: <LocalParkingOutlinedIcon />,
    text: "Free Parking",
  },
  {
    icon: <CleaningServicesOutlinedIcon />,
    text: "House Keeping",
  },
  {
    icon: <AcUnitOutlinedIcon />,
    text: "2 Air Conditioner",
  },
  {
    icon: <ElevatorOutlinedIcon />,
    text: "Lift",
  },
  {
    icon: <PetsOutlinedIcon />,
    text: "Pets Allowed",
  },
  {
    icon: <LocalGasStationOutlinedIcon />,
    text: "Gas Pipeline",
  },
  {
    icon: <VideocamOutlinedIcon />,
    text: "Security Camera",
  },
];

const tabStyle = {
  textTransform: "none",
  fontWeight: 500,
  fontSize: "14px",
  color: "#666",
  minHeight: "48px",
};

const Overview = () => {
  return (
    <Box sx={{ bgcolor: "#fff", minHeight: "100vh" }}>
      <Box
        sx={{
          borderBottom: "1px solid #ececec",
          px: { xs: 2, md: 6 },
        }}
      >
        <Tabs
          value={0}
          TabIndicatorProps={{
            style: {
              backgroundColor: "#ff5a00",
              height: 3,
            },
          }}
        >
          <Tab label="Overview" sx={tabStyle} />
          <Tab label="Furnishing" sx={tabStyle} />
          <Tab label="Locality" sx={tabStyle} />
          <Tab label="Amenities" sx={tabStyle} />
          <Tab label="Rating and Reviews" sx={tabStyle} />
        </Tabs>
      </Box>

      <Box
        sx={{
          width: "100%",
          maxWidth: "1400px",
          mx: "auto",
          py: 4,
        }}
      >
        <Grid
          container
          spacing={4}
          sx={{ display: "grid",   gridTemplateColumns: {
          xs: "1fr",
          sm: "1fr 1fr",
        },}}
        >
          <Grid item xs={12} md={7.7}>
            <Card
              elevation={0}
              sx={{
                borderRadius: "16px",
                border: "1px solid #efefef",
                bgcolor: "#f8f8f8",
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Stack direction="row" spacing={2}>
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      borderRadius: "50%",
                      bgcolor: "#fff1eb",
                      border: "1px solid #ffd5c2",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#ff5a00",
                    }}
                  >
                    <LocationOnOutlinedIcon />
                  </Box>

                  <Box>
                    <Typography
                      sx={{
                        fontSize: "13px",
                        color: "#8d8d8d",
                        mb: 0.3,
                      }}
                    >
                      Property Location
                    </Typography>

                    <Typography
                      sx={{
                        fontSize: "22px",
                        fontWeight: 700,
                        color: "#222",
                      }}
                    >
                      Uttam nagar west, Bindapur, New Delhi
                    </Typography>
                  </Box>
                </Stack>

                <Box
                  sx={{
                    mt: 3,
                    bgcolor: "#fff",
                    border: "1px solid #ededed",
                    borderRadius: "12px",
                    p: 2,
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: "15px",
                      fontWeight: 600,
                      color: "#222",
                      mb: 2,
                    }}
                  >
                    Around this property
                  </Typography>

                  <Grid
                    container
                    spacing={2}
                    sx={{
                      flexWrap: "nowrap", // Important
                      overflowX: "auto",
                      pb: 1,

                      // Hide Scrollbar
                      "&::-webkit-scrollbar": {
                        display: "none",
                      },
                      scrollbarWidth: "none",
                    }}
                  >
                    {[1, 2, 3].map((item) => (
                      <Grid
                        item
                        key={item}
                        sx={{
                          minWidth: {
                            xs: "280px",
                            sm: "300px",
                            md: "320px",
                          },
                          flexShrink: 0,
                        }}
                      >
                        <Box
                          sx={{
                            border: "1px solid #ececec",
                            borderRadius: "10px",
                            p: 1.5,
                            position: "relative",
                            display: "flex",
                            alignItems: "center",
                            gap: 1,
                            bgcolor: "#fff",
                          }}
                        >
                          <RestaurantIcon
                            sx={{
                              color: "#444",
                              fontSize: 22,
                            }}
                          />

                          <Box>
                            <Typography
                              sx={{
                                fontSize: "11px",
                                color: "#999",
                              }}
                            >
                              Food and Drinks
                            </Typography>

                            <Typography
                              sx={{
                                fontSize: "13px",
                                fontWeight: 600,
                                color: "#222",
                              }}
                            >
                              Prisha Parantha Junction
                            </Typography>
                          </Box>

                          <Box
                            sx={{
                              position: "absolute",
                              top: 8,
                              right: 8,
                              bgcolor: "#fff3d6",
                              color: "#f0a000",
                              borderRadius: "4px",
                              px: 1,
                              py: 0.3,
                              fontSize: "11px",
                              fontWeight: 600,
                            }}
                          >
                            700m
                          </Box>
                        </Box>
                      </Grid>
                    ))}
                  </Grid>
                </Box>

                <Typography
                  sx={{
                    mt: 2,
                    textAlign: "center",
                    fontSize: "13px",
                    color: "#ff5a00",
                    cursor: "pointer",
                    fontWeight: 500,
                  }}
                >
                  View more on maps
                </Typography>
              </CardContent>
            </Card>

            <Box sx={{ mt: 4 }}>
              <Typography
                sx={{
                  fontSize: "34px",
                  fontWeight: 700,
                  color: "#111",
                  mb: 3,
                }}
              >
                Overview
              </Typography>

              <Grid
                container
                spacing={2.2}
                sx={{ display: "grid", gridTemplateColumns: "auto auto" }}
              >
                {overviewData.map((item, index) => (
                  <Grid item xs={12} sm={6} key={index}>
                    <Stack direction="row" spacing={1.3} alignItems="center">
                      <Box sx={{ color: "#666" }}>{item.icon}</Box>

                      <Typography
                        sx={{
                          fontSize: "15px",
                          color: "#666",
                        }}
                      >
                        {item.text}
                      </Typography>
                    </Stack>
                  </Grid>
                ))}
              </Grid>
            </Box>

            <Divider sx={{ my: 4 }} />

            <Box>
              <Typography
                sx={{
                  fontSize: "32px",
                  fontWeight: 700,
                  mb: 3,
                }}
              >
                Property Overview
              </Typography>

              <Typography
                sx={{
                  color: "#7f7f7f",
                  lineHeight: "30px",
                  fontSize: "15px",
                  mb: 2,
                }}
              >
                Lorem ipsum dolor sit amet consectetur. Massa velit faucibus
                blandit nunc vestibulum. Eu neque sit a tellus nisl porttitor.
                Purus tortor nulla felis nulla eget. Mauris nunc pretium nunc
                urna non quisque in pellentesque facilisis.
              </Typography>

              <Typography
                sx={{
                  color: "#7f7f7f",
                  lineHeight: "30px",
                  fontSize: "15px",
                }}
              >
                Accumsan volutpat nullam purus accumsan in posuere pretium
                libero. Faucibus fusce vestibulum turpis sollicitudin eu est.
                Congue feugiat porta suscipit lorem nunc sagittis...
                <Box
                  component="span"
                  sx={{
                    color: "#ff5a00",
                    cursor: "pointer",
                    ml: 0.5,
                    fontWeight: 500,
                  }}
                >
                  Read More
                </Box>
              </Typography>
            </Box>

            <Divider sx={{ my: 4 }} />

            <Box>
              <Typography
                sx={{
                  fontSize: "32px",
                  fontWeight: 700,
                  mb: 3,
                }}
              >
                Furnishing
              </Typography>

              <Grid
                container
                spacing={2}
                sx={{ display: "grid", gridTemplateColumns: "auto auto" }}
              >
                {furnishingData.map((item, index) => (
                  <Grid item xs={12} sm={6} key={index}>
                    <Stack direction="row" spacing={1.3} alignItems="center">
                      <Box sx={{ color: "#666" }}>{item.icon}</Box>

                      <Typography
                        sx={{
                          color: "#666",
                          fontSize: "15px",
                        }}
                      >
                        {item.text}
                      </Typography>
                    </Stack>
                  </Grid>
                ))}
              </Grid>
            </Box>

            <Divider sx={{ my: 4 }} />

            <Box>
              <Typography
                sx={{
                  fontSize: "32px",
                  fontWeight: 700,
                  mb: 3,
                }}
              >
                Amenities
              </Typography>

              <Grid
                container
                spacing={2}
                sx={{ display: "grid", gridTemplateColumns: "auto auto" }}
              >
                {amenitiesData.map((item, index) => (
                  <Grid item xs={12} sm={6} key={index}>
                    <Stack direction="row" spacing={1.3} alignItems="center">
                      <Box sx={{ color: "#666" }}>{item.icon}</Box>

                      <Typography
                        sx={{
                          color: "#666",
                          fontSize: "15px",
                        }}
                      >
                        {item.text}
                      </Typography>
                    </Stack>
                  </Grid>
                ))}
              </Grid>
            </Box>
          </Grid>

          <Grid item xs={12} md={4.3}>
            <Card
              elevation={0}
              sx={{
                borderRadius: "18px",
                border: "1px solid #ececec",
                p: 3,
                position: "sticky",
                top: 20,
              }}
            >
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="flex-start"
              >
                <Box display="flex" alignItems="center">
                  <Typography
                    sx={{
                      color: "#8b8b8b",
                      textDecoration: "line-through",
                      fontSize: "18px",
                      fontWeight: 600,
                    }}
                  >
                    ₹16,400
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: "34px",
                      fontWeight: 700,
                      color: "#111",
                    }}
                  >
                    ₹15,636
                  </Typography>
                </Box>

                <Typography
                  sx={{
                    color: "#f5a100",
                    fontSize: "14px",
                    fontWeight: 500,
                  }}
                >
                  Negotiable
                </Typography>
              </Stack>

              <Grid
                container
                sx={{
                  mt: 3,
                  border: "1px solid #ececec",
                  borderRadius: "12px",
                  overflow: "hidden",
                }}
              >
                <Grid
                  item
                  xs={6}
                  sx={{
                    p: 2,
                    borderRight: "1px solid #ececec",
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: "11px",
                      color: "#999",
                      mb: 1,
                    }}
                  >
                    SECURITY
                  </Typography>

                  <Typography
                    sx={{
                      fontWeight: 700,
                      fontSize: "24px",
                      color: "#222",
                    }}
                  >
                    ₹15,636
                  </Typography>

                  <Typography
                    sx={{
                      color: "#888",
                      fontSize: "13px",
                    }}
                  >
                    one month
                  </Typography>
                </Grid>

                <Grid item xs={6} sx={{ p: 2 }}>
                  <Typography
                    sx={{
                      fontSize: "11px",
                      color: "#999",
                      mb: 1,
                    }}
                  >
                    BROKERAGE
                  </Typography>

                  <Typography
                    sx={{
                      fontWeight: 700,
                      fontSize: "24px",
                      color: "#222",
                    }}
                  >
                    ₹7,500
                  </Typography>

                  <Typography
                    sx={{
                      color: "#888",
                      fontSize: "13px",
                    }}
                  >
                    15 days
                  </Typography>
                </Grid>
              </Grid>

              <Box sx={{ mt: 4 }}>
                <Typography
                  sx={{
                    fontSize: "24px",
                    fontWeight: 700,
                    mb: 2,
                  }}
                >
                  Contact Seller
                </Typography>

                <Stack
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    flexDirection: "row",
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center" }}>
                    <Avatar
                      src="https://randomuser.me/api/portraits/men/32.jpg"
                      sx={{ width: 48, height: 48 }}
                    />

                    <Box>
                      <Typography
                        sx={{
                          fontWeight: 600,
                          color: "#222",
                        }}
                      >
                        Rishabh Jain
                      </Typography>

                      <Typography
                        sx={{
                          color: "#666",
                          fontSize: "14px",
                        }}
                      >
                        +91 9039...
                      </Typography>
                    </Box>
                  </Box>
                  <Box>
                    <Button
                      sx={{
                        ml: "auto",
                        bgcolor: "#ff9800",
                        color: "#fff",
                        px: 1,
                        py: 0.3,
                        borderRadius: "4px",
                        fontSize: "11px",
                        fontWeight: 600,
                      }}
                    >
                      Expert
                    </Button>
                  </Box>
                </Stack>

                <Stack
                  direction="row"
                  spacing={2}
                  flexWrap="wrap"
                  sx={{ mt: 2 }}
                >
                  {["Authentic Listings", "Trusted Agent", "Verified"].map(
                    (item) => (
                      <Stack
                        key={item}
                        direction="row"
                        spacing={0.5}
                        alignItems="center"
                      >
                        <VerifiedIcon
                          sx={{
                            color: "#16a34a",
                            fontSize: 16,
                          }}
                        />

                        <Typography
                          sx={{
                            fontSize: "12px",
                            color: "#555",
                          }}
                        >
                          {item}
                        </Typography>
                      </Stack>
                    )
                  )}
                </Stack>

                <Divider sx={{ my: 3 }} />

                <Typography
                  sx={{
                    color: "#999",
                    fontSize: "13px",
                    mb: 2,
                  }}
                >
                  Please share your contact
                </Typography>

                <Typography sx={{ mb: 1, fontSize: "14px" }}>Name</Typography>

                <TextField
                  fullWidth
                  value="Niranjan Sharma"
                  size="small"
                  InputProps={{
                    readOnly: true,
                  }}
                  sx={{
                    mb: 2.5,
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "8px",
                      bgcolor: "#fafafa",
                    },
                  }}
                />

                <Typography sx={{ mb: 1, fontSize: "14px" }}>
                  Phone Number
                </Typography>

                <Stack direction="row" spacing={1} sx={{ mb: 2.5 }}>
                  <TextField
                    select
                    defaultValue="+91"
                    size="small"
                    sx={{
                      width: 90,
                      "& .MuiOutlinedInput-root": {
                        borderRadius: "8px",
                      },
                    }}
                  >
                    <MenuItem value="+91">+91</MenuItem>
                  </TextField>

                  <TextField
                    fullWidth
                    size="small"
                    placeholder="Enter phone number"
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: "8px",
                      },
                    }}
                  />
                </Stack>

                <Typography sx={{ mb: 1, fontSize: "14px" }}>Email</Typography>

                <TextField
                  fullWidth
                  size="small"
                  placeholder="Enter email"
                  sx={{
                    mb: 1,
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "8px",
                    },
                  }}
                />

                <FormControlLabel
                  sx={{ alignItems: "flex-start", mt: 1 }}
                  control={
                    <Checkbox
                      sx={{
                        color: "#ccc",
                      }}
                    />
                  }
                  label={
                    <Typography
                      sx={{
                        fontSize: "12px",
                        color: "#777",
                        lineHeight: "18px",
                      }}
                    >
                      I agree to be contacted by property fish via whatsapp, sms
                      etc.
                    </Typography>
                  }
                />

                <Button
                  fullWidth
                  variant="contained"
                  sx={{
                    mt: 2.5,
                    height: 52,
                    bgcolor: "#ff5a00",
                    borderRadius: "8px",
                    textTransform: "none",
                    fontSize: "15px",
                    fontWeight: 600,
                    boxShadow: "none",

                    "&:hover": {
                      bgcolor: "#e65100",
                      boxShadow: "none",
                    },
                  }}
                >
                  Contact Seller
                </Button>
              </Box>
            </Card>
          </Grid>
        </Grid>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            mt: 2,
            justifyContent: "space-around",
          }}
        >
          <Box></Box>
          <Box sx={{ display: "flex" }}>
            <FlagIcon />
            <Typography sx={{ ml: 1 }}>Report this listing</Typography>
          </Box>
        </Box>
      </Box>
      <Divider sx={{ my: 1 }} />
    </Box>
  );
};

export default Overview;