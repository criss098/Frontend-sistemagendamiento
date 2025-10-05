import React from 'react';

const TerminosCondiciones: React.FC = () => {
  return (
    <div className="p-6 max-w-3xl mx-auto" id="terminos-condiciones">
      <h1 className="text-3xl font-bold mb-4">Términos y Condiciones de Uso</h1>
      <p className="mb-4">
        Al acceder y utilizar esta plataforma, el usuario acepta expresamente los siguientes Términos y Condiciones. Si no estás de acuerdo con ellos, por favor no utilices el servicio.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">1. Descripción del servicio</h2>
      <p className="mb-4">
        Esta aplicación permite agendar citas a través de la integración con Google Calendar, utilizando autenticación mediante cuenta de Google. Está destinada únicamente a usuarios autorizados por Fortaleza Legal.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">2. Condiciones de uso</h2>
      <p className="mb-4">
        El acceso con cuenta de Google está restringido a la creación de eventos en el calendario empresarial. El uso indebido, ilícito o malintencionado del sistema podrá resultar en la restricción del acceso.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">3. Responsabilidad</h2>
      <p className="mb-4">
        El usuario es responsable de la veracidad de los datos ingresados. Fortaleza Legal no se responsabiliza por errores derivados del uso incorrecto del sistema, ni por fallos técnicos ajenos a la plataforma.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">4. Propiedad intelectual</h2>
      <p className="mb-4">
        Todos los contenidos, códigos y funcionalidades desarrollados en esta plataforma son propiedad del equipo desarrollador y de Fortaleza Legal. Se prohíbe su reproducción sin autorización previa por escrito.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">5. Modificaciones</h2>
      <p className="mb-4">
        Fortaleza Legal se reserva el derecho de modificar estos Términos y Condiciones sin previo aviso. Recomendamos revisar esta sección periódicamente para estar al tanto de los cambios.
      </p>
    </div>
  );
};

export default TerminosCondiciones;
