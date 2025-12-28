import { Paper, Typography, Box, Chip, alpha } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import BusinessOutlinedIcon from '@mui/icons-material/BusinessOutlined';
import WorkOutlineIcon from '@mui/icons-material/WorkOutline';
import { Job } from '../../types/job.types';
import { getColors, gradients } from '../../theme/theme';

interface JobDetailsProps {
  job: Job;
}

export function JobDetails({ job }: JobDetailsProps) {
  const theme = useTheme();
  const colors = getColors(theme.palette.mode);

  return (
    <Paper
      elevation={0}
      sx={{
        p: 4,
        border: `1px solid ${colors.grey[200]}`,
        borderRadius: 3,
        animation: 'fadeIn 0.4s ease-out',
        '@keyframes fadeIn': {
          from: { opacity: 0, transform: 'translateY(10px)' },
          to: { opacity: 1, transform: 'translateY(0)' },
        },
      }}
    >
      {/* Header Section */}
      <Box sx={{ mb: 4 }}>
        <Box
          sx={{
            width: 56,
            height: 56,
            borderRadius: 2,
            background: gradients.cosmic,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            mb: 2,
          }}
        >
          <WorkOutlineIcon sx={{ color: 'white', fontSize: 28 }} />
        </Box>

        <Typography
          variant="h4"
          component="h1"
          fontWeight={800}
          sx={{
            mb: 2,
            background: gradients.primary,
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          {job.title}
        </Typography>

        {/* Meta chips */}
        <Box display="flex" flexWrap="wrap" gap={1}>
          <Chip
            icon={<LocationOnOutlinedIcon sx={{ fontSize: 16 }} />}
            label={job.location}
            size="small"
            sx={{
              backgroundColor: alpha(colors.primary.main, 0.08),
              color: colors.primary.main,
              fontWeight: 500,
              '& .MuiChip-icon': { color: colors.primary.main },
            }}
          />
          <Chip
            icon={<BusinessOutlinedIcon sx={{ fontSize: 16 }} />}
            label={job.department}
            size="small"
            sx={{
              backgroundColor: alpha(colors.secondary.main, 0.08),
              color: colors.secondary.main,
              fontWeight: 500,
              '& .MuiChip-icon': { color: colors.secondary.main },
            }}
          />
        </Box>
      </Box>

      {/* Description Section */}
      <Box sx={{ mb: 4 }}>
        <Typography
          variant="subtitle1"
          fontWeight={700}
          color="text.primary"
          sx={{ mb: 2 }}
        >
          About the Role
        </Typography>
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{
            whiteSpace: 'pre-line',
            lineHeight: 1.8,
          }}
        >
          {job.description}
        </Typography>
      </Box>

      {/* Requirements Section */}
      <Box>
        <Typography
          variant="subtitle1"
          fontWeight={700}
          color="text.primary"
          sx={{ mb: 2 }}
        >
          Requirements
        </Typography>

        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: 1.5,
          }}
        >
          {job.requirements.map((requirement, index) => (
            <Box
              key={index}
              sx={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 1.5,
                p: 2,
                borderRadius: 2,
                backgroundColor: colors.grey[50],
                transition: 'all 0.2s ease',
                '&:hover': {
                  backgroundColor: alpha(colors.primary.main, 0.05),
                  transform: 'translateX(4px)',
                },
              }}
            >
              <CheckCircleIcon
                sx={{
                  fontSize: 20,
                  color: colors.success.main,
                  flexShrink: 0,
                  mt: 0.25,
                }}
              />
              <Typography
                variant="body2"
                color="text.primary"
                sx={{ lineHeight: 1.6 }}
              >
                {requirement}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </Paper>
  );
}
