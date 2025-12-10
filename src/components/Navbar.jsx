import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  IconButton,
  Button,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";

// Order matches App.jsx structure
const sections = [
  "home",
  "about",
  "skills",
  "projects",
  "experience",
  "education",
  "certificates",
  "contact",
];

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        background: "rgba(2,6,23,0.8)",
        backdropFilter: "blur(18px)",
        borderBottom: "1px solid rgba(148,163,184,0.2)",
      }}
    >
      <Toolbar sx={{ maxWidth: "lg", width: "100%", mx: "auto" }}>
        {/* Logo / Name */}
        <Typography
          variant="h6"
          onClick={() => scrollToSection("home")}
          sx={{
            flexGrow: 1,
            fontWeight: 700,
            letterSpacing: "-0.08em",
            cursor: "pointer",
          }}
        >
          HASSAN&apos;s PORTFOLIO<span style={{ color: "#0D9488" }}>.</span>
        </Typography>

        {/* Desktop nav */}
        <Box sx={{ display: { xs: "none", md: "flex" }, gap: 1 }}>
          {sections.map((section) => (
            <Button
              key={section}
              color="inherit"
              size="small"
              onClick={() => scrollToSection(section)}
              sx={{
                textTransform: "none",
                fontSize: 14,
                fontWeight: 500,
                opacity: 0.85,
                "&:hover": {
                  opacity: 1,
                  color: "primary.main",
                },
              }}
            >
              {section.charAt(0).toUpperCase() + section.slice(1)}
            </Button>
          ))}
        </Box>

        {/* Mobile button */}
        <IconButton
          edge="end"
          color="inherit"
          sx={{ display: { xs: "flex", md: "none" } }}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          <MenuIcon />
        </IconButton>

        {/* Mobile dropdown */}
        {mobileOpen && (
          <Box
            sx={{
              position: "absolute",
              top: "64px",
              right: 16,
              backgroundColor: "background.paper",
              borderRadius: 2,
              boxShadow: 8,
              px: 2,
              py: 1,
              display: { xs: "flex", md: "none" },
              flexDirection: "column",
              gap: 0.5,
              zIndex: 1200,
            }}
          >
            {sections.map((section) => (
              <Button
                key={section}
                color="inherit"
                size="small"
                onClick={() => {
                  scrollToSection(section);
                  setMobileOpen(false);
                }}
                sx={{
                  justifyContent: "flex-start",
                  textTransform: "none",
                }}
              >
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </Button>
            ))}
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
