import { Box, Typography, useMediaQuery } from '@mui/material';
import React from 'react';

const CalendarioEmbed = () => {
  const isMobile = useMediaQuery('(max-width:768px)');

  return (
    <Box
      sx={{
        backgroundColor: 'white',
        borderRadius: '10px',
        boxShadow: '0px 6px 16px rgba(0,0,0,0.3)',
        width: isMobile ? '95vw' : '100%',
        maxWidth: isMobile ? 'none' : 1000,
        p: isMobile ? 2 : 4,
        mx: 'auto',
        my: 3,
      }}
    >
      <Typography
        variant="h6"
        align="center"
        gutterBottom
        sx={{ fontWeight: 'bold' }}
      >
        
      </Typography>
      <Box
        sx={{
          position: 'relative',
          overflow: 'hidden',
          paddingTop: '75%',
          borderRadius: '12px',
        }}
      >
        <iframe
          src="https://calendar.google.com/calendar/embed?src=contacto%40fortalezalegal.cl&ctz=America%2FSantiago"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            border: '1px solid #ccc',
            borderRadius: '12px',
          }}
          frameBorder="0"
          scrolling="no"
        ></iframe>
      </Box>
    </Box>
  );
};

export default CalendarioEmbed;
