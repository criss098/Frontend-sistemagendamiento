import React from 'react';

const PoliticaPrivacidad: React.FC = () => {
  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Política de Privacidad</h1>
      <p className="mb-4">
        En Fortaleza Legal valoramos y respetamos tu privacidad. Esta Política de Privacidad explica cómo recopilamos, utilizamos, almacenamos y protegemos tu información personal en cumplimiento con la normativa vigente y las políticas de Google.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">1. Información que recopilamos</h2>
      <p className="mb-4">
        Al utilizar el inicio de sesión con Google, recopilamos únicamente tu nombre, dirección de correo electrónico y los permisos necesarios para crear eventos en Google Calendar. No accedemos a tu correo, contactos ni a otra información no relacionada con el servicio.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">2. Uso de la información</h2>
      <p className="mb-4">
        Utilizamos tus datos exclusivamente para crear eventos en el calendario empresarial, enviarte notificaciones de confirmación y mejorar la funcionalidad del sistema. No compartimos tu información con terceros ni la usamos para fines publicitarios.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">3. Almacenamiento y seguridad</h2>
      <p className="mb-4">
        Toda la información es tratada de forma confidencial y almacenada en servidores seguros. Aplicamos medidas técnicas y organizativas para prevenir accesos no autorizados, pérdidas o alteraciones.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">4. Derechos del usuario</h2>
      <p className="mb-4">
        Puedes solicitar el acceso, corrección o eliminación de tu información personal en cualquier momento escribiendo a <strong>contacto@fortalezalegal.cl</strong>.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">5. Cumplimiento con Google</h2>
      <p className="mb-4">
        Esta aplicación cumple con las políticas de privacidad y seguridad exigidas por Google, incluyendo la Política de Datos de Usuario de OAuth 2.0. Puedes revisar las políticas oficiales de Google en su sitio web para más información.
      </p>
    </div>
  );
};

export default PoliticaPrivacidad;
