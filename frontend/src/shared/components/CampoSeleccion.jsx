// Etiqueta + lista para elegir una opción.
// opciones: lista de textos (ej. ["Cliente", "Sin relación"]) o de { valor, texto } cuando se guarda algo distinto de lo que se ve.
// conVacia: false quita la opción vacía (para listas que siempre tienen algo elegido); textoVacia cambia lo que dice ("Selecciona").
import "./Campo.css";

function CampoSeleccion({ etiqueta, nombre, valor, alCambiar, opciones, conVacia = true, textoVacia = "Selecciona" }) {
  return (
    <label className="campo">
      <span className="campo__etiqueta">{etiqueta}</span>
      <select className="campo__control" name={nombre} value={valor} onChange={alCambiar}>
        {conVacia && <option value="">{textoVacia}</option>}
        {opciones.map((opcion) => {
          const { valor: valorOpcion, texto } = typeof opcion === "string" ? { valor: opcion, texto: opcion } : opcion;
          return (
            <option key={valorOpcion} value={valorOpcion}>
              {texto}
            </option>
          );
        })}
      </select>
    </label>
  );
}

export default CampoSeleccion;
