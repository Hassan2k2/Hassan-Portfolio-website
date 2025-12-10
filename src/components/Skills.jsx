import React from "react";
import { Box, Typography, Chip, Paper, Stack } from "@mui/material";
import { motion } from "framer-motion";

const MotionPaper = motion(Paper);

const skillGroups = [
  {
    title: "Frontend & Web",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React.js",
      "Next.js",
      "Bootstrap",
      "Tailwind CSS",
      "TypeScript",
      "Responsive UI",
    ],
  },
  {
    title: "MERN & Backend",
    skills: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST APIs",
      "Firebase Auth",
      "Firebase Firestore",
    ],
  },
  {
    title: "Programming & Tech",
    skills: [
      "Python",
      "Data Analysis (Basics)",
      "Machine Learning (Basics)",
      "Computer Networking",
      "Git & GitHub",
      "VS Code",
    ],
  },
  {
    title: "Creative & Content",
    skills: [
      "Photography",
      "Videography",
      "Video Editing",
      "Content Creation",
      "Social Media Management",
    ],
  },
  {
    title: "AI & Automation",
    skills: [
      "Make.com",
      "Zapier",
      "Automation Basics",
      "Prompt Engineering",
      "Continuous Learning",
    ],
  },
];

const Skills = () => {
  return (
    <Box>
      {/* Heading */}
      <Typography
        variant="h2"
        sx={{ fontSize: 28, mb: 2, textAlign: "center" }}
      >
        Skills &{" "}
        <Box component="span" sx={{ color: "primary.main" }}>
          Tools
        </Box>
      </Typography>

      {/* Subtext */}
      <Typography
        variant="body1"
        sx={{
          color: "text.secondary",
          maxWidth: 520,
          mb: 4,
          textAlign: "center",
          mx: "auto",
        }}
      >
        A blend of frontend, MERN stack, creative and automation skills that I
        use to build modern digital experiences.
      </Typography>

      {/* Pill row cards */}
      <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
        {skillGroups.map((group) => (
          <MotionPaper
            key={group.title}
            whileHover={{ y: -4, scale: 1.01 }}
            transition={{ type: "spring", stiffness: 140 }}
            sx={{
              // fixed pill size + centered
              maxWidth: 1150,
              width: "100%",
              mx: "auto",
              minHeight: 140,
              borderRadius: 999,
              border: "1px solid rgba(148,163,184,0.35)",
              backgroundColor: "rgba(15,23,42,0.95)",
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              alignItems: { xs: "flex-start", md: "center" },
              justifyContent: "space-between",
              px: { xs: 2.5, md: 4 },
              py: { xs: 2, md: 2.5 },
              gap: 2,
            }}
          >
            {/* Left: Title */}
            <Typography
              variant="subtitle1"
              sx={{
                fontSize: 18,
                flexShrink: 0,
              }}
            >
              {group.title}
            </Typography>

            {/* Right: Chips */}
            <Stack
              direction="row"
              flexWrap="wrap"
              gap={1}
              sx={{ width: "100%" }}
            >
              {group.skills.map((skill) => (
                <Chip
                  key={skill}
                  label={skill}
                  size="small"
                  sx={{
                    backgroundColor: "rgba(15,23,42,0.9)",
                    border: "1px solid rgba(148,163,184,0.4)",
                    color: "text.secondary",
                    borderRadius: 999,
                    px: 0.5,
                  }}
                />
              ))}
            </Stack>
          </MotionPaper>
        ))}
      </Box>
    </Box>
  );
};

export default Skills;
