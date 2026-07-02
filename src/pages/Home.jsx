import { useState } from 'react';
import {
  Box, Container, Typography, Button, Grid, Chip, Stack,
} from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useNavigate } from 'react-router-dom';
import ProjectCard from '../components/ProjectCard';
import { projects } from '../data/projects';

const categories = ['All', 'Full Restoration', 'Engine & Suspension', 'Off-Road Build', 'Ground-Up Build', 'Performance Build', 'Restomod'];

export default function Home() {
  const [activeCategory, setActiveCategory] = useState('All');
  const navigate = useNavigate();

  const filtered = (activeCategory === 'All'
    ? projects
    : projects.filter((p) => p.category === activeCategory)).slice(0, 4);

  return (
    <Box>
      {/* Hero */}
      <Box
        sx={{
          minHeight: '90vh',
          display: 'flex',
          alignItems: 'center',
          position: 'relative',
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: '-20%',
            right: '-10%',
            width: '60%',
            height: '120%',
            background: 'radial-gradient(ellipse, rgba(91,155,213,0.08) 0%, transparent 70%)',
            pointerEvents: 'none',
          },
          '&::after': {
            content: '""',
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: 1,
            background: 'linear-gradient(90deg, transparent, rgba(91,155,213,0.2), transparent)',
          },
        }}
      >
        {/* Subtle grid overlay */}
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `
              linear-gradient(rgba(91,155,213,0.03) 1px, transparent 1px),
              linear-gradient(90deg, rgba(91,155,213,0.03) 1px, transparent 1px)
            `,
            backgroundSize: '64px 64px',
            pointerEvents: 'none',
          }}
        />

        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1, px: { xs: 3, md: 6 } }}>
          <Box
            sx={{
              maxWidth: 760,
              animation: 'heroFade 0.8s ease both',
              '@keyframes heroFade': {
                from: { opacity: 0, transform: 'translateY(32px)' },
                to: { opacity: 1, transform: 'translateY(0)' },
              },
            }}
          >
            <Typography
              variant="overline"
              sx={{
                color: 'primary.main',
                mb: 3,
                display: 'block',
                animation: 'heroFade 0.6s ease both',
              }}
            >
              Mechanical Engineer & Restoration Specialist
            </Typography>

            <Typography
              variant="h1"
              sx={{
                mb: 4,
                animation: 'heroFade 0.7s ease both',
                animationDelay: '80ms',
                background: 'linear-gradient(135deg, #E6EDF3 0%, #84B9E8 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Bringing Classic Machines Back to Life
            </Typography>

            <Typography
              variant="body1"
              color="text.secondary"
              sx={{
                mb: 6,
                maxWidth: 580,
                fontSize: '1.125rem',
                lineHeight: 1.75,
                animation: 'heroFade 0.7s ease both',
                animationDelay: '160ms',
              }}
            >
              Precision mechanical engineering meets old-school craftsmanship. From frame-off
              restorations to high-performance builds — every project is a testament to what
              these machines were built to be.
            </Typography>

            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              gap={2}
              sx={{
                animation: 'heroFade 0.7s ease both',
                animationDelay: '240ms',
              }}
            >
              <Button
                variant="contained"
                size="large"
                endIcon={<ArrowForwardIcon />}
                onClick={() => {
                  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                View Projects
              </Button>
              <Button
                variant="outlined"
                size="large"
                onClick={() => navigate('/contact')}
              >
                Get In Touch
              </Button>
            </Stack>

            {/* Stats row */}
            <Stack
              direction="row"
              gap={6}
              sx={{
                mt: 10,
                pt: 6,
                borderTop: '1px solid rgba(91,155,213,0.12)',
                animation: 'heroFade 0.7s ease both',
                animationDelay: '320ms',
              }}
            >
              {[
                { value: '12+', label: 'Projects Completed' },
                { value: '8', label: 'Years Experience' },
                { value: '100%', label: 'Hands-On Work' },
              ].map(({ value, label }) => (
                <Box key={label}>
                  <Typography variant="h2" color="primary.light" sx={{ lineHeight: 1 }}>
                    {value}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                    {label}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </Box>
        </Container>
      </Box>

      {/* Projects */}
      <Box
        id="projects"
        sx={{ py: { xs: 10, md: 16 } }}
      >
        <Container maxWidth="lg" sx={{ px: { xs: 3, md: 6 } }}>
          <Box sx={{ mb: 8 }}>
            <Typography variant="overline" color="primary.main" display="block" sx={{ mb: 2 }}>
              Portfolio
            </Typography>
            <Typography variant="h2" sx={{ mb: 3 }}>
              Featured Projects
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 520, fontSize: '1.0625rem', lineHeight: 1.75 }}>
              A selection of restoration and engineering work spanning classic American muscle,
              Japanese imports, and British off-roaders.
            </Typography>
          </Box>

          {/* Filter chips */}
          <Stack direction="row" flexWrap="wrap" gap={1.5} sx={{ mb: 8 }}>
            {categories.map((cat) => (
              <Chip
                key={cat}
                label={cat}
                onClick={() => setActiveCategory(cat)}
                sx={{
                  cursor: 'pointer',
                  background: activeCategory === cat
                    ? 'rgba(91,155,213,0.2)'
                    : 'rgba(255,255,255,0.04)',
                  color: activeCategory === cat ? 'primary.light' : 'text.secondary',
                  border: `1px solid ${activeCategory === cat ? 'rgba(91,155,213,0.4)' : 'rgba(255,255,255,0.08)'}`,
                  '&:hover': { background: 'rgba(91,155,213,0.12)' },
                  transition: 'all 0.2s',
                }}
              />
            ))}
          </Stack>

          <Grid container spacing={4}>
            {filtered.map((project, i) => (
              <Grid item xs={12} sm={6} key={project.id}>
                <ProjectCard project={project} index={i} />
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </Box>
  );
}
