import React, { useEffect, useState } from 'react';

interface GoogleAuthProps {
  onLogin: (token: string) => void;
}

const GoogleAuth: React.FC<GoogleAuthProps> = ({ onLogin }) => {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const token = urlParams.get('token');
    if (token) {
      onLogin(token);
      setLoading(false);
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, [onLogin]);

  const handleLoginClick = () => {
    setLoading(true);
    window.location.href = 'http://localhost:8000/api/google/login/';
  };

  return (
    <div>
      <button onClick={handleLoginClick} disabled={loading}>
        {loading ? 'Iniciando sesión...' : 'Iniciar sesión con Google'}
      </button>
    </div>
  );
};

export default GoogleAuth;
