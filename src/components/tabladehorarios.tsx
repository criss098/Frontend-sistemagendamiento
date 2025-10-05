import React from 'react';
import {
  Box,
  Typography,
  Button,
  Paper,
  Alert,
} from '@mui/material';

interface TablaHorariosProps {
  fechaSeleccionada: string;
  horasDisponibles: string[];
  horasOcupadas: string[];
  onSeleccion: (fecha: string, hora: string) => void;
}

const TablaHorarios: React.FC<TablaHorariosProps> = ({
  fechaSeleccionada,
  horasDisponibles,
  horasOcupadas,
  onSeleccion,
}) => {
  const esOcupada = (hora: string) => horasOcupadas.includes(hora);

  const convertirHoraAAmPm = (hora24: string): string => {
    const [horaStr, minutos] = hora24.split(':');
    let hora = parseInt(horaStr);
    const ampm = hora >= 12 ? 'PM' : 'AM';
    if (hora === 0) hora = 12;
    else if (hora > 12) hora -= 12;
    return `${hora.toString().padStart(2, '0')}:${minutos} ${ampm}`;
  };

  const esFinDeSemana = (fechaISO: string): boolean => {
    const fecha = new Date(fechaISO);
    const dia = fecha.getDay();
    return dia === 0 || dia === 6;
  };

  if (esFinDeSemana(fechaSeleccionada)) {
    return (
      <Alert severity="warning" sx={{ my: 2 }}>
        No se pueden agendar horas los fines de semana. Por favor, selecciona un día hábil.
      </Alert>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      <Paper elevation={3} sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>
          Selecciona una hora para el {fechaSeleccionada}:
        </Typography>

        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 2,
            mt: 2,
            backgroundColor: '#6f00ffff',
          }}
        >
          {horasDisponibles.map((hora) => {
            const horaAmPm = convertirHoraAAmPm(hora);
            const ocupada = esOcupada(hora);

            return (
              <Button
                key={hora}
                variant="contained"
                color={ocupada ? 'secondary' : 'primary'}
                disabled={ocupada}
                onClick={() => !ocupada && onSeleccion(fechaSeleccionada, hora)}
                title={ocupada ? 'Hora ocupada' : `Agendar a las ${horaAmPm}`}
                sx={{
                  minWidth: '110px',
                  textTransform: 'none',
                  backgroundColor: ocupada ? '#ccc' : undefined,
                  '&:hover': {
                    backgroundColor: ocupada ? '#ccc' : 'primary.dark',
                  },
                }}
              >
                {horaAmPm}
              </Button>
            );
          })}
        </Box>
      </Paper>
    </Box>
  );
};

export default TablaHorarios;
