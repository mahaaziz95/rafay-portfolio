import {
  Card, CardContent, Box, Typography, Chip, Stack,
} from '@mui/material';
import BuildIcon from '@mui/icons-material/Build';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import AutorenewIcon from '@mui/icons-material/Autorenew';

export default function ProjectCard({ project, index }) {
  const { title, category, year, description, tags, status } = project;

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        animation: 'fadeUp 0.5s ease both',
        animationDelay: `${index * 80}ms`,
        '@keyframes fadeUp': {
          from: { opacity: 0, transform: 'translateY(24px)' },
          to: { opacity: 1, transform: 'translateY(0)' },
        },
      }}
    >
      {/* Card image placeholder */}
      <Box
        sx={{
          height: 180,
          background: 'linear-gradient(135deg, rgba(91,155,213,0.12) 0%, rgba(58,123,191,0.2) 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderBottom: '1px solid rgba(91,155,213,0.1)',
          position: 'relative',
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(ellipse at 30% 50%, rgba(91,155,213,0.12) 0%, transparent 70%)',
          },
        }}
      >
        <BuildIcon sx={{ fontSize: 48, color: 'rgba(91,155,213,0.35)' }} />
        <Box
          sx={{
            position: 'absolute',
            top: 12,
            right: 12,
          }}
        >
          <Chip
            icon={status === 'Completed'
              ? <CheckCircleIcon sx={{ fontSize: '14px !important' }} />
              : <AutorenewIcon sx={{ fontSize: '14px !important' }} />}
            label={status}
            size="small"
            sx={{
              background: status === 'Completed'
                ? 'rgba(34,197,94,0.12)'
                : 'rgba(251,191,36,0.12)',
              color: status === 'Completed' ? '#4ade80' : '#fbbf24',
              border: `1px solid ${status === 'Completed' ? 'rgba(34,197,94,0.25)' : 'rgba(251,191,36,0.25)'}`,
              '& .MuiChip-icon': {
                color: 'inherit',
              },
            }}
          />
        </Box>
      </Box>

      <CardContent sx={{ p: 3, flexGrow: 1, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
        <Box>
          <Typography variant="overline" color="primary.main" display="block" sx={{ mb: 0.5 }}>
            {category} · {year}
          </Typography>
          <Typography variant="h3" component="h3" color="text.primary">
            {title}
          </Typography>
        </Box>

        <Typography variant="body2" color="text.secondary" sx={{ flexGrow: 1 }}>
          {description}
        </Typography>

        <Stack direction="row" flexWrap="wrap" gap={0.75} sx={{ mt: 'auto', pt: 1 }}>
          {tags.map((tag) => (
            <Chip
              key={tag}
              label={tag}
              size="small"
              sx={{
                background: 'rgba(91,155,213,0.08)',
                color: 'primary.light',
                border: '1px solid rgba(91,155,213,0.18)',
                fontSize: '0.7rem',
              }}
            />
          ))}
        </Stack>
      </CardContent>
    </Card>
  );
}
