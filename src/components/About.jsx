import React from "react";
import { Box, Typography, Grid, Paper } from "@mui/material";
import { motion } from "framer-motion";

const MotionPaper = motion(Paper);

const About = () => {
  return (
    <Grid container spacing={4}>
      <Grid item xs={12}>
        <Typography
          variant="h2"
          sx={{ fontSize: 28, mb: 2, textAlign: "center" }}
        >
          About{" "}
          <Box component="span" sx={{ color: "primary.main" }}>
            Me
          </Box>
        </Typography>
      </Grid>

      <Grid item xs={12} md={6}>
        <Typography variant="body1" sx={{ color: "text.secondary", mb: 2 }}>
          I am Hassan Mahmood, a Software Engineer based in Peshawar, Pakistan,
          with hands-on experience in frontend web development, MERN stack,
          computer networking, and IT support. I enjoy building responsive,
          user-friendly web applications and turning ideas into functional
          products.
        </Typography>

        <Typography variant="body1" sx={{ color: "text.secondary", mb: 2 }}>
          I have worked with technologies like React, Next.js, TypeScript,
          Bootstrap, Tailwind, Firebase, and modern tooling such as Git and VS
          Code. I also bring a creative side from my background in photography,
          videography, and content creation, which helps me design interfaces
          that not only work well but also look good.
        </Typography>

        <Typography variant="body1" sx={{ color: "text.secondary" }}>
          Right now, I am focused on improving my frontend and MERN skills while
          learning AI, automation, and data-driven development. I am always
          open to internships, junior roles, and real-world projects where I can
          grow, collaborate, and add value.
        </Typography>
      </Grid>

      <Grid item xs={12} md={6}>
        <MotionPaper
          whileHover={{ y: -4 }}
          transition={{ type: "spring", stiffness: 120 }}
          sx={{
            p: 3,
            borderRadius: 4,
            border: "1px solid rgba(148,163,184,0.3)",
            background:
              "radial-gradient(circle at top, rgba(15,23,42,0.9), rgba(15,23,42,0.95))",
          }}
        >
          <Typography
            variant="subtitle2"
            sx={{
              textTransform: "uppercase",
              color: "primary.main",
              mb: 1,
              letterSpacing: "0.08em",
            }}
          >
            Quick facts
          </Typography>

          <Typography variant="body2" sx={{ color: "text.secondary", mb: 1.5 }}>
            • Role: Software Engineer, Frontend Developer, MERN Stack Developer
            <br />
            • Location: Peshawar, Pakistan
            <br />
            • Current Focus: Web development, MERN stack, AI & automation
            <br />
            • Education: BS Software Engineering – IMSciences Peshawar
            <br />
            • Training: Frontend Web Development – IEC, multiple Cisco
            certifications
          </Typography>

          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            I combine technical skills with creative thinking, teamwork, and
            fast learning. Whether it’s a static landing page, full-stack app,
            or content for social media, I aim to deliver clean, reliable work
            that aligns with real user needs.
          </Typography>
        </MotionPaper>
      </Grid>
    </Grid>
  );
};

export default About;
