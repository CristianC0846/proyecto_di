import { useState } from 'react';

function Usuarios() {
  // Lista de usuarios que llega de la API
  const [usuarios, setUsuarios] = useState([]);

  // Se ejecuta al pulsar el botón
  function cargarUsuarios() {
    fetch('http://localhost:3000/api/usuarios')
      .then(res => res.json())
      .then(datos => setUsuarios(datos));
  }

  return (
    <main>
      <h1>Listado de usuarios</h1>
      {usuarios.length === 0 && (
        <p>Pulsa el botón para ver los usuarios de la clase.</p>
      )}
      <button onClick={cargarUsuarios}>Mostrar usuarios</button>

      <ul>
        {usuarios.map(u => (
          <li key={u.id}>
            <img src={u.urlImagen} alt={`Foto de ${u.nombre}`} width="56" height="56" />
            <div>
              <strong>{u.nombre} {u.apellidos}</strong>
              <span>Fecha de nacimiento: {u.fechaNacimiento}</span>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}

export default Usuarios;