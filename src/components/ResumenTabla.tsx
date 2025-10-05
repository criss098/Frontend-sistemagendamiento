import React, { useState } from 'react';
import { 
  Box, Typography, Card, CardContent, Button,
  Table, TableBody, TableCell, TableRow, TableHead, Paper
} from '@mui/material';
import TablaHorarios from './tabladehorarios';

interface ResumenData {
  fecha: string;
  hora: string;
  horasOcupadas: string[];
}

const Reserva: React.FC = () => {
  const [step, setStep] = useState<'seleccion' | 'resumen'>('seleccion');
  const [resumen, setResumen] = useState<ResumenData | null>(null);

  // Ejemplo de datos. Estos normalmente vienen de tu backend:
  const fechaSeleccionada = "2025-08-01";
  const horasDisponibles = ["09:00", "10:00", "12:00", "13:00", "15:00"];
  const horasOcupadas = ["10:00", "15:00"];

  const handleSeleccion = (fecha: string, hora: string) => {
    setResumen({ fecha, hora, horasOcupadas });
    setStep('resumen');
  };

  return (
    <Box sx={{ p: 4 }}>
      {step === 'seleccion' && (
        <TablaHorarios
          fechaSeleccionada={fechaSeleccionada}
          horasDisponibles={horasDisponibles}
          horasOcupadas={horasOcupadas}
          onSeleccion={handleSeleccion}
        />
      )}

      {step === 'resumen' && resumen && (
        <Card sx={{ maxWidth: 600, margin: '0 auto', borderRadius: 3, boxShadow: 5 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Resumen de tu selección
            </Typography>

            <Table component={Paper} sx={{ mt: 2 }}>
              <TableHead>
                <TableRow>
                  <TableCell><strong>Campo</strong></TableCell>
                  <TableCell><strong>Valor</strong></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell>Fecha seleccionada</TableCell>
                  <TableCell>{resumen.fecha}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Hora seleccionada</TableCell>
                  <TableCell>{resumen.hora}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Horas ocupadas</TableCell>
                  <TableCell>{resumen.horasOcupadas.join(', ')}</TableCell>
                </TableRow>
              </TableBody>
            </Table>

            <Button
              variant="contained"
              color="primary"
              sx={{ mt: 3 }}
              onClick={() => alert('Confirmado!')}
            >
              Confirmar
            </Button>

            <Button
              variant="outlined"
              sx={{ mt: 3, ml: 2 }}
              onClick={() => setStep('seleccion')}
            >
              Volver
            </Button>
          </CardContent>
        </Card>
      )}
    </Box>
  );
};

export default Reserva;
