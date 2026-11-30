import { useState } from 'react';
import BotonCargar from './BotonCargar.jsx';

// Carga: pide los datos a la API y entrega la lista con onUsuarios
function CargaUsuarios({
  url = 'http://localhost:3000/api/usuarios',
  onUsuarios = () => {}
}) {
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState('');

  function cargarUsuarios() {
    setCargando(true);
    setError('');

    fetch(url)
      .then(res => {
        if (!res.ok) throw new Error(`Error ${res.status}`);
        return res.json();
      })
      .then(datos => onUsuarios(datos))
      .catch(() => setError('No se han podido cargar los usuarios. Comprueba que la API está arrancada.'))
      .finally(() => setCargando(false));
  }

  return (
    <>
      <BotonCargar
        onClick={cargarUsuarios}
        disabled={cargando}
        texto={cargando ? 'Cargando...' : 'Mostrar usuarios'}
      />
      {error && <p role="alert">{error}</p>}
    </>
  );
}

export default CargaUsuarios;