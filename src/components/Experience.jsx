import React from "react";
import { Box, Typography, Stack, Paper } from "@mui/material";
import { motion } from "framer-motion";

const MotionPaper = motion(Paper);

const experiences = [
  {
    role: "IT Support Intern",
    company: "Sui Northern Gas Pipelines Limited (SNGPL) – IT/MIS Department",
    period: "Jul 2025 – Aug 2025",
    description:
      "Assisted in troubleshooting computer networking and IT support issues, configured systems, resolved technical problems, and collaborated with the IT team to improve workflows.",
  },
  {
    role: "Social Media Manager & Content Creator",
    company: "CrossroadX Engineering Services",
    period: "Jan 2023 – Feb 2025",
    description:
      "Managed social media accounts, created photography and videography content, edited videos, and executed content strategies that improved audience engagement and brand presence.",
  },
];

const Experience = () => {
  return (
    <Box>
      <Typography
        variant="h2"
        sx={{ fontSize: 28, mb: 2, textAlign: "center" }}
      >
        Experience &{" "}
        <Box component="span" sx={{ color: "primary.main" }}>
          Journey
        </Box>
      </Typography>

      <Stack spacing={2.5} mt={3}>
        {experiences.map((exp) => (
          <MotionPaper
            key={exp.role}
            whileHover={{ y: -3 }}
            transition={{ type: "spring", stiffness: 140 }}
            sx={{
              p: 2.5,
              borderRadius: 4,
              border: "1px solid rgba(148,163,184,0.35)",
              backgroundColor: "rgba(15,23,42,0.96)",
            }}
          >
            <Typography variant="subtitle1">{exp.role}</Typography>
            <Typography
              variant="body2"
              sx={{ color: "primary.main", mb: 0.5 }}
            >
              {exp.company} • {exp.period}
            </Typography>
            <Typography variant="body2" sx={{ color: "text.secondary" }}>
              {exp.description}
            </Typography>
          </MotionPaper>
        ))}
      </Stack>
    </Box>
  );
};

export default Experience;
