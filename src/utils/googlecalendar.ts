// src/utils/googleCalendar.ts
import { gapi } from 'gapi-script';

const CLIENT_ID = '159155558075-ae0vqp0juel9e1hqscmhb1g5dq6p42d2.apps.googleusercontent.com';
const API_KEY = 'AIzaSyAPn_eKw71WJ8nUxWvasK_RhFInFON3_Xc';
const SCOPES = 'https://www.googleapis.com/auth/calendar.events';
const REDIRECT_URI = 'http://localhost:3001';
const CALENDAR_ID = 'contacto@fortalezalegal.cl'; // o el ID del calendario de tu empresa

export const iniciarClienteGoogle = () => {
  return new Promise((resolve, reject) => {
    gapi.load('client:auth2', async () => {
      try {
        await gapi.client.init({
          apiKey: API_KEY,
          clientId: CLIENT_ID,
          discoveryDocs: ['https://www.googleapis.com/discovery/v1/apis/calendar/v3/rest'],
          scope: SCOPES,
        });

        const authInstance = gapi.auth2.getAuthInstance();
        if (!authInstance.isSignedIn.get()) {
          await authInstance.signIn();
        }

        resolve(true);
      } catch (err) {
        console.error('Error al inicializar Google API', err);
        reject(err);
      }
    });
  });
};

export const crearEvento = async (nombre: string, hora: string) => {
  const fecha = new Date();
  const [hour, minute] = hora.split(':');
  fecha.setHours(Number(hour));
  fecha.setMinutes(Number(minute));
  fecha.setSeconds(0);

  const fechaInicio = new Date(fecha);
  const fechaFin = new Date(fecha);
  fechaFin.setHours(fechaFin.getHours() + 1); // cita de 1 hora

  const evento = {
    summary: `Cita con ${nombre}`,
    start: {
      dateTime: fechaInicio.toISOString(),
      timeZone: 'America/Santiago',
    },
    end: {
      dateTime: fechaFin.toISOString(),
      timeZone: 'America/Santiago',
    },
  };

  try {
    const response = await gapi.client.calendar.events.insert({
      calendarId: CALENDAR_ID,
      resource: evento,
    });
    return response.result;
  } catch (error) {
    console.error('Error al crear evento', error);
    throw error;
  }
};
