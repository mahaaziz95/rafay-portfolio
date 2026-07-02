import {
  Box, Container, Typography, Grid, LinearProgress, Stack, Chip, Paper,
} from '@mui/material';
import EngineeringIcon from '@mui/icons-material/Engineering';
import SpeedIcon from '@mui/icons-material/Speed';
import HandymanIcon from '@mui/icons-material/Handyman';
import SettingsIcon from '@mui/icons-material/Settings';

const skills = [
  { name: 'Engine Rebuilding & Tuning', level: 95 },
  { name: 'Suspension & Chassis Engineering', level: 88 },
  { name: 'Bodywork & Panel Fabrication', level: 80 },
  { name: 'Electrical Systems & Wiring', level: 75 },
  { name: 'Welding (MIG / TIG)', level: 85 },
  { name: 'Drivetrain & Transmission', level: 90 },
  { name: 'ECU Tuning & Dyno', level: 78 },
  { name: 'Paint & Surface Finishing', level: 70 },
];

const tools = [
  'Snap-on Diagnostic Suite', 'MoTeC M150 ECU', 'DynaPack Dyno', 'MIG / TIG Welder',
  'Chassis Jig', 'Alignment Rig', 'Lathe & Mill', 'Paint Booth',
  'Hydraulic Press', 'Oscilloscope', 'SolidWorks', 'AutoCAD',
];

const disciplines = [
  { icon: <EngineeringIcon />, title: 'Mechanical Engineering', desc: 'Structural analysis, load calculations, and precision fitment across every build.' },
  { icon: <SpeedIcon />, title: 'Performance Tuning', desc: 'Data-driven power gains through ECU calibration, airflow optimization, and dyno validation.' },
  { icon: <HandymanIcon />, title: 'Restoration', desc: 'Period-correct, numbers-matching restorations with an obsessive eye for historical accuracy.' },
  { icon: <SettingsIcon />, title: 'Custom Fabrication', desc: 'One-off brackets, manifolds, roll cages, and subframes built in-house from raw steel.' },
];

export default function About() {
  return (
    <Box sx={{ py: { xs: 10, md: 16 } }}>
      <Container maxWidth="lg" sx={{ px: { xs: 3, md: 6 } }}>

        {/* Header */}
        <Box
          sx={{
            mb: 12,
            animation: 'fadeUp 0.6s ease both',
            '@keyframes fadeUp': {
              from: { opacity: 0, transform: 'translateY(24px)' },
              to: { opacity: 1, transform: 'translateY(0)' },
            },
          }}
        >
          <Typography variant="overline" color="primary.main" display="block" sx={{ mb: 2 }}>
            About Me
          </Typography>
          <Typography variant="h2" sx={{ mb: 4, maxWidth: 600 }}>
            Engineer by training,<br />mechanic by passion
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 640, fontSize: '1.0625rem', lineHeight: 1.75 }}>
            I'm Rafay — a mechanical engineer with over 8 years of hands-on experience in automotive
            restoration and performance engineering. My work sits at the intersection of engineering
            precision and old-school craftsmanship. I don't outsource. Every weld, every tune, every
            panel gap is done in my shop, by hand.
          </Typography>
        </Box>

        {/* Disciplines */}
        <Box sx={{ mb: 14, animation: 'fadeUp 0.6s ease 100ms both' }}>
          <Typography variant="h3" sx={{ mb: 5 }}>What I Do</Typography>
          <Grid container spacing={4}>
            {disciplines.map(({ icon, title, desc }) => (
              <Grid item xs={12} sm={6} key={title}>
                <Paper
                  sx={{
                    p: 4,
                    height: '100%',
                    background: 'rgba(91,155,213,0.04)',
                    border: '1px solid rgba(91,155,213,0.12)',
                    borderRadius: 3,
                    transition: 'border-color 0.2s, background 0.2s',
                    '&:hover': {
                      borderColor: 'rgba(91,155,213,0.3)',
                      background: 'rgba(91,155,213,0.07)',
                    },
                  }}
                >
                  <Box sx={{ color: 'primary.main', mb: 2, display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    {icon}
                    <Typography variant="h4" component="h3">{title}</Typography>
                  </Box>
                  <Typography variant="body2" color="text.secondary">
                    {desc}
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Skills */}
        <Box sx={{ mb: 14, animation: 'fadeUp 0.6s ease 200ms both' }}>
          <Typography variant="h3" sx={{ mb: 6 }}>Technical Skills</Typography>
          <Grid container spacing={5}>
            {skills.map(({ name, level }) => (
              <Grid item xs={12} sm={6} key={name}>
                <Box sx={{ mb: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <Typography variant="body2" color="text.primary" fontWeight={500}>
                    {name}
                  </Typography>
                  <Typography variant="caption" color="primary.light" fontWeight={600}>
                    {level}%
                  </Typography>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={level}
                  sx={{
                    height: 6,
                    borderRadius: 3,
                    background: 'rgba(91,155,213,0.1)',
                    '& .MuiLinearProgress-bar': {
                      borderRadius: 3,
                      background: 'linear-gradient(90deg, #3A7BBF, #84B9E8)',
                    },
                  }}
                />
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Tools */}
        <Box sx={{ animation: 'fadeUp 0.6s ease 300ms both' }}>
          <Typography variant="h3" sx={{ mb: 4 }}>Equipment & Software</Typography>
          <Stack direction="row" flexWrap="wrap" gap={1.5}>
            {tools.map((tool) => (
              <Chip
                key={tool}
                label={tool}
                sx={{
                  background: 'rgba(91,155,213,0.07)',
                  color: 'text.secondary',
                  border: '1px solid rgba(91,155,213,0.15)',
                  fontSize: '0.8125rem',
                  fontWeight: 500,
                  '&:hover': { background: 'rgba(91,155,213,0.12)', color: 'primary.light' },
                  transition: 'all 0.2s',
                }}
              />
            ))}
          </Stack>
        </Box>

      </Container>
    </Box>
  );
}
