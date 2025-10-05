// src/components/LogoCorner.tsx
import React from 'react';
import Box from '@mui/material/Box';
import logo from '../assets/logo transpartente.png';

const LogoCorner: React.FC = () => {
  return (
    <Box
      sx={{
        position: 'absolute',
        top: '15px',
        right: '20px',
        zIndex: 10,
      }}
    >
      
    </Box>
  );
};

export default LogoCorner;
