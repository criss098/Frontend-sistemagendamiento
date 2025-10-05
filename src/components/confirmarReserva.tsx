import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

const ConfirmarReserva: React.FC = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const token = queryParams.get("token");
  const horarioId = queryParams.get("horario"); // <-- Asumimos que en la URL hay &horario=ID

  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [celular, setCelular] = useState("");
  const [motivo, setMotivo] = useState("");

  const [fecha, setFecha] = useState(""); // YYYY-MM-DD
  const [hora, setHora] = useState("");   // HH:mm

  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    const obtenerDatosHorario = async () => {
      if (!horarioId) {
        setMensaje("❌ No se encontró el ID del horario.");
        return;
      }

      try {
        const response = await fetch(`http://localhost:8000/api/horarios/${horarioId}`);
        const data = await response.json();

        if (response.ok) {
          setNombre(data.nombre);
          setCorreo(data.correo);
          setCelular(data.celular);
          setMotivo(data.motivo);
          setFecha(data.fecha); // Formato YYYY-MM-DD
          setHora(data.hora);   // Formato HH:mm
        } else {
          setMensaje(`❌ Error al obtener horario: ${data.error || "desconocido"}`);
        }
      } catch (error) {
        setMensaje("❌ Error de red al obtener datos del horario.");
        console.error(error);
      }
    };

    obtenerDatosHorario();
  }, [horarioId]);

  const confirmarReserva = async () => {
    if (!token) {
      setMensaje("❌ No se encontró el token de Google.");
      return;
    }

    const [horaStr, minutosStr] = hora.split(":");
    const horaInt = parseInt(horaStr, 10);
    const horaFin = (horaInt + 1).toString().padStart(2, "0");

    const evento = {
      summary: `Cita con ${nombre}`,
      description: `Motivo: ${motivo}\nCorreo: ${correo}\nCelular: ${celular}`,
      start: {
        dateTime: `${fecha}T${hora}:00`,
        timeZone: "America/Santiago",
      },
      end: {
        dateTime: `${fecha}T${horaFin}:${minutosStr}`,
        timeZone: "America/Santiago",
      },
      location: "Google Meet",
    };

    const body = {
      access_token: token,
      evento: evento,
    };

    try {
      const response = await fetch("http://localhost:8000/crear-evento", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      const data = await response.json();

      if (response.ok) {
        setMensaje(`✅ Evento creado con éxito. Puedes verlo aquí: ${data.link}`);
      } else {
        setMensaje(`❌ Error al crear evento: ${data.error || "desconocido"}`);
      }
    } catch (error) {
      setMensaje("❌ Error de red al intentar crear el evento.");
      console.error(error);
    }
  };

  return (
    <div className="p-4 max-w-md mx-auto bg-white rounded shadow">
      <h2 className="text-xl font-bold mb-4">Confirmar Reserva</h2>
      <p><strong>Nombre:</strong> {nombre}</p>
      <p><strong>Correo:</strong> {correo}</p>
      <p><strong>Celular:</strong> {celular}</p>
      <p><strong>Motivo:</strong> {motivo}</p>
      <p><strong>Fecha:</strong> {fecha}</p>
      <p><strong>Hora:</strong> {hora}</p>

      <button
        onClick={confirmarReserva}
        className="mt-4 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
      >
        Confirmar y Agendar
      </button>

      {mensaje && (
        <div className="mt-4 p-2 bg-gray-100 border border-gray-300 rounded">
          {mensaje}
        </div>
      )}
    </div>
  );
};

export default ConfirmarReserva;
