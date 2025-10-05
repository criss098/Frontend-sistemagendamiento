import React, { useState, useEffect, useRef } from 'react';
import CalendarioEmbed from './components/CalendarioEmbed';
import LandingPage from './components/landingpage';
import FormularioCita from './components/formulariocitas';
import LogoCorner from './components/logoCorner';

import {
  Card,
  CardContent,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Snackbar,
  Alert,
  useMediaQuery,
  Divider,
  Fab,
  Tooltip,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import EventAvailableIcon from '@mui/icons-material/EventAvailable';

type FormData = {
  rut: string;
  nombres: string;
  apellidos: string;
  correo: string;
  telefono: string;
  motivo: string;
};

interface TablaSemanaProps {
  diasDisponibles: { [fecha: string]: string[] };
  onSeleccion: (fecha: string, hora: string) => void;
}

const TablaSemana: React.FC<TablaSemanaProps> = ({ diasDisponibles, onSeleccion }) => {
  const horasBase = ['09:00','10:00','11:00','12:00','13:00','14:00','15:00','16:00','17:00'];

  return (
    <Card sx={{ mt: 4, boxShadow: 4, width: '100%', maxWidth: '95%', mx: 'auto', overflowX: 'auto' }}>
      <CardContent>
        <Typography variant="h6" gutterBottom align="center">
          Disponibilidad de la semana
        </Typography>
        <Table component={Paper}>
          <TableHead>
            <TableRow>
              <TableCell><strong>Hora</strong></TableCell>
              {Object.keys(diasDisponibles).map((fecha) => (
                <TableCell key={fecha} align="center">
                  <strong>{fecha}</strong>
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {horasBase.map((hora) => (
              <TableRow key={hora}>
                <TableCell>{hora}</TableCell>
                {Object.entries(diasDisponibles).map(([fecha, horas]) => (
                  <TableCell key={fecha} align="center">
                    {horas.includes(hora) ? (
                      <Button
                        variant="contained"
                        color="primary"
                        size="small"
                        onClick={() => onSeleccion(fecha, hora)}
                      >
                        Seleccionar
                      </Button>
                    ) : (
                      <Typography color="text.secondary">Ocupado</Typography>
                    )}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};

const ListaSemanaMobile: React.FC<TablaSemanaProps> = ({ diasDisponibles, onSeleccion }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '16px' }}>
      {Object.entries(diasDisponibles).map(([fecha, horas]) => (
        <Card key={fecha} sx={{ boxShadow: 3 }}>
          <CardContent>
            <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1 }}>
              {fecha}
            </Typography>
            {horas.length === 0 ? (
              <Typography color="text.secondary">Sin disponibilidad</Typography>
            ) : (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {horas.map((hora) => (
                  <Button
                    key={hora}
                    variant="contained"
                    color="primary"
                    size="small"
                    onClick={() => onSeleccion(fecha, hora)}
                  >
                    {hora}
                  </Button>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

const MainApp: React.FC = () => {
  const [pantalla, setPantalla] = useState<'landing' | 'form' | 'calendar'>('landing');
  const [horaSeleccionada, setHoraSeleccionada] = useState<string | null>(null);
  const [fechaSeleccionada, setFechaSeleccionada] = useState<string | null>(null);
  const [formData, setFormData] = useState<FormData | null>(null);
  const [googleToken, setGoogleToken] = useState<string | null>(null);
  const [diasDisponibles, setDiasDisponibles] = useState<{ [fecha: string]: string[] }>({});
  const [openResumen, setOpenResumen] = useState(false);
  const [mensaje, setMensaje] = useState<{ texto: string; tipo: 'success' | 'error' } | null>(null);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const tablaRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tokenFromURL = params.get('token');
    if (tokenFromURL) {
      setGoogleToken(tokenFromURL);
      localStorage.setItem('google_access_token', tokenFromURL);
      window.history.replaceState({}, document.title, '/');
      setPantalla('form');
    } else {
      const storedToken = localStorage.getItem('google_access_token');
      if (storedToken) setGoogleToken(storedToken);
    }
  }, []);

  useEffect(() => {
    const fetchDisponibles = async () => {
      if (!googleToken) return;
      try {
        const res = await fetch("http://localhost:8000/api/obtener-horas-disponibles/", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ access_token: googleToken }),
        });
        if (res.ok) {
          const data = await res.json();
          setDiasDisponibles(data.horas_disponibles);
        }
      } catch (err) {
        console.error("Error al obtener disponibilidad:", err);
      }
    };
    fetchDisponibles();
  }, [googleToken]);

  const handleFormularioSubmit = (data: FormData) => {
    setFormData(data);
    setPantalla('calendar');
  };

  const handleConfirmacion = async () => {
    if (formData && horaSeleccionada && fechaSeleccionada && googleToken) {
      try {
        const payload = {
          ...formData,
          fecha: fechaSeleccionada,
          hora: horaSeleccionada,
          access_token: googleToken,
          usar_token_admin: true,
        };

        const res = await fetch('http://localhost:8000/api/crear-evento/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });

        const data = await res.json();
        if (res.ok) {
          setMensaje({ texto: '✅ Cita agendada correctamente.', tipo: 'success' });
          setPantalla('landing');
        } else {
          setMensaje({ texto: '❌ Error: ' + (data.error || 'No se pudo agendar.'), tipo: 'error' });
        }
      } catch {
        setMensaje({ texto: '⛔ Error de red al agendar la cita.', tipo: 'error' });
      }
      setOpenResumen(false);
    }
  };

  const handleGoogleLogin = () => {
    window.location.href = 'http://localhost:8000/api/google/login/';
  };

  const scrollToTabla = () => {
    tablaRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div style={{ position: 'relative', minHeight: '100vh', padding: isMobile ? '10px' : '30px' }}>
      <LogoCorner />

      {pantalla === 'landing' && <LandingPage onGoogleLogin={handleGoogleLogin} />}
      {pantalla === 'form' && <FormularioCita onSubmit={handleFormularioSubmit} />}

      {pantalla === 'calendar' && (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <Typography variant="h5" sx={{ my: 3, color: '#0A1733', fontWeight: 'bold' }}>
            Calendario Fortaleza Legal
          </Typography>

          <CalendarioEmbed />

          <Divider sx={{ my: 2 }} />

          

          {/* Tabla / Lista según tamaño de pantalla */}
          <div ref={tablaRef} style={{ width: '100%' }}>
            {isMobile ? (
              <ListaSemanaMobile
                diasDisponibles={diasDisponibles}
                onSeleccion={(fecha, hora) => {
                  setFechaSeleccionada(fecha);
                  setHoraSeleccionada(hora);
                  setOpenResumen(true);
                }}
              />
            ) : (
              <TablaSemana
                diasDisponibles={diasDisponibles}
                onSeleccion={(fecha, hora) => {
                  setFechaSeleccionada(fecha);
                  setHoraSeleccionada(hora);
                  setOpenResumen(true);
                }}
              />
            )}
          </div>

          {/* Modal con el resumen */}
          <Dialog open={openResumen} onClose={() => setOpenResumen(false)} maxWidth="sm" fullWidth>
            <DialogTitle>Confirmación de Reserva</DialogTitle>
            <DialogContent>
              {horaSeleccionada && fechaSeleccionada && formData && (
                <Table component={Paper}>
                  <TableBody>
                    <TableRow>
                      <TableCell><strong>Cliente</strong></TableCell>
                      <TableCell>{formData.nombres} {formData.apellidos}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell><strong>Correo</strong></TableCell>
                      <TableCell>{formData.correo}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell><strong>Teléfono</strong></TableCell>
                      <TableCell>{formData.telefono}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell><strong>Fecha</strong></TableCell>
                      <TableCell>{fechaSeleccionada}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell><strong>Hora</strong></TableCell>
                      <TableCell>{horaSeleccionada}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell><strong>Motivo</strong></TableCell>
                      <TableCell>{formData.motivo}</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              )}
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setOpenResumen(false)} color="secondary">
                Cancelar
              </Button>
              <Button onClick={handleConfirmacion} variant="contained" color="primary">
                Confirmar Cita
              </Button>
            </DialogActions>
          </Dialog>
        </div>
      )}

      <Snackbar
        open={Boolean(mensaje)}
        autoHideDuration={4000}
        onClose={() => setMensaje(null)}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        {mensaje ? (
          <Alert onClose={() => setMensaje(null)} severity={mensaje.tipo} sx={{ width: '100%' }}>
            {mensaje.texto}
          </Alert>
        ) : undefined}
      </Snackbar>

      {/* Botón flotante solo en vista calendario */}
      {pantalla === 'calendar' && (
        <Tooltip title="Ver disponibilidad" placement="left">
          <Fab
            color="primary"
            aria-label="ver-disponibilidad"
            onClick={scrollToTabla}
            sx={{
              position: "fixed",
              bottom: 24,
              right: 24,
              zIndex: 1000,
              backgroundColor: "#1976d2",
              "&:hover": { backgroundColor: "#115293" }
            }}
          >
            <EventAvailableIcon />
          </Fab>
        </Tooltip>
      )}
    </div>
  );
};

export default MainApp;
