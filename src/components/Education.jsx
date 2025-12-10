import React, { useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Stack,
  Card,
  CardMedia,
  Dialog,
  DialogContent,
  IconButton,
} from "@mui/material";
import { motion } from "framer-motion";
import CloseIcon from "@mui/icons-material/Close";

const MotionPaper = motion(Paper);
const MotionCard = motion(Card);

const Education = () => {
  const [open, setOpen] = useState(false);

  const degree = {
    title: "Bachelor of Science in Software Engineering",
    place: "IMSciences, Peshawar",
    year: "2021 – 2025",
    image: "/education/degree.jpg", 
  };

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <Box sx={{ mt: 12 }}>
      {/* Heading */}
      <Typography
        variant="h2"
        sx={{ fontSize: 28, mb: 2, textAlign: "center" }}
      >
        Education{" "}
        <Box component="span" sx={{ color: "primary.main" }}>
          & Academics
        </Box>
      </Typography>

      <Typography
        variant="body1"
        sx={{
          textAlign: "center",
          color: "text.secondary",
          maxWidth: 520,
          mx: "auto",
          mb: 4,
        }}
      >
        My academic background and degree in Software Engineering that shaped my
        technical journey.
      </Typography>

      {/* Main container: text + degree card */}
      <MotionPaper
        whileHover={{ y: -2 }}
        transition={{ type: "spring", stiffness: 120 }}
        sx={{
          maxWidth: 1150,
          mx: "auto",
          borderRadius: 4,
          border: "1px solid rgba(148,163,184,0.35)",
          backgroundColor: "rgba(15,23,42,0.95)",
          p: { xs: 2.5, md: 3 },
        }}
      >
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={3}
          alignItems={{ xs: "flex-start", md: "center" }}
          justifyContent="space-between"
        >
          {/* Left: Education text */}
          <Box sx={{ flex: 1 }}>
            <Typography variant="subtitle1" sx={{ mb: 1.5 }}>
              Formal Education
            </Typography>

            <Typography
              variant="body1"
              sx={{ color: "text.secondary", lineHeight: 1.5 }}
            >
              <strong style={{ color: "#fff" }}>
                {degree.title}
              </strong>{" "}
              — {degree.place} ({degree.year})
            </Typography>

            <Typography
              variant="body2"
              sx={{ color: "text.secondary", mt: 1.5 }}
            >
              This degree provided me with a strong foundation in software
              engineering principles, programming, web development, and
              problem-solving, which I now apply to real-world projects and
              modern web applications.
            </Typography>
          </Box>

          {/* Right: Degree image card */}
          <Box
            sx={{
              flexShrink: 0,
              display: "flex",
              justifyContent: { xs: "flex-start", md: "flex-end" },
              width: { xs: "100%", sm: "auto" },
            }}
          >
            <MotionCard
              whileHover={{ y: -4, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 150 }}
              onClick={handleOpen}
              sx={{
                width: 220,
                borderRadius: 3,
                backgroundColor: "rgba(15,23,42,1)",
                border: "1px solid rgba(148,163,184,0.35)",
                cursor: "pointer",
                overflow: "hidden",
              }}
            >
              <CardMedia
                component="img"
                image={degree.image}
                alt={degree.title}
                sx={{
                  height: 140,
                  objectFit: "cover",
                  borderBottom: "1px solid rgba(148,163,184,0.35)",
                }}
              />
              <Box sx={{ p: 1.5 }}>
                <Typography
                  variant="body2"
                  sx={{ fontWeight: 500, mb: 0.5, color: "#e5e7eb" }}
                >
                  Degree Certificate
                </Typography>
                <Typography
                  variant="caption"
                  sx={{ color: "text.secondary", fontSize: 11 }}
                >
                  Click to view full certificate
                </Typography>
              </Box>
            </MotionCard>
          </Box>
        </Stack>
      </MotionPaper>

      {/* Modal / Dialog for full degree image */}
      <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
        <DialogContent
          sx={{
            position: "relative",
            backgroundColor: "rgba(15,23,42,0.98)",
          }}
        >
          <IconButton
            onClick={handleClose}
            sx={{ position: "absolute", top: 8, right: 8, zIndex: 10 }}
          >
            <CloseIcon />
          </IconButton>

          <Box>
            <Typography
              variant="subtitle1"
              sx={{ mb: 1.5, color: "#e5e7eb" }}
            >
              {degree.title} — {degree.place}
            </Typography>
            <Box
              component="img"
              src={degree.image}
              alt={degree.title}
              sx={{
                width: "100%",
                maxHeight: "80vh",
                objectFit: "contain",
                borderRadius: 2,
                border: "1px solid rgba(148,163,184,0.35)",
              }}
            />
          </Box>
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default Education;
