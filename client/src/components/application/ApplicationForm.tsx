import { useState, useCallback } from 'react';
import { Paper, Typography, TextField, Button, Box, CircularProgress, alpha, Chip } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import SendIcon from '@mui/icons-material/Send';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import { FileUpload } from '../common/FileUpload';
import { validateEmail, validateCVFile } from '../../utils/validation';
import { ApplicationPayload } from '../../types/application.types';
import { getColors, gradients } from '../../theme/theme';

interface ApplicationFormProps {
  jobId: string;
  onSubmit: (payload: ApplicationPayload) => Promise<void>;
  isSubmitting: boolean;
  disabled?: boolean;
}

export function ApplicationForm({ jobId, onSubmit, isSubmitting, disabled }: ApplicationFormProps) {
  const theme = useTheme();
  const colors = getColors(theme.palette.mode);

  const [email, setEmail] = useState('');
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<{ email?: string; cv?: string }>({});

  const validate = useCallback(() => {
    const emailError = validateEmail(email);
    const cvError = validateCVFile(cvFile);

    setErrors({
      email: emailError || undefined,
      cv: cvError || undefined,
    });

    return !emailError && !cvError;
  }, [email, cvFile]);

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();

      if (!validate()) return;
      if (!cvFile) return;

      await onSubmit({ jobId, email, cvFile });
    },
    [validate, cvFile, jobId, email, onSubmit]
  );

  const isDisabled = disabled || isSubmitting;

  return (
    <Paper
      elevation={0}
      sx={{
        p: 4,
        border: `1px solid ${colors.grey[200]}`,
        borderRadius: 3,
        position: 'sticky',
        top: 24,
      }}
    >
      {/* Header */}
      <Box sx={{ mb: 3 }}>
        <Box display="flex" alignItems="center" gap={1} mb={1}>
          <Typography variant="h6" fontWeight={700}>
            Apply Now
          </Typography>
          <Chip
            icon={<AutoAwesomeIcon sx={{ fontSize: 14 }} />}
            label="AI Screening"
            size="small"
            sx={{
              backgroundColor: alpha(colors.primary.main, 0.1),
              color: 'primary.main',
              fontWeight: 600,
              fontSize: '0.7rem',
              height: 24,
            }}
          />
        </Box>
        <Typography variant="body2" color="text.secondary">
          Get instant AI-powered feedback on your application
        </Typography>
      </Box>

      <Box component="form" onSubmit={handleSubmit}>
        {/* Email Field */}
        <Box sx={{ mb: 3 }}>
          <Typography
            variant="body2"
            fontWeight={600}
            color="text.primary"
            sx={{ mb: 1, display: 'flex', alignItems: 'center', gap: 0.5 }}
          >
            <EmailOutlinedIcon sx={{ fontSize: 16 }} />
            Email Address
          </Typography>
          <TextField
            fullWidth
            placeholder="you@example.com"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={!!errors.email}
            helperText={errors.email}
            disabled={isDisabled}
            size="medium"
          />
        </Box>

        {/* CV Upload */}
        <Box sx={{ mb: 4 }}>
          <Typography
            variant="body2"
            fontWeight={600}
            color="text.primary"
            sx={{ mb: 1 }}
          >
            Your CV
          </Typography>
          <FileUpload
            accept=".txt"
            onChange={setCvFile}
            error={errors.cv}
            disabled={isDisabled}
          />
        </Box>

        {/* Submit Button */}
        <Button
          type="submit"
          variant="contained"
          size="large"
          fullWidth
          disabled={isDisabled}
          startIcon={
            isSubmitting ? (
              <CircularProgress size={20} color="inherit" />
            ) : (
              <SendIcon />
            )
          }
          sx={{
            py: 1.5,
            fontSize: '1rem',
            background: gradients.primary,
            '&:hover': {
              background: gradients.cosmic,
            },
            '&:disabled': {
              background: colors.grey[300],
            },
          }}
        >
          {isSubmitting ? 'Submitting...' : 'Submit Application'}
        </Button>
      </Box>
    </Paper>
  );
}
