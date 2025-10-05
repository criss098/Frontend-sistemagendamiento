import React, { useState } from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import LogoCorner from './logoCorner';

interface FormularioCitaProps {
  onSubmit: (data: {
    rut: string;
    nombres: string;
    apellidos: string;
    correo: string;
    telefono: string;
    motivo: string;
  }) => void;
}

const FormularioCita: React.FC<FormularioCitaProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    rut: '',
    nombres: '',
    apellidos: '',
    correo: '',
    telefono: '',
    motivo: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <Box
      sx={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: 'linear-gradient(135deg, #0A1733 60%, #B29A50 100%)',
        p: 2,
      }}
    >
      <LogoCorner />

      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          backgroundColor: 'white',
          borderRadius: '16px',
          boxShadow: '0px 6px 16px rgba(0,0,0,0.3)',
          p: 4,
          width: '100%',
          maxWidth: 420,
        }}
      >
        <Typography
          variant="h5"
          sx={{
            textAlign: 'center',
            fontWeight: 'bold',
            color: '#0A1733',
            mb: 3,
          }}
        >
          Datos de la Cita
        </Typography>

        <TextField
          name="rut"
          label="RUT"
          fullWidth
          variant="filled"
          sx={{ mb: 2 }}
          onChange={handleChange}
          required
        />
        <TextField
          name="nombres"
          label="Nombres"
          fullWidth
          variant="filled"
          sx={{ mb: 2 }}
          onChange={handleChange}
          required
        />
        <TextField
          name="apellidos"
          label="Apellidos"
          fullWidth
          variant="filled"
          sx={{ mb: 2 }}
          onChange={handleChange}
          required
        />
        <TextField
          name="correo"
          type="email"
          label="Correo Electrónico"
          fullWidth
          variant="filled"
          sx={{ mb: 2 }}
          onChange={handleChange}
          required
        />
        <TextField
          name="telefono"
          label="Teléfono de Contacto"
          fullWidth
          variant="filled"
          sx={{ mb: 2 }}
          onChange={handleChange}
          required
        />
        <TextField
          name="motivo"
          label="Motivo de la Consulta"
          fullWidth
          multiline
          rows={3}
          variant="filled"
          sx={{ mb: 3 }}
          onChange={handleChange}
          required
        />

        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          <input
            type="checkbox"
            id="terminos"
            required
            style={{ marginRight: 8 }}
          />
          <label htmlFor="terminos" style={{ fontSize: 14 }}>
            Acepto los <a href="terminos-condiciones" target="_blank" rel="noopener noreferrer">términos y condiciones</a>
          </label>
        </Box>

        <Button
          type="submit"
          variant="contained"
          color="secondary"
          fullWidth
          sx={{
            py: 1.5,
            fontWeight: 'bold',
            fontSize: '1rem',
            '&:hover': { backgroundColor: '#a48c40' },
          }}
        >
          Continuar al Calendario
        </Button>
      </Box>
    </Box>
  );
};

export default FormularioCita;
