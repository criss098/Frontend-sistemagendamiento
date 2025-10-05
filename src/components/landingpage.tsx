import React from 'react';
import Button from '@mui/material/Button';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import logo from '../assets/logo transpartente.png'; // Asegúrate de que la ruta sea correcta

interface LandingPageProps {
  onGoogleLogin: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onGoogleLogin }) => {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        background: 'linear-gradient(135deg, #0A1733 60%, #b29a50 100%)',
        padding: '2rem',
        textAlign: 'center',
      }}
    >
      {/* Logo */}
      <Box sx={{ mb: 3 }}>
        <img
          src={logo}
          alt="Fortaleza Legal Logo"
          style={{
            width: '180px',
            height: 'auto',
            filter: 'drop-shadow(2px 4px 6px rgba(0,0,0,0.5))',
          }}
        />
      </Box>

      {/* Título */}
      <Typography variant="h3" sx={{ color: '#ffffff', fontWeight: 'bold', mb: 1 }}>
        Fortaleza Legal
      </Typography>

      {/* Subtítulo */}
      <Typography variant="h6" sx={{ color: '#f1e7c6', mb: 4 }}>
        Acompáñanos a agendar tu primera consulta presionando el botón.
      </Typography>

      {/* Botón */}
      <Button
        variant="contained"
        startIcon={<CalendarTodayIcon />}
        sx={{
          backgroundColor: '#b29a50',
          color: '#0A1733',
          fontWeight: 'bold',
          padding: '0.8rem 2rem',
          borderRadius: '12px',
          boxShadow: '0px 4px 12px rgba(0,0,0,0.4)',
          '&:hover': {
            backgroundColor: '#a48c40',
          },
        }}
        onClick={onGoogleLogin}
      >
        Agendar Consulta
      </Button>
    </Box>
  );
};

export default LandingPage;
