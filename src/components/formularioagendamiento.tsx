import React, { useEffect } from 'react';

interface Props {
  datos: {
    rut: string;
    nombres: string;
    apellidos: string;
    correo: string;
    telefono: string;
    motivo: string;
    fecha: string;
    hora: string;
  };
  googleAccessToken: string;
  onConfirm: () => void;
}

const AgendamientoCitas: React.FC<Props> = ({ datos, googleAccessToken, onConfirm }) => {
  useEffect(() => {
    const agendar = async () => {
      try {
        const payload = {
          ...datos,
          access_token: googleAccessToken,
          usar_token_admin: true, // Cambia a true si solo usarás token del admin
        };

        console.log("🔐 Token enviado al backend:", googleAccessToken);
        const res = await fetch('http://localhost:8000/api/crear-evento/', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(payload),
        });

        const data = await res.json();
        if (res.ok) {
          console.log('✅ Evento creado:', data);
          onConfirm();
        } else {
          console.error('❌ Error al crear evento:', data);
          alert('Error al crear evento: ' + (data.error || 'Desconocido'));
        }
      } catch (error) {
        console.error('⛔ Error en la solicitud:', error);
        alert('Error de red al agendar la cita');
      }
    };

    agendar();
  }, []);

  return (
    <div className="p-4">
      <p>Procesando agendamiento para <strong>{datos.nombres}</strong> el día <strong>{datos.fecha}</strong> a las <strong>{datos.hora}</strong>...</p>
    </div>
  );
};

export default AgendamientoCitas;
