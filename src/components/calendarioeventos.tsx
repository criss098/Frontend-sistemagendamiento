import React from 'react';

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

  return (
    <div className="grid grid-cols-3 gap-2 mt-4">
      {horasDisponibles.map((hora) => {
        const horaAmPm = convertirHoraAAmPm(hora);
        return (
          <button
            key={hora}
            onClick={() => !esOcupada(hora) && onSeleccion(fechaSeleccionada, horaAmPm)}
            className={`py-1 rounded ${
              esOcupada(hora)
                ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                : 'bg-blue-500 text-white hover:bg-blue-600'
            }`}
            disabled={esOcupada(hora)}
          >
            {horaAmPm}
          </button>
        );
      })}
    </div>
  );
};

export default TablaHorarios;
