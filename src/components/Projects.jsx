import React, { useState } from "react";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  Chip,
  Stack,
  CardMedia,
  Dialog,
  DialogContent,
  IconButton,
} from "@mui/material";
import LaunchIcon from "@mui/icons-material/Launch";
import GitHubIcon from "@mui/icons-material/GitHub";
import CloseIcon from "@mui/icons-material/Close";
import { motion } from "framer-motion";

const MotionCard = motion(Card);

const projects = [
  {
    title: "Kanban Board – MERN",
    description:
      "A modern Kanban board built with the MERN stack. Drag & drop tasks, update statuses and manage workflow easily.",
    image: "/projects/kanban-board.jpg",
    stack: ["React", "Node", "Express", "MongoDB", "MUI"],
    liveUrl: "https://kanban-board-sepia-ten.vercel.app/",
    repoUrl: "https://github.com/Hassan2k2/Kanban-Board-React-",
  },
  {
    title: "Clothify – E-commerce Website",
    description:
      "A responsive online store with product pages, categories, and amazing UI for streetwear clothing.",
    image: "/projects/clothify.png",
    stack: ["React", "Javascript", "MUI", "Tailwind CSS"],
    liveUrl: "https://clothify-jet.vercel.app/",
    repoUrl: "https://github.com/Hassan2k2/Clothify-e-commerce-react-website",
  },
  {
    title: "Grocery Shop Web App",
    description:
      "Simple and clean e-commerce UI for grocery shopping with product layout and cart structure.",
    image: "/projects/grocery-shop.jpg",
    stack: ["React", "CSS"],
    liveUrl: "#",
    repoUrl: "https://github.com/Hassan2k2/Grocery-shop-app",
  },
  {
    title: "Scoot – Multi-Page Website",
    description:
      "Full responsive multi-page website converted from a Figma design using HTML, CSS and Bootstrap.",
    image: "/projects/scoot-website.png",
    stack: ["HTML", "CSS", "Bootstrap"],
    liveUrl: "https://scoot-tau.vercel.app/",
    repoUrl: "https://github.com/Hassan2k2/Scoot-Website",
  },
  {
    title: "Noble Finance – Corporate Multi-Page Website",
    description:
      "A professional, static multi-page website for a finance and consulting brand. Designed with Bootstrap, modern UI, and fully responsive layouts.",
    image: "/projects/Noble-Finances.jpg",
    stack: ["HTML", "CSS", "Bootstrap"],
    liveUrl: "#",
    repoUrl: "https://github.com/Hassan2k2/Noble-Finances.git",
  },
  {
    title: "NFT Landing Page",
    description:
      "A clean and aesthetic NFT landing page conversion from a Figma design.",
    image: "/projects/nft-landing.jpg",
    stack: ["HTML", "CSS"],
    liveUrl: "#",
    repoUrl: "https://github.com/Hassan2k2/NFT-landing-page-website-sample",
  },
];

const Projects = () => {
  const [open, setOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const handleOpen = (project) => {
    setSelectedProject(project);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedProject(null);
  };

  return (
    <Box>
      {/* Heading */}
      <Typography
        variant="h2"
        sx={{ fontSize: 28, mb: 2, textAlign: "center" }}
      >
        Selected{" "}
        <Box component="span" sx={{ color: "primary.main" }}>
          Projects
        </Box>
      </Typography>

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
        Real work from my GitHub — all responsive, production-quality projects
        developed using modern stacks.
      </Typography>

      {/* Grid */}
      <Grid container spacing={3} justifyContent="center">
        {projects.map((project) => (
          <Grid
            item
            xs={12}
            sm={6}
            md={4}
            key={project.title}
            sx={{ display: "flex", justifyContent: "center" }}
          >
            <MotionCard
              whileHover={{ y: -6, scale: 1.01 }}
              transition={{ type: "spring", stiffness: 150 }}
              sx={{
                width: "100%",
                maxWidth: 340, // FIXED WIDTH CARD SIZE
                height: 460, // FIXED HEIGHT FOR ALL CARDS
                borderRadius: 4,
                backgroundColor: "rgba(15,23,42,0.95)",
                border: "1px solid rgba(148,163,184,0.35)",
                display: "flex",
                flexDirection: "column",
                overflow: "hidden",
              }}
            >
              {/* Project Screenshot (click to open modal) */}
              {project.image && (
                <CardMedia
                  component="img"
                  image={project.image}
                  alt={project.title}
                  onClick={() => handleOpen(project)}
                  sx={{
                    height: 160,
                    objectFit: "cover",
                    borderBottom: "1px solid rgba(148,163,184,0.35)",
                    cursor: "pointer",
                  }}
                />
              )}

              {/* Text */}
              <CardContent sx={{ flexGrow: 1 }}>
                <Typography variant="h6" sx={{ mb: 1 }}>
                  {project.title}
                </Typography>

                <Typography
                  variant="body2"
                  sx={{ color: "text.secondary", mb: 2, lineHeight: 1.4 }}
                >
                  {project.description}
                </Typography>

                <Stack direction="row" flexWrap="wrap" gap={1}>
                  {project.stack.map((tech) => (
                    <Chip
                      key={tech}
                      label={tech}
                      size="small"
                      sx={{
                        backgroundColor: "rgba(15,23,42,0.9)",
                        border: "1px solid rgba(148,163,184,0.4)",
                        color: "text.secondary",
                      }}
                    />
                  ))}
                </Stack>
              </CardContent>

              {/* Buttons */}
              <CardActions sx={{ px: 2, pb: 2, gap: 1 }}>
                <Button
                  size="small"
                  endIcon={<LaunchIcon />}
                  href={project.liveUrl !== "#" ? project.liveUrl : undefined}
                  target="_blank"
                  rel="noreferrer"
                  disabled={project.liveUrl === "#"}
                >
                  Live
                </Button>

                <Button
                  size="small"
                  startIcon={<GitHubIcon />}
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Code
                </Button>
              </CardActions>
            </MotionCard>
          </Grid>
        ))}
      </Grid>

      {/* Modal for full UI image */}
      <Dialog open={open} onClose={handleClose} maxWidth="lg" fullWidth>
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

          {selectedProject && (
            <Box>
              <Typography
                variant="subtitle1"
                sx={{ mb: 1.5, color: "#e5e7eb" }}
              >
                {selectedProject.title}
              </Typography>
              <Box
                component="img"
                src={selectedProject.image}
                alt={selectedProject.title}
                sx={{
                  width: "100%",
                  maxHeight: "80vh",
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

export default Projects;
