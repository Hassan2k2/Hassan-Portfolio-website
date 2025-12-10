import React from "react";
import { Box, Typography } from "@mui/material";

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        borderTop: "1px solid rgba(148,163,184,0.2)",
        mt: 8,
        py: 2,
        textAlign: "center",
        backgroundColor: "rgba(2,6,23,0.95)",
      }}
    >
      <Typography variant="body2" sx={{ color: "text.secondary" }}>
        © {new Date().getFullYear()} Hassan. Built with React.
      </Typography>
    </Box>
  );
};

export default Footer;
