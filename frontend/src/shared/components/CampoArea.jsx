// Etiqueta + caja grande para escribir varias líneas (descripciones, comentarios).
import "./Campo.css";

function CampoArea({ etiqueta, nombre, valor, alCambiar, placeholder }) {
  return (
    <label className="campo">
      <span className="campo__etiqueta">{etiqueta}</span>
      <textarea className="campo__control campo__control--area" name={nombre} value={valor} onChange={alCambiar} placeholder={placeholder} rows={4} />
    </label>
  );
}

export default CampoArea;
