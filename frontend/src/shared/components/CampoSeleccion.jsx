// Etiqueta + lista para elegir una opción.
// opciones es una lista de textos, ej. ["Cliente", "Sin relación"].
import "./Campo.css";

function CampoSeleccion({ etiqueta, nombre, valor, alCambiar, opciones }) {
  return (
    <label className="campo">
      <span className="campo__etiqueta">{etiqueta}</span>
      <select className="campo__control" name={nombre} value={valor} onChange={alCambiar}>
        <option value="">Selecciona</option>
        {opciones.map((opcion) => (
          <option key={opcion} value={opcion}>
            {opcion}
          </option>
        ))}
      </select>
    </label>
  );
}

export default CampoSeleccion;
