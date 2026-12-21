// Fila de botones para filtrar una lista (solo uno puede estar elegido).
// opciones: [{ clave, texto }]. elegida: la clave activa. alElegir recibe la clave pulsada.
import "./BotonesFiltro.css";

function BotonesFiltro({ opciones, elegida, alElegir }) {
  return (
    <div className="filtros">
      {opciones.map((opcion) => (
        <button
          key={opcion.clave}
          type="button"
          className={`filtro${opcion.clave === elegida ? " filtro--activo" : ""}`}
          onClick={() => alElegir(opcion.clave)}
        >
          {opcion.texto}
        </button>
      ))}
    </div>
  );
}

export default BotonesFiltro;
