import { IconButton, Tooltip, alpha } from '@mui/material';
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import { useThemeContext } from '../../context/ThemeContext';

export function ThemeToggle() {
  const { mode, toggleTheme } = useThemeContext();

  return (
    <Tooltip title={`Switch to ${mode === 'light' ? 'dark' : 'light'} mode`}>
      <IconButton
        onClick={toggleTheme}
        sx={{
          backgroundColor: alpha('#fff', 0.15),
          color: 'white',
          width: 44,
          height: 44,
          transition: 'all 0.3s ease',
          '&:hover': {
            backgroundColor: alpha('#fff', 0.25),
            transform: 'rotate(180deg)',
          },
        }}
      >
        {mode === 'light' ? <DarkModeIcon /> : <LightModeIcon />}
      </IconButton>
    </Tooltip>
  );
}
