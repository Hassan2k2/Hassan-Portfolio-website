import React from "react";
import { Box, Container } from "@mui/material";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Skills from "./components/Skills.jsx";
import Projects from "./components/Projects.jsx";
import Experience from "./components/Experience.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import Certificates from "./components/Certificates.jsx";
import Education from "./components/Education.jsx";



function App() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "radial-gradient(circle at top left, #0f172a 0, #020617 40%, #020617 100%)",
        color: "text.primary",
      }}
    >
      <Navbar />
      <Container
        maxWidth="lg"
        sx={{
          pt: { xs: 10, md: 14 },
          pb: 6,
        }}
      >
        <Box id="home">
          <Hero />
        </Box>

        <Box id="about" sx={{ mt: 12 }}>
          <About />
        </Box>

        <Box id="skills" sx={{ mt: 12 }}>
          <Skills />
        </Box>

        <Box id="projects" sx={{ mt: 12 }}>
          <Projects />
        </Box>

        <Box id="experience" sx={{ mt: 12 }}>
          <Experience />
        </Box>

        <Box id="education" sx={{ mt: 12 }}>
          <Education />
        </Box>


        <Box id="certificates" sx={{ mt: 12 }}>
          <Certificates />
        </Box>

        <Box id="contact" sx={{ mt: 12 }}>
          <Contact />
        </Box>


      </Container>

      <Footer />
    </Box>
  );
}

export default App;
