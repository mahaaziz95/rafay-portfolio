import {
  Box, Container, Typography, Grid, Paper, TextField, Button,
  Stack, Link,
} from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import SendIcon from '@mui/icons-material/Send';

// Placeholder contact info — user will fill in later
const contactDetails = [
  {
    icon: <EmailIcon />,
    label: 'Email',
    value: 'your@email.com',
    href: 'mailto:your@email.com',
  },
  {
    icon: <PhoneIcon />,
    label: 'Phone',
    value: '+1 (000) 000-0000',
    href: 'tel:+10000000000',
  },
  {
    icon: <LocationOnIcon />,
    label: 'Location',
    value: 'Your City, Country',
    href: null,
  },
];

export default function Contact() {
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
            Contact
          </Typography>
          <Typography variant="h2" sx={{ mb: 4 }}>
            Let's Talk
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 480, fontSize: '1.0625rem', lineHeight: 1.75 }}>
            Have a project in mind, a car that needs work, or just want to talk shop?
            Reach out — I'm always happy to discuss what's possible.
          </Typography>
        </Box>

        <Grid container spacing={6}>
          {/* Contact info */}
          <Grid item xs={12} md={5}>
            <Box sx={{ animation: 'fadeUp 0.6s ease 100ms both' }}>
              <Stack spacing={3} sx={{ mb: 6 }}>
                {contactDetails.map(({ icon, label, value, href }) => (
                  <Paper
                    key={label}
                    sx={{
                      p: 2.5,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 2,
                      background: 'rgba(91,155,213,0.04)',
                      border: '1px solid rgba(91,155,213,0.12)',
                      borderRadius: 3,
                    }}
                  >
                    <Box
                      sx={{
                        width: 44,
                        height: 44,
                        borderRadius: 2,
                        background: 'rgba(91,155,213,0.12)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'primary.light',
                        flexShrink: 0,
                      }}
                    >
                      {icon}
                    </Box>
                    <Box>
                      <Typography variant="caption" color="text.secondary" display="block">
                        {label}
                      </Typography>
                      {href ? (
                        <Link
                          href={href}
                          underline="hover"
                          sx={{ color: 'text.primary', fontWeight: 500, fontSize: '0.9375rem' }}
                        >
                          {value}
                        </Link>
                      ) : (
                        <Typography variant="body2" color="text.primary" fontWeight={500}>
                          {value}
                        </Typography>
                      )}
                    </Box>
                  </Paper>
                ))}
              </Stack>

              {/* Availability note */}
              <Paper
                sx={{
                  p: 3,
                  background: 'rgba(91,155,213,0.06)',
                  border: '1px solid rgba(91,155,213,0.18)',
                  borderRadius: 3,
                  borderLeft: '3px solid',
                  borderLeftColor: 'primary.main',
                }}
              >
                <Typography variant="body2" color="text.secondary" lineHeight={1.7}>
                  <Box component="span" sx={{ color: 'primary.light', fontWeight: 600 }}>
                    Currently accepting new projects.
                  </Box>{' '}
                  Typical response time is within 24 hours.
                  For urgent enquiries, please call directly.
                </Typography>
              </Paper>
            </Box>
          </Grid>

          {/* Contact form */}
          <Grid item xs={12} md={7}>
            <Paper
              component="form"
              onSubmit={(e) => e.preventDefault()}
              sx={{
                p: { xs: 4, md: 5 },
                background: '#161B22',
                border: '1px solid rgba(91,155,213,0.12)',
                borderRadius: 3,
                animation: 'fadeUp 0.6s ease 200ms both',
              }}
            >
              <Typography variant="h3" sx={{ mb: 3 }}>Send a Message</Typography>

              <Stack spacing={3}>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <TextField fullWidth label="First Name" variant="outlined" />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField fullWidth label="Last Name" variant="outlined" />
                  </Grid>
                </Grid>

                <TextField fullWidth label="Email Address" type="email" variant="outlined" />
                <TextField fullWidth label="Subject" variant="outlined" />
                <TextField
                  fullWidth
                  label="Message"
                  multiline
                  rows={5}
                  variant="outlined"
                  placeholder="Tell me about your project..."
                />

                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  endIcon={<SendIcon />}
                  sx={{ alignSelf: 'flex-start' }}
                >
                  Send Message
                </Button>
              </Stack>
            </Paper>
          </Grid>
        </Grid>

      </Container>
    </Box>
  );
}
