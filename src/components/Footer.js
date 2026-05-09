// components/Footer.jsx

import React from "react";
import {
  Box,
  Container,
  Grid,
  Typography,
  IconButton,
  Button,
  Stack,
} from "@mui/material";

import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import TwitterIcon from "@mui/icons-material/Twitter";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import PinterestIcon from "@mui/icons-material/Pinterest";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import AppleIcon from "@mui/icons-material/Apple";
import KeyboardDoubleArrowUpIcon from "@mui/icons-material/KeyboardDoubleArrowUp";

const Footer = () => {
  const socialIcons = [
    <FacebookIcon />,
    <InstagramIcon />,
    <TwitterIcon />,
    <LinkedInIcon />,
    <PinterestIcon />,
  ];

  const importantLinks = [
    "Mobile Apps",
    "Our Services",
    "Post Free Property",
    "Blog",
    "Customer Service",
    "Sitemap",
  ];

  const partners = [
    "About Us",
    "Contact Us",
    "Careers With Us",
    "Terms & Conditions",
    "Request Info",
    "Feedback",
    "Report A Problem",
    "Testimonials",
    "Privacy Policy",
  ];

  return (
    <Box
      sx={{
        background: "#22195F",
        color: "#fff",
        pt: 8,
        mt: 8,
      }}
    >
      <Container maxWidth="xl">
        <Grid container spacing={2}>
          <Grid item xs={12} md={3}>
            {/* LOGO */}
            <Stack direction="row" spacing={1} alignItems="center" mb={3}>
              <KeyboardDoubleArrowUpIcon
                sx={{
                  color: "#fff",
                  fontSize: 32,
                }}
              />

              <Typography
                variant="h5"
                sx={{
                  fontWeight: 700,
                  color: "#fff",
                }}
              >
                Property
                <Box
                  component="span"
                  sx={{
                    color: "#BDB9D7",
                    fontWeight: 400,
                  }}
                >
                  Fish
                </Box>
              </Typography>
            </Stack>

            <Typography
              sx={{
                color: "#D4D0EA",
                lineHeight: "32px",
                fontSize: "13px",
                maxWidth: "430px",
                mb: 5,
              }}
            >
              There are many variations of passages Lorem Ipsum available,
              but the majority have suffered alterations
            </Typography>

            {/* BUSINESS HOURS */}
            <Typography
              variant="h5"
              sx={{
                fontWeight: 700,
                mb: 2,
              }}
            >
              BUSINESS HOUR
            </Typography>

            <Typography
              sx={{
                color: "#D4D0EA",
                fontSize: "13px",
                mb: 6,
              }}
            >
              Monday-Friday : 10:00am - 06:00pm
            </Typography>
            <Typography
              variant="h5"
              sx={{
                fontWeight: 700,
                mb: 3,
              }}
            >
              CONNECT WITH US
            </Typography>

            <Stack direction="row" spacing={2}>
              {socialIcons.map((icon, index) => (
                <IconButton
                  key={index}
                  sx={{
                    width: 36,
                    height: 36,
                    border: "1px solid rgba(255,255,255,0.4)",
                    borderRadius: "14px",
                    color: "#fff",

                    "&:hover": {
                      background: "#fff",
                      color: "#22195F",
                    },
                  }}
                >
                  {icon}
                </IconButton>
              ))}
            </Stack>
          </Grid>
          <Grid item xs={12} sm={6} md={2.5}>
            <Typography
              variant="h5"
              sx={{
                fontWeight: 500,
                mb: 4,
              }}
            >
              IMPORTANT LINKS
            </Typography>

            <Stack spacing={2.5}>
              {importantLinks.map((item, index) => (
                <Typography
                  key={index}
                  sx={{
                    color: "#D4D0EA",
                    cursor: "pointer",
                    fontSize: "13px",

                    "&:hover": {
                      color: "#fff",
                    },
                  }}
                >
                  {item}
                </Typography>
              ))}
            </Stack>
          </Grid>
          <Grid item xs={12} sm={6} md={2.8}>
            <Typography
              variant="h5"
              sx={{
                fontWeight: 500,
                mb: 4,
              }}
            >
              OUR PARTNERS
            </Typography>

            <Stack spacing={2.5}>
              {partners.map((item, index) => (
                <Typography
                  key={index}
                  sx={{
                    color: "#D4D0EA",
                    cursor: "pointer",
                    fontSize: "13px",

                    "&:hover": {
                      color: "#fff",
                    },
                  }}
                >
                  {item}
                </Typography>
              ))}
            </Stack>
          </Grid>
          <Grid item xs={12} md={2.7}>
            <Typography
              variant="h5"
              sx={{
                fontWeight: 500,
              }}
            >
              CONTACT US
            </Typography>

            <Box mb={4}>
              <Typography
                sx={{
                  fontWeight: 500,
                  mb: 1,
                  fontSize: "18px",
                }}
              >
                Contact Support:
              </Typography>

              <Typography
                sx={{
                  color: "#D4D0EA",
                  fontSize: "13px",
                }}
              >
                +91 964221134
              </Typography>
            </Box>

            <Box mb={4}>
              <Typography
                sx={{
                  fontWeight: 700,
                  mb: 1,
                  fontSize: "20px",
                }}
              >
                Support Email:
              </Typography>

              <Typography
                sx={{
                  color: "#D4D0EA",
                  fontSize: "13px",
                }}
              >
                support@propertyfish.in
              </Typography>
            </Box>

            <Typography
              sx={{
                fontWeight: 500,
                mb: 3,
                fontSize: "18px",
              }}
            >
              Download Apps:
            </Typography>

            <Stack spacing={2}>
              <Button
                startIcon={<PlayArrowIcon />}
                variant="outlined"
                sx={{
                  color: "#fff",
                  borderColor: "#fff",
                  borderRadius: "40px",
                  height: 42,
                  width: 160,
                  fontSize: "16px",
                  textTransform: "none",

                  "&:hover": {
                    borderColor: "#fff",
                  },
                }}
              >
                Google Play
              </Button>

              <Button
                startIcon={<AppleIcon />}
                variant="outlined"
                sx={{
                  color: "#fff",
                  borderColor: "#fff",
                  borderRadius: "40px",
                  height: 42,
                  width: 160,
                  fontSize: "16px",
                  textTransform: "none",

                  "&:hover": {
                    borderColor: "#fff",
                  },
                }}
              >
                App Store
              </Button>
            </Stack>
          </Grid>
        </Grid>
      </Container>
      <Box
        sx={{
          borderTop: "1px solid rgba(255,255,255,0.2)",
          mt: 8,
          py: 3,
          textAlign: "center",
        }}
      >
        <Typography
          sx={{
            color: "#E4E1F5",
            fontSize: "12px",
          }}
        >
          Copyright &copy; 2023. All rights reserved by{" "}
          <Box component="span" sx={{ fontWeight: 300 }}>
            Anya Infotech Private Limited
          </Box>
        </Typography>
      </Box>
    </Box>
  );
};

export default Footer;