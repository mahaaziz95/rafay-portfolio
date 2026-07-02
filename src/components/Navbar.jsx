import { useState } from 'react';
import {
  AppBar, Toolbar, Typography, Button, Box, IconButton, Drawer,
  List, ListItem, ListItemButton, ListItemText, useScrollTrigger,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import { useNavigate, useLocation } from 'react-router-dom';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const scrolled = useScrollTrigger({ disableHysteresis: true, threshold: 40 });

  const handleNav = (path) => {
    navigate(path);
    setDrawerOpen(false);
  };

  return (
    <>
      <AppBar
        position="fixed"
        sx={{
          transition: 'background 0.3s ease',
          background: scrolled
            ? 'rgba(13,17,23,0.92)'
            : 'rgba(13,17,23,0.6)',
        }}
      >
        <Toolbar sx={{ maxWidth: 1200, width: '100%', mx: 'auto', px: { xs: 2, md: 4 } }}>
          <Typography
            variant="h4"
            component="div"
            onClick={() => handleNav('/')}
            sx={{
              flexGrow: 1,
              cursor: 'pointer',
              fontWeight: 700,
              fontSize: '1.25rem',
              letterSpacing: '-0.02em',
              color: 'primary.light',
              '&:hover': { color: 'primary.main' },
              transition: 'color 0.2s',
            }}
          >
            Rafay<Box component="span" sx={{ color: 'text.secondary', fontWeight: 400 }}>.dev</Box>
          </Typography>

          {/* Desktop nav */}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 0.5 }}>
            {navLinks.map(({ label, path }) => (
              <Button
                key={path}
                onClick={() => handleNav(path)}
                sx={{
                  color: location.pathname === path ? 'primary.light' : 'text.secondary',
                  fontWeight: location.pathname === path ? 600 : 400,
                  position: 'relative',
                  '&::after': {
                    content: '""',
                    position: 'absolute',
                    bottom: 6,
                    left: '50%',
                    transform: location.pathname === path ? 'translateX(-50%) scaleX(1)' : 'translateX(-50%) scaleX(0)',
                    width: '60%',
                    height: 2,
                    borderRadius: 1,
                    background: 'linear-gradient(90deg, #5B9BD5, #84B9E8)',
                    transition: 'transform 0.2s ease',
                  },
                  '&:hover': { color: 'primary.light', background: 'transparent' },
                  '&:hover::after': { transform: 'translateX(-50%) scaleX(1)' },
                }}
              >
                {label}
              </Button>
            ))}
          </Box>

          {/* Mobile menu */}
          <IconButton
            sx={{ display: { md: 'none' }, color: 'text.primary' }}
            onClick={() => setDrawerOpen(true)}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{ sx: { width: 260, background: '#0D1117', borderLeft: '1px solid rgba(91,155,213,0.15)' } }}
      >
        <Box sx={{ p: 2, display: 'flex', justifyContent: 'flex-end' }}>
          <IconButton onClick={() => setDrawerOpen(false)} sx={{ color: 'text.secondary' }}>
            <CloseIcon />
          </IconButton>
        </Box>
        <List sx={{ px: 2 }}>
          {navLinks.map(({ label, path }) => (
            <ListItem key={path} disablePadding sx={{ mb: 1 }}>
              <ListItemButton
                onClick={() => handleNav(path)}
                sx={{
                  borderRadius: 2,
                  background: location.pathname === path ? 'rgba(91,155,213,0.1)' : 'transparent',
                  '&:hover': { background: 'rgba(91,155,213,0.08)' },
                }}
              >
                <ListItemText
                  primary={label}
                  primaryTypographyProps={{
                    color: location.pathname === path ? 'primary.light' : 'text.secondary',
                    fontWeight: location.pathname === path ? 600 : 400,
                  }}
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Drawer>

      {/* Toolbar offset */}
      <Toolbar />
    </>
  );
}
