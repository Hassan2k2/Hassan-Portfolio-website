import React from "react";
import {
  Box,
  Typography,
  Grid,
  TextField,
  Button,
  Paper,
} from "@mui/material";
import { motion } from "framer-motion";

const MotionPaper = motion(Paper);

const Contact = () => {
  return (
    <Box>
      <Typography variant="h2" sx={{ fontSize: 28, mb: 2 }}>
        Let’s{" "}
        <Box component="span" sx={{ color: "primary.main" }}>
          Connect
        </Box>
      </Typography>

      <Typography
        variant="body1"
        sx={{ color: "text.secondary", maxWidth: 520, mb: 4 }}
      >
        Have an opportunity, internship, or project idea? Reach out and let’s
        discuss how we can build something great together.
      </Typography>

      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <MotionPaper
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            sx={{
              p: 3,
              borderRadius: 4,
              border: "1px solid rgba(148,163,184,0.35)",
              backgroundColor: "rgba(15,23,42,0.96)",
            }}
          >
            <form
              onSubmit={(e) => {
                e.preventDefault();
                // Later you can integrate EmailJS, a backend API, etc.
                alert("For now, please contact me via email or LinkedIn.");
              }}
            >
              <TextField
                fullWidth
                label="Name"
                variant="outlined"
                margin="normal"
              />
              <TextField
                fullWidth
                label="Email"
                type="email"
                variant="outlined"
                margin="normal"
              />
              <TextField
                fullWidth
                label="Message"
                variant="outlined"
                margin="normal"
                multiline
                rows={4}
              />
              <Button
                type="submit"
                variant="contained"
                sx={{ mt: 2, borderRadius: 999 }}
                fullWidth
              >
                Send Message
              </Button>
            </form>
          </MotionPaper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Box sx={{ height: "100%", display: "flex", flexDirection: "column", gap: 1 }}>
            <Typography variant="subtitle1">Email</Typography>
            <Typography variant="body2" sx={{ color: "text.secondary", mb: 2 }}>
              <a
                href="hassanmehmod2002@gmail.com"
                style={{ color: "inherit", textDecoration: "none" }}
              >
                Hassan's Email
              </a>
            </Typography>

            <Typography variant="subtitle1">LinkedIn</Typography>
            <Typography variant="body2" sx={{ color: "text.secondary", mb: 2 }}>
              <a
                href="https://www.linkedin.com/in/hassan-mahmood2002/"
                target="_blank"
                rel="noreferrer"
                style={{ color: "inherit", textDecoration: "none" }}
              >
                Hassan's LinkedIn
              </a>
            </Typography>

            <Typography variant="subtitle1">GitHub</Typography>
            <Typography variant="body2" sx={{ color: "text.secondary" }}>
              <a
                href="https://github.com/Hassan2k2"
                target="_blank"
                rel="noreferrer"
                style={{ color: "inherit", textDecoration: "none" }}
              >
                Hassan's Github
              </a>
            </Typography>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Contact;
