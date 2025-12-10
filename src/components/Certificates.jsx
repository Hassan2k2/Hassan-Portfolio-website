import React, { useState } from "react";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Paper,
  Dialog,
  DialogContent,
  IconButton,
} from "@mui/material";
import { motion } from "framer-motion";
import CloseIcon from "@mui/icons-material/Close";

const MotionCard = motion(Card);
const MotionPaper = motion(Paper);

// Update image paths to match your actual file names in /public/certificates
const certificates = [
  {
    title: "Cisco CyberOps Associate",
    issuer: "Cisco Networking Academy",
    year: "2024",
    image: "/certificates/cisco-2.PNG",
  },
  {
    title: "IT Essentials",
    issuer: "Cisco Networking Academy",
    year: "2023",
    image: "/certificates/cisco-1.PNG",
  },
  {
    title: "Basics of Machine Learning",
    issuer: "Cambridge International Qualifications",
    year: "2024",
    image: "/certificates/ML.jpg",
  },
  {
    title: "Frontend Web Development",
    issuer: "Institute of Emerging Careers (IEC)",
    year: "2025",
    image: "/certificates/IEC.jpg",
  },
  {
    title: "Principles of Software Engineering",
    issuer: "Institute of Emerging Careers (IEC)",
    year: "2025",
    image: "/certificates/iec1.jpg",
  },
  {
    title: "Introduction to Web Development",
    issuer: "Institute of Emerging Careers (IEC)",
    year: "2025",
    image: "/certificates/iec2.PNG",
  },
  {
    title: "Introduction to UX and Project Management",
    issuer: "Institute of Emerging Careers (IEC)",
    year: "2025",
    image: "/certificates/iec3.PNG",
  },
  {
    title: "Personal Website",
    issuer: "Institute of Emerging Careers (IEC)",
    year: "2025",
    image: "/certificates/iec4.PNG",
  },
];

const Certificates = () => {
  const [open, setOpen] = useState(false);
  const [selectedCert, setSelectedCert] = useState(null);

  const handleOpen = (cert) => {
    setSelectedCert(cert);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedCert(null);
  };

  return (
    <Box sx={{ mt: 12 }}>
      {/* Heading */}
      <Typography
        variant="h2"
        sx={{ fontSize: 28, mb: 2, textAlign: "center" }}
      >
        Certifications{" "}
        <Box component="span" sx={{ color: "primary.main" }}>
          & Training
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
        A snapshot of my certified learning in networking, machine learning, and
        frontend development.
      </Typography>

      {/* Card container with soft background */}
      <MotionPaper
        whileHover={{ y: -2 }}
        transition={{ type: "spring", stiffness: 120 }}
        sx={{
          maxWidth: 1150,
          mx: "auto",
          borderRadius: 4,
          border: "1px solid rgba(148,163,184,0.35)",
          backgroundColor: "rgba(15,23,42,0.9)",
          p: { xs: 2, md: 3 },
        }}
      >
        <Grid container spacing={2} justifyContent="center">
          {certificates.map((cert) => (
            <Grid
              item
              xs={12}
              sm={6}
              md={3}
              key={cert.title}
              sx={{ display: "flex", justifyContent: "center" }}
            >
              <MotionCard
                whileHover={{ y: -4, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 150 }}
                onClick={() => handleOpen(cert)}
                sx={{
                  width: "100%",
                  maxWidth: 240,      // fixed width
                  height: 260,        // fixed height
                  borderRadius: 2,
                  backgroundColor: "rgba(15,23,42,1)",
                  border: "1px solid rgba(148,163,184,0.35)",
                  cursor: "pointer",
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <CardMedia
                  component="img"
                  image={cert.image}
                  alt={cert.title}
                  sx={{
                    height: 150,
                    objectFit: "cover",
                    borderBottom: "1px solid rgba(148,163,184,0.35)",
                  }}
                />
                <CardContent
                  sx={{
                    flexGrow: 1,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                  }}
                >
                  <Typography
                    variant="body1"
                    sx={{ fontWeight: 500, mb: 0.5 }}
                  >
                    {cert.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ color: "text.secondary", fontSize: 12 }}
                  >
                    {cert.issuer}
                  </Typography>
                  {cert.year && (
                    <Typography
                      variant="body2"
                      sx={{ color: "text.secondary", fontSize: 12, mt: 0.5 }}
                    >
                      {cert.year}
                    </Typography>
                  )}
                </CardContent>
              </MotionCard>
            </Grid>
          ))}
        </Grid>
      </MotionPaper>

      {/* Modal / Dialog for full image view */}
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

          {selectedCert && (
            <Box>
              <Typography
                variant="subtitle1"
                sx={{ mb: 1.5, color: "#e5e7eb" }}
              >
                {selectedCert.title}
              </Typography>
              <Box
                component="img"
                src={selectedCert.image}
                alt={selectedCert.title}
                sx={{
                  width: "100%",
                  maxHeight: "70vh",
                  objectFit: "contain",
                  borderRadius: 2,
                  border: "1px solid rgba(148,163,184,0.35)",
                }}
              />
            </Box>
          )}
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default Certificates;
