// Caja para buscar grabaciones por tema (descripción), título o expositor
import "./Grabaciones.css";

function BuscadorGrabaciones({ valor, alCambiar }) {
  return (
    <input
      className="buscador"
      type="search"
      value={valor}
      onChange={(evento) => alCambiar(evento.target.value)}
      placeholder="Buscar por tema, título o expositor"
      aria-label="Buscar grabaciones"
    />
  );
}

export default BuscadorGrabaciones;
