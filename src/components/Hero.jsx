import React from "react";
import {
  Box,
  Grid,
  Typography,
  Button,
  Stack,
  Chip,
  IconButton,
  Paper,
} from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import LaunchIcon from "@mui/icons-material/Launch";
import { motion } from "framer-motion";

const MotionBox = motion(Box);
const MotionPaper = motion(Paper);

const Hero = () => {
  return (
    <Grid
      container
      spacing={4}
      alignItems="center"
      justifyContent="space-between"
    >
      {/* Left side: Text */}
      <Grid item xs={12} md={7}>
        <MotionBox
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <Chip
            label="Software Engineer • Frontend • MERN • AI Learner"
            variant="outlined"
            sx={{
              borderColor: "primary.main",
              color: "primary.main",
              mb: 2,
              fontWeight: 500,
            }}
          />
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: 36, md: 52 },
              mb: 2,
            }}
          >
            I build modern,{" "}
            <Box component="span" sx={{ color: "primary.main" }}>
              responsive web
            </Box>{" "}
            experiences.
          </Typography>

          <Typography
            variant="body1"
            sx={{
              maxWidth: 580,
              color: "text.secondary",
              mb: 3,
            }}
          >
            I’m Hassan Mahmood, a Software Engineer and frontend / MERN stack
            developer from Peshawar. I focus on clean UI, smooth UX, and
            real-world projects using React, Next.js, and modern web tools. I’m
            also exploring AI and automation to build smarter, more efficient
            products.
          </Typography>

          <Stack direction={{ xs: "column", sm: "row" }} spacing={2} mb={3}>
            <Button
              variant="contained"
              size="large"
              endIcon={<LaunchIcon />}
              onClick={() => {
                const el = document.getElementById("projects");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              sx={{
                borderRadius: 99,
                px: 3,
              }}
            >
              View My Projects
            </Button>

            <Button
              variant="outlined"
              size="large"
              sx={{
                borderRadius: 99,
                px: 3,
                borderColor: "rgba(148,163,184,0.5)",
              }}
              onClick={() => {
                const el = document.getElementById("contact");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Let’s Work Together
            </Button>
          </Stack>

          <Stack direction="row" spacing={1} alignItems="center">
            <Typography variant="body2" sx={{ color: "text.secondary" }}>
              Connect with me
            </Typography>
            <IconButton
              size="small"
              component="a"
              href="https://github.com/Hassan2k2"
              target="_blank"
              rel="noreferrer"
            >
              <GitHubIcon fontSize="small" />
            </IconButton>
            <IconButton
              size="small"
              component="a"
              href="https://www.linkedin.com/in/hassan-mahmood2002/"
              target="_blank"
              rel="noreferrer"
            >
              <LinkedInIcon fontSize="small" />
            </IconButton>
          </Stack>
        </MotionBox>
      </Grid>

      {/* Right side: Photo card */}
      <Grid item xs={12} md={5}>
        <MotionPaper
          elevation={8}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          sx={{
            position: "relative",
            overflow: "hidden",
            borderRadius: 6,
            p: 1.5,
            background:
              "linear-gradient(135deg, rgba(13,148,136,0.25), rgba(249,115,22,0.2))",
          }}
        >
          <Box
            sx={{
              borderRadius: 5,
              overflow: "hidden",
              position: "relative",
            }}
          >
            <Box
              component="img"
              src="/me.png"
              alt="Hassan portrait"
              sx={{
                width: "100%",
                display: "block",
                objectFit: "cover",
                maxHeight: 420,
              }}
            />

            <Box
              sx={{
                position: "absolute",
                bottom: 16,
                left: 16,
                backgroundColor: "rgba(15,23,42,0.92)",
                borderRadius: 999,
                px: 2,
                py: 0.5,
                border: "1px solid rgba(148,163,184,0.4)",
              }}
            >
              <Typography variant="body2" sx={{ fontSize: 12 }}>
                Open to internships, junior roles & freelance
              </Typography>
            </Box>
          </Box>
        </MotionPaper>
      </Grid>
    </Grid>
  );
};

export default Hero;
