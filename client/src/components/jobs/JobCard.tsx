import { Card, CardContent, CardActionArea, Typography, Chip, Box, alpha } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { useNavigate } from 'react-router-dom';
import WorkOutlineIcon from '@mui/icons-material/WorkOutline';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { Job } from '../../types/job.types';
import { getColors, cardGradients, chipColors } from '../../theme/theme';

interface JobCardProps {
  job: Job;
  index?: number;
}

export function JobCard({ job, index = 0 }: JobCardProps) {
  const navigate = useNavigate();
  const theme = useTheme();
  const colors = getColors(theme.palette.mode);
  const mode = theme.palette.mode;

  // Rotate through gradient colors based on index
  const gradient = cardGradients[index % cardGradients.length];

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        overflow: 'hidden',
        animation: `fadeInUp 0.5s ease-out ${index * 0.1}s both`,
        '@keyframes fadeInUp': {
          from: {
            opacity: 0,
            transform: 'translateY(20px)',
          },
          to: {
            opacity: 1,
            transform: 'translateY(0)',
          },
        },
        // Colorful gradient top border
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 4,
          background: gradient,
          zIndex: 1,
        },
        // Enhanced hover with color glow
        '&:hover': {
          transform: 'translateY(-8px)',
          boxShadow: `0 20px 40px ${alpha(colors.primary.main, 0.15)},
                      0 0 0 2px ${alpha(colors.primary.main, 0.1)}`,
        },
      }}
    >
      <CardActionArea
        onClick={() => navigate(`/jobs/${job.id}`)}
        sx={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'stretch',
        }}
      >
        <CardContent
          sx={{
            flexGrow: 1,
            p: 4,
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {/* Header with animated icon */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 2,
              mb: 2.5,
            }}
          >
            <Box
              sx={{
                width: 56,
                height: 56,
                borderRadius: 3,
                background: gradient,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                // Subtle pulse animation
                animation: 'pulse 3s ease-in-out infinite',
                '@keyframes pulse': {
                  '0%, 100%': { transform: 'scale(1)' },
                  '50%': { transform: 'scale(1.05)' },
                },
              }}
            >
              <WorkOutlineIcon sx={{ color: 'white', fontSize: 28 }} />
            </Box>
            <Typography
              variant="h5"
              component="h2"
              sx={{
                fontWeight: 700,
                lineHeight: 1.3,
                flex: 1,
              }}
            >
              {job.title}
            </Typography>
          </Box>

          {/* Description - more lines visible */}
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              display: '-webkit-box',
              WebkitLineClamp: 4,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              mb: 3,
              flexGrow: 1,
              lineHeight: 1.7,
              fontSize: '0.95rem',
            }}
          >
            {job.description}
          </Typography>

          {/* Colorful requirement chips */}
          <Box display="flex" gap={1} flexWrap="wrap" mb={2.5}>
            {job.requirements.slice(0, 4).map((req, idx) => {
              const chipColor = chipColors[idx % chipColors.length];
              return (
                <Chip
                  key={idx}
                  label={req.length > 25 ? `${req.substring(0, 25)}...` : req}
                  size="small"
                  sx={{
                    backgroundColor: chipColor.bg(mode),
                    color: chipColor.text(mode),
                    fontWeight: 600,
                    fontSize: '0.8rem',
                    height: 30,
                    '& .MuiChip-label': {
                      px: 1.5,
                    },
                  }}
                />
              );
            })}
            {job.requirements.length > 4 && (
              <Chip
                label={`+${job.requirements.length - 4}`}
                size="small"
                sx={{
                  backgroundColor: colors.grey[100],
                  color: colors.grey[600],
                  fontWeight: 600,
                  fontSize: '0.8rem',
                  height: 30,
                }}
              />
            )}
          </Box>

          {/* View details link */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 0.5,
              color: 'primary.main',
              fontWeight: 600,
              fontSize: '0.9rem',
              mt: 'auto',
              '& .arrow': {
                transition: 'transform 0.2s ease-in-out',
              },
              '&:hover .arrow': {
                transform: 'translateX(4px)',
              },
            }}
          >
            View Details
            <ArrowForwardIcon className="arrow" sx={{ fontSize: 20 }} />
          </Box>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
