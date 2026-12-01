// Lista: recibe los usuarios y solo los dibuja
function ListaUsuarios({ usuarios = [] }) {
  return (
    <ul>
      {usuarios.map(u => (
        <li key={u.id}>
          <img src={u.urlImagen} alt={`Foto de ${u.nombre}`} width="56" height="56" />
          <div>
            <strong>{u.nombre} {u.apellidos}</strong>
            <span>Fecha de nacimiento: {u.fechaNacimiento}</span>
            <span>Correo Electrónico: {u.correo}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default ListaUsuarios;