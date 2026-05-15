// import React from "react";
// import {
//   AppBar,
//   Toolbar,
//   Box,
//   Typography,
//   Button,
//   Avatar,
//   Stack,
// } from "@mui/material";

// import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
// import ChangeHistoryIcon from "@mui/icons-material/ChangeHistory";

// const navItems = [
//   "For Buyers",
//   "For Tenants",
//   "For Owners",
//   "For Dealers/Builders",
// ];

// const Header = () => {
//   return (
//     <AppBar
//       position="static"
//       elevation={0}
//       sx={{
//         bgcolor: "#fff",
//         borderBottom: "1px solid #e6e6e6",
//       }}
//     >
//       <Toolbar
//         sx={{
//           height: "72px",
//           display: "flex",
//           justifyContent: "space-between",
//           px: { xs: 2, md: 5 },
//         }}
//       >
//         <Box
//           sx={{
//             display: "flex",
//             alignItems: "center",
//             gap: { xs: 2, md: 6 },
//           }}
//         >
//           <Box
//             sx={{
//               display: "flex",
//               alignItems: "center",
//               gap: "6px",
//               cursor: "pointer",
//             }}
//           >
//             <ChangeHistoryIcon
//               sx={{
//                 color: "#ff6b00",
//                 fontSize: "28px",
//                 transform: "rotate(180deg)",
//               }}
//             />
//             <Typography
//               sx={{
//                 fontSize: "18px",
//                 fontWeight: 700,
//                 color: "#2c2c2c",
//                 lineHeight: 1,
//               }}
//             >
//               Property
//               <Box
//                 component="span"
//                 sx={{
//                   color: "#5f6fff",
//                 }}
//               >
//                 Fish
//               </Box>
//             </Typography>
//           </Box>
//           <Stack
//             direction="row"
//             spacing={3.5}
//             sx={{
//               display: { xs: "none", md: "flex" },
//             }}
//           >
//             {navItems.map((item, index) => (
//               <Box
//                 key={index}
//                 sx={{
//                   display: "flex",
//                   alignItems: "center",
//                   cursor: "pointer",
//                   color: "#444",
//                   fontSize: "15px",
//                   fontWeight: 500,
//                   transition: "0.3s",

//                   "&:hover": {
//                     color: "#ff6b00",
//                   },
//                 }}
//               >
//                 <Typography
//                   sx={{
//                     fontSize: "15px",
//                   }}
//                 >
//                   {item}
//                 </Typography>
//                 <KeyboardArrowDownIcon
//                   sx={{
//                     fontSize: "18px",
//                     ml: "2px",
//                   }}
//                 />
//               </Box>
//             ))}
//           </Stack>
//         </Box>
//         <Box
//           sx={{
//             display: "flex",
//             alignItems: "center",
//             gap: 2,
//           }}
//         >
//           <Avatar
//             sx={{
//               width: 24,
//               height: 24,
//               bgcolor: "#2d2d52",
//               fontSize: "15px",
//               fontWeight: 700,
//             }}
//           >
//             A
//           </Avatar>
//           <Button
//             variant="contained"
//             sx={{
//               bgcolor: "#ff6b00",
//               textTransform: "none",
//               borderRadius: "6px",
//               px: 2.2,
//               py: 1,
//               fontSize: "14px",
//               fontWeight: 600,
//               boxShadow: "none",

//               "&:hover": {
//                 bgcolor: "#e65f00",
//                 boxShadow: "none",
//               },
//             }}
//           >
//             Post Property
//             <Box
//               component="span"
//               sx={{
//                 ml: 1,
//                 bgcolor: "#fff",
//                 color: "#ff6b00",
//                 px: "7px",
//                 py: "2px",
//                 borderRadius: "4px",
//                 fontSize: "12px",
//                 fontWeight: 700,
//               }}
//             >
//               FREE
//             </Box>
//           </Button>
//         </Box>
//       </Toolbar>
//     </AppBar>
//   );
// };

// export default Header;
import React, { useState } from "react";

import {
  AppBar,
  Toolbar,
  Box,
  Typography,
  Button,
  Avatar,
  Stack,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";

import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import ChangeHistoryIcon from "@mui/icons-material/ChangeHistory";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";

const navItems = [
  "For Buyers",
  "For Tenants",
  "For Owners",
  "For Dealers/Builders",
];

const Header = () => {
  const [openDrawer, setOpenDrawer] = useState(false);

  return (
    <>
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
            minHeight: {
              xs: "64px",
              md: "72px",
            },
            display: "flex",
            justifyContent: "space-between",
            px: {
              xs: 2,
              sm: 3,
              md: 5,
            },
          }}
        >
          {/* Left Side */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: {
                xs: 2,
                md: 6,
              },
            }}
          >
            {/* Logo */}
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
                  fontSize: {
                    xs: "24px",
                    md: "28px",
                  },
                  transform: "rotate(180deg)",
                }}
              />

              <Typography
                sx={{
                  fontSize: {
                    xs: "16px",
                    md: "18px",
                  },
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

            {/* Desktop Menu */}
            <Stack
              direction="row"
              spacing={3.5}
              sx={{
                display: {
                  xs: "none",
                  md: "flex",
                },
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
                    transition: "0.3s",

                    "&:hover": {
                      color: "#ff6b00",
                    },
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: "15px",
                      fontWeight: 500,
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

          {/* Right Side */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: {
                xs: 1,
                sm: 2,
              },
            }}
          >
            {/* Avatar */}
            <Avatar
              sx={{
                width: {
                  xs: 32,
                  md: 36,
                },
                height: {
                  xs: 32,
                  md: 36,
                },
                bgcolor: "#2d2d52",
                fontSize: "15px",
                fontWeight: 700,
              }}
            >
              A
            </Avatar>

            {/* Desktop Button */}
            <Button
              variant="contained"
              sx={{
                display: {
                  xs: "none",
                  sm: "flex",
                },

                bgcolor: "#ff6b00",
                textTransform: "none",
                borderRadius: "8px",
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

            {/* Mobile Menu Icon */}
            <IconButton
              sx={{
                display: {
                  xs: "flex",
                  md: "none",
                },
                color: "#333",
              }}
              onClick={() => setOpenDrawer(true)}
            >
              <MenuIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={openDrawer}
        onClose={() => setOpenDrawer(false)}
      >
        <Box
          sx={{
            width: 260,
            height: "100%",
            p: 2,
          }}
        >
          {/* Drawer Header */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 3,
            }}
          >
            <Typography
              sx={{
                fontSize: "20px",
                fontWeight: 700,
              }}
            >
              Menu
            </Typography>

            <IconButton onClick={() => setOpenDrawer(false)}>
              <CloseIcon />
            </IconButton>
          </Box>

          {/* Mobile Nav Items */}
          <List>
            {navItems.map((item, index) => (
              <ListItem
                button
                key={index}
                sx={{
                  borderRadius: "8px",

                  "&:hover": {
                    bgcolor: "#fff4ec",
                  },
                }}
              >
                <ListItemText
                  primary={item}
                  primaryTypographyProps={{
                    fontSize: "15px",
                    fontWeight: 500,
                  }}
                />
              </ListItem>
            ))}
          </List>

          {/* Mobile Button */}
          <Button
            fullWidth
            variant="contained"
            sx={{
              mt: 3,
              bgcolor: "#ff6b00",
              textTransform: "none",
              borderRadius: "8px",
              py: 1.2,
              fontWeight: 600,

              "&:hover": {
                bgcolor: "#e65f00",
              },
            }}
          >
            Post Property
          </Button>
        </Box>
      </Drawer>
    </>
  );
};

export default Header;