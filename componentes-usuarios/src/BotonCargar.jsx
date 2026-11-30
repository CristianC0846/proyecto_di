// Botón de acción: solo se muestra y avisa cuando lo pulsan
function BotonCargar({ onClick, texto = 'Mostrar usuarios', disabled = false }) {
  return (
    <button type="button" onClick={onClick} disabled={disabled}>
      {texto}
    </button>
  );
}

export default BotonCargar;