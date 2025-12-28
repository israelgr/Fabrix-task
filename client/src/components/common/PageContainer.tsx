import { ReactNode } from 'react';
import { Container, Typography, Box, alpha } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import WorkOutlineIcon from '@mui/icons-material/WorkOutline';
import { useNavigate } from 'react-router-dom';
import { ThemeToggle } from './ThemeToggle';
import { getColors, accentColors } from '../../theme/theme';

interface PageContainerProps {
  title?: string;
  subtitle?: string;
  children: ReactNode;
  showHero?: boolean;
}

export function PageContainer({ title, subtitle, children, showHero = false }: PageContainerProps) {
  const navigate = useNavigate();
  const theme = useTheme();
  const colors = getColors(theme.palette.mode);

  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: 'background.default',
        position: 'relative',
        overflow: 'hidden',
        // Floating gradient orbs
        '&::before': {
          content: '""',
          position: 'fixed',
          top: '20%',
          left: '-10%',
          width: 500,
          height: 500,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${alpha(colors.primary.main, 0.08)} 0%, transparent 70%)`,
          pointerEvents: 'none',
          zIndex: 0,
        },
        '&::after': {
          content: '""',
          position: 'fixed',
          bottom: '10%',
          right: '-5%',
          width: 400,
          height: 400,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${alpha(colors.secondary.main, 0.06)} 0%, transparent 70%)`,
          pointerEvents: 'none',
          zIndex: 0,
        },
      }}
    >
      {/* Header */}
      <Box
        sx={{
          // Animated gradient background
          background: `linear-gradient(-45deg,
            ${colors.primary.main},
            ${colors.secondary.main},
            ${accentColors.violet},
            ${accentColors.cyan})`,
          backgroundSize: '400% 400%',
          animation: 'gradientShift 15s ease infinite',
          '@keyframes gradientShift': {
            '0%': { backgroundPosition: '0% 50%' },
            '50%': { backgroundPosition: '100% 50%' },
            '100%': { backgroundPosition: '0% 50%' },
          },
          color: 'white',
          position: 'relative',
          overflow: 'hidden',
          zIndex: 1,
        }}
      >
        {/* Background pattern */}
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            opacity: 0.1,
            backgroundImage: `radial-gradient(circle at 25% 25%, white 2px, transparent 2px),
                              radial-gradient(circle at 75% 75%, white 2px, transparent 2px)`,
            backgroundSize: '60px 60px',
          }}
        />

        <Container maxWidth="lg" sx={{ position: 'relative' }}>
          {/* Nav bar */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              py: 2,
            }}
          >
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1.5,
                cursor: 'pointer',
                transition: 'opacity 0.2s',
                '&:hover': { opacity: 0.9 },
              }}
              onClick={() => navigate('/jobs')}
            >
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: 2,
                  backgroundColor: alpha('#fff', 0.15),
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <WorkOutlineIcon sx={{ fontSize: 24 }} />
              </Box>
              <Typography variant="h6" fontWeight={700}>
                JobPortal
              </Typography>
            </Box>

            {/* Theme toggle */}
            <ThemeToggle />
          </Box>

          {/* Hero section */}
          {showHero && title && (
            <Box sx={{ py: { xs: 4, md: 6 }, textAlign: 'center' }}>
              <Typography
                variant="h3"
                component="h1"
                fontWeight={800}
                sx={{
                  mb: 2,
                  fontSize: { xs: '2rem', md: '3rem' },
                  letterSpacing: '-0.02em',
                  // Floating animation
                  animation: 'float 6s ease-in-out infinite',
                  '@keyframes float': {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-10px)' },
                  },
                }}
              >
                {title}
              </Typography>
              {subtitle && (
                <Typography
                  variant="h6"
                  sx={{
                    opacity: 0.9,
                    fontWeight: 400,
                    maxWidth: 600,
                    mx: 'auto',
                    lineHeight: 1.6,
                  }}
                >
                  {subtitle}
                </Typography>
              )}
            </Box>
          )}

          {/* Simple header for non-hero pages */}
          {!showHero && <Box sx={{ pb: 2 }} />}
        </Container>
      </Box>

      {/* Content */}
      <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 }, position: 'relative', zIndex: 1 }}>
        {!showHero && title && (
          <Typography
            variant="h4"
            component="h1"
            fontWeight={700}
            sx={{ mb: 3 }}
          >
            {title}
          </Typography>
        )}
        {children}
      </Container>
    </Box>
  );
}
