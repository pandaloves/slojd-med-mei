"use client";

import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Button,
  Paper,
} from "@mui/material";
import Link from "next/link";
import LocalFloristIcon from "@mui/icons-material/LocalFlorist";
import BrushIcon from "@mui/icons-material/Brush";
import SchoolIcon from "@mui/icons-material/School";

const featuredProjects = [
  {
    title: "Vävda pärlplattor",
    description: "En enkel vävteknik för nybörjare",
    image: "/img/1.jpg",
    href: "/uppgift",
  },
  {
    title: "Lapptäckskudde",
    description: "Medelsvår lappsyprojekt",
    image: "/img/2.jpg",
    href: "/uppgift",
  },
  {
    title: "Upcycled shopper",
    description: "Återanvänd gamla T-tröjor",
    image: "/img/3.jpg",
    href: "/uppgift",
  },
];

export default function HomePage() {
  return (
    <Box>
      {/* Hero Section */}
      <Paper
        elevation={0}
        sx={{
          p: 6,
          mb: 6,
          textAlign: "center",
          backgroundColor: "background.paper",
          borderRadius: 2,
          backgroundImage: "linear-gradient(to right, #FAF0E6, #FFF8DC)",
        }}
      >
        <Typography
          variant="h2"
          gutterBottom
          sx={{
            color: "primary.main",
            fontFamily: "var(--font-pacifico), cursive",
          }}
        >
          Välkommen till Slöjd med Mei
        </Typography>
        <Typography variant="h5" color="text.secondary" paragraph>
          Utforska textilslöjdens värld genom kreativa projekt, pedagogiska tips
          och inspiration
        </Typography>
        <Button
          variant="contained"
          color="primary"
          size="large"
          LinkComponent={Link}
          href="/uppgift"
          sx={{ mt: 2 }}
        >
          Se alla uppgifter
        </Button>
      </Paper>

      {/* Features */}
      <Grid container spacing={4} sx={{ mb: 6 }}>
        <Grid sx={{ xs: 12, md: 4 }}>
          <Box sx={{ textAlign: "center", p: 3 }}>
            <LocalFloristIcon
              sx={{ fontSize: 60, color: "primary.main", mb: 2 }}
            />
            <Typography variant="h5" gutterBottom>
              Kreativitet
            </Typography>
            <Typography>
              Utveckla dina kreativa färdigheter genom traditionella och moderna
              slöjdtekniker
            </Typography>
          </Box>
        </Grid>
        <Grid sx={{ xs: 12, md: 4 }}>
          <Box sx={{ textAlign: "center", p: 3 }}>
            <SchoolIcon sx={{ fontSize: 60, color: "secondary.main", mb: 2 }} />
            <Typography variant="h5" gutterBottom>
              Pedagogik
            </Typography>
            <Typography>
              Lärarresurser och planeringar för slöjdundervisning i skolan
            </Typography>
          </Box>
        </Grid>
        <Grid sx={{ xs: 12, md: 4 }}>
          <Box sx={{ textAlign: "center", p: 3 }}>
            <BrushIcon sx={{ fontSize: 60, color: "primary.light", mb: 2 }} />
            <Typography variant="h5" gutterBottom>
              Inspiration
            </Typography>
            <Typography>
              Få inspiration från elevarbeten och delade projekt
            </Typography>
          </Box>
        </Grid>
      </Grid>

      {/* Featured Projects */}
      <Typography variant="h4" gutterBottom sx={{ mb: 4 }}>
        Utvalda projekt
      </Typography>
      <Grid container spacing={4}>
        {featuredProjects.map((project, index) => (
          <Grid sx={{ xs: 12, md: 4 }} key={index}>
            <Card
              sx={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                transition: "transform 0.3s",
                "&:hover": {
                  transform: "translateY(-8px)",
                },
              }}
            >
              <CardMedia
                component="img"
                image={project.image}
                alt={project.title}
                sx={{
                  height: 200,
                  objectFit: "cover",
                }}
              />
              <CardContent sx={{ flexGrow: 1 }}>
                <Typography variant="h6" gutterBottom>
                  {project.title}
                </Typography>
                <Typography paragraph color="text.secondary">
                  {project.description}
                </Typography>
                <Button
                  LinkComponent={Link}
                  href={project.href}
                  variant="outlined"
                  color="primary"
                >
                  Läs mer
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Latest Updates */}
      <Box sx={{ mt: 8 }}>
        <Typography variant="h4" gutterBottom>
          Senaste inläggen
        </Typography>
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" color="primary" gutterBottom>
            Slöjdbrev januari 2026
          </Typography>
          <Typography paragraph>
            Denna månad fokuserar vi på vävning med naturmaterial. Lär dig hur
            du skapar enkel väv med pinnar och tråd...
          </Typography>
          <Button
            LinkComponent={Link}
            href="/slojdbrev"
            variant="text"
            color="primary"
          >
            Läs hela slöjdbrevet →
          </Button>
        </Paper>
      </Box>
    </Box>
  );
}
