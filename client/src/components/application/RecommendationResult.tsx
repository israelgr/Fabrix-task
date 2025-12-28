import { Paper, Box, Typography, Button, alpha } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import RefreshIcon from '@mui/icons-material/Refresh';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import { ApplicationResult } from '../../types/application.types';
import { colors } from '../../theme/theme';

interface RecommendationResultProps {
  result: ApplicationResult;
  onReset: () => void;
}

export function RecommendationResult({ result, onReset }: RecommendationResultProps) {
  const isRecommended = result.status === 'RECOMMENDED';
  const isError = result.status === 'ERROR';

  const getConfig = () => {
    if (isError) {
      return {
        icon: <ErrorOutlineIcon sx={{ fontSize: 56 }} />,
        title: 'Analysis Error',
        subtitle: 'There was an issue analyzing your CV. Please try again.',
        color: colors.warning.main,
        bgColor: colors.warning.bg,
        borderColor: alpha(colors.warning.main, 0.3),
      };
    }
    if (isRecommended) {
      return {
        icon: <CheckCircleIcon sx={{ fontSize: 56 }} />,
        title: 'Interview Recommended!',
        subtitle: 'Congratulations! Your profile is a great match for this position.',
        color: colors.success.main,
        bgColor: colors.success.bg,
        borderColor: alpha(colors.success.main, 0.3),
      };
    }
    return {
      icon: <CancelIcon sx={{ fontSize: 56 }} />,
      title: 'Not Recommended',
      subtitle: 'Your profile doesn\'t match the requirements at this time.',
      color: colors.error.main,
      bgColor: colors.error.bg,
      borderColor: alpha(colors.error.main, 0.3),
    };
  };

  const config = getConfig();

  return (
    <Paper
      elevation={0}
      sx={{
        p: 4,
        textAlign: 'center',
        backgroundColor: config.bgColor,
        border: `2px solid ${config.borderColor}`,
        borderRadius: 3,
        animation: 'slideUp 0.5s ease-out',
        '@keyframes slideUp': {
          from: {
            opacity: 0,
            transform: 'translateY(20px)',
          },
          to: {
            opacity: 1,
            transform: 'translateY(0)',
          },
        },
      }}
    >
      {/* Icon with animation */}
      <Box
        sx={{
          width: 88,
          height: 88,
          borderRadius: '50%',
          backgroundColor: 'white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          mx: 'auto',
          mb: 3,
          color: config.color,
          boxShadow: `0 8px 24px ${alpha(config.color, 0.25)}`,
          animation: isRecommended ? 'bounce 0.6s ease-out 0.3s' : 'none',
          '@keyframes bounce': {
            '0%, 100%': { transform: 'scale(1)' },
            '50%': { transform: 'scale(1.1)' },
          },
        }}
      >
        {config.icon}
      </Box>

      <Typography
        variant="h5"
        fontWeight={700}
        sx={{ color: config.color, mb: 1 }}
      >
        {config.title}
      </Typography>

      <Typography
        variant="body1"
        color="text.secondary"
        sx={{ mb: 3, maxWidth: 300, mx: 'auto' }}
      >
        {config.subtitle}
      </Typography>

      {/* AI Analysis Card */}
      {result.recommendation?.explanation && (
        <Box
          sx={{
            textAlign: 'left',
            backgroundColor: 'white',
            p: 3,
            borderRadius: 2,
            mb: 3,
            border: `1px solid ${colors.grey[200]}`,
          }}
        >
          <Box display="flex" alignItems="center" gap={1} sx={{ mb: 1.5 }}>
            <AutoAwesomeIcon sx={{ fontSize: 18, color: 'primary.main' }} />
            <Typography variant="subtitle2" fontWeight={600} color="primary.main">
              AI Analysis
            </Typography>
          </Box>
          <Typography variant="body2" color="text.secondary" lineHeight={1.7}>
            {result.recommendation.explanation}
          </Typography>
        </Box>
      )}

      <Button
        variant="outlined"
        startIcon={<RefreshIcon />}
        onClick={onReset}
        sx={{
          borderColor: colors.grey[300],
          color: colors.grey[700],
          '&:hover': {
            borderColor: colors.grey[400],
            backgroundColor: 'white',
          },
        }}
      >
        Apply for Another Position
      </Button>
    </Paper>
  );
}
