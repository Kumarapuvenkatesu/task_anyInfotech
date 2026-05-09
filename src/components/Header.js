import React from "react";
import {
  AppBar,
  Toolbar,
  Box,
  Typography,
  Button,
  Avatar,
  Stack,
} from "@mui/material";

import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import ChangeHistoryIcon from "@mui/icons-material/ChangeHistory";

const navItems = [
  "For Buyers",
  "For Tenants",
  "For Owners",
  "For Dealers/Builders",
];

const Header = () => {
  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        bgcolor: "#fff",
        borderBottom: "1px solid #e6e6e6",
      }}
    >
      <Toolbar
        sx={{
          height: "72px",
          display: "flex",
          justifyContent: "space-between",
          px: { xs: 2, md: 5 },
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: { xs: 2, md: 6 },
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              cursor: "pointer",
            }}
          >
            <ChangeHistoryIcon
              sx={{
                color: "#ff6b00",
                fontSize: "28px",
                transform: "rotate(180deg)",
              }}
            />
            <Typography
              sx={{
                fontSize: "18px",
                fontWeight: 700,
                color: "#2c2c2c",
                lineHeight: 1,
              }}
            >
              Property
              <Box
                component="span"
                sx={{
                  color: "#5f6fff",
                }}
              >
                Fish
              </Box>
            </Typography>
          </Box>
          <Stack
            direction="row"
            spacing={3.5}
            sx={{
              display: { xs: "none", md: "flex" },
            }}
          >
            {navItems.map((item, index) => (
              <Box
                key={index}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  cursor: "pointer",
                  color: "#444",
                  fontSize: "15px",
                  fontWeight: 500,
                  transition: "0.3s",

                  "&:hover": {
                    color: "#ff6b00",
                  },
                }}
              >
                <Typography
                  sx={{
                    fontSize: "15px",
                  }}
                >
                  {item}
                </Typography>
                <KeyboardArrowDownIcon
                  sx={{
                    fontSize: "18px",
                    ml: "2px",
                  }}
                />
              </Box>
            ))}
          </Stack>
        </Box>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
          }}
        >
          <Avatar
            sx={{
              width: 24,
              height: 24,
              bgcolor: "#2d2d52",
              fontSize: "15px",
              fontWeight: 700,
            }}
          >
            A
          </Avatar>
          <Button
            variant="contained"
            sx={{
              bgcolor: "#ff6b00",
              textTransform: "none",
              borderRadius: "6px",
              px: 2.2,
              py: 1,
              fontSize: "14px",
              fontWeight: 600,
              boxShadow: "none",

              "&:hover": {
                bgcolor: "#e65f00",
                boxShadow: "none",
              },
            }}
          >
            Post Property
            <Box
              component="span"
              sx={{
                ml: 1,
                bgcolor: "#fff",
                color: "#ff6b00",
                px: "7px",
                py: "2px",
                borderRadius: "4px",
                fontSize: "12px",
                fontWeight: 700,
              }}
            >
              FREE
            </Box>
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;