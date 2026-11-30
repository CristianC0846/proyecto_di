import { useState } from 'react';
import { CargaUsuarios, ListaUsuarios } from 'componentes-usuarios';

// Componente principal: guarda la lista y une los componentes del paquete
function Usuarios() {
  const [usuarios, setUsuarios] = useState([]);

  return (
    <main>
      <h1>Listado de usuarios</h1>
      {usuarios.length === 0 && (
        <p>Pulsa el botón para ver los usuarios de la clase.</p>
      )}
      <CargaUsuarios onUsuarios={setUsuarios} />
      <ListaUsuarios usuarios={usuarios} />
    </main>
  );
}

export default Usuarios;