import { Paper, Box, Typography, LinearProgress, CircularProgress, alpha, IconButton } from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import CloseIcon from '@mui/icons-material/Close';
import { UploadState } from '../../types/application.types';
import { colors } from '../../theme/theme';

interface ApplicationStatusProps {
  state: UploadState;
  onDismiss?: () => void;
}

export function ApplicationStatus({ state, onDismiss }: ApplicationStatusProps) {
  if (state.status === 'idle') return null;

  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        mt: 3,
        border: `1px solid ${colors.grey[200]}`,
        borderRadius: 3,
        animation: 'fadeIn 0.3s ease-out',
        '@keyframes fadeIn': {
          from: { opacity: 0, transform: 'translateY(10px)' },
          to: { opacity: 1, transform: 'translateY(0)' },
        },
      }}
    >
      {state.status === 'uploading' && (
        <Box>
          <Box display="flex" alignItems="center" gap={1.5} mb={2}>
            <Box
              sx={{
                width: 40,
                height: 40,
                borderRadius: 2,
                backgroundColor: alpha(colors.primary.main, 0.1),
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <CloudUploadIcon sx={{ color: 'primary.main', fontSize: 22 }} />
            </Box>
            <Box flex={1}>
              <Typography variant="body1" fontWeight={600}>
                Uploading your CV
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {state.progress}% complete
              </Typography>
            </Box>
          </Box>
          <LinearProgress
            variant="determinate"
            value={state.progress}
            sx={{
              height: 8,
              borderRadius: 4,
              backgroundColor: colors.grey[100],
            }}
          />
        </Box>
      )}

      {state.status === 'processing' && (
        <Box display="flex" alignItems="center" gap={2}>
          <Box
            sx={{
              width: 48,
              height: 48,
              borderRadius: 2,
              background: `linear-gradient(135deg, ${alpha(colors.primary.main, 0.1)} 0%, ${alpha(colors.secondary.main, 0.1)} 100%)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
            }}
          >
            <AutoAwesomeIcon
              sx={{
                color: 'primary.main',
                fontSize: 24,
                animation: 'pulse 1.5s ease-in-out infinite',
                '@keyframes pulse': {
                  '0%, 100%': { opacity: 1 },
                  '50%': { opacity: 0.5 },
                },
              }}
            />
            <CircularProgress
              size={48}
              thickness={2}
              sx={{
                position: 'absolute',
                color: 'primary.main',
              }}
            />
          </Box>
          <Box>
            <Typography variant="body1" fontWeight={600}>
              AI is analyzing your CV
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Matching your skills with job requirements...
            </Typography>
          </Box>
        </Box>
      )}

      {state.status === 'error' && (
        <Box display="flex" alignItems="center" gap={2}>
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: 2,
              backgroundColor: colors.error.bg,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ErrorOutlineIcon sx={{ color: 'error.main', fontSize: 22 }} />
          </Box>
          <Box flex={1}>
            <Typography variant="body1" fontWeight={600} color="error.main">
              Submission Failed
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {state.message}
            </Typography>
          </Box>
          {onDismiss && (
            <IconButton
              size="small"
              onClick={onDismiss}
              aria-label="dismiss error"
              sx={{ color: 'text.secondary' }}
            >
              <CloseIcon fontSize="small" />
            </IconButton>
          )}
        </Box>
      )}
    </Paper>
  );
}
