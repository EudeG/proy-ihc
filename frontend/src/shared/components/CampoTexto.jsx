// Etiqueta + campo para escribir.
// nombre debe ser igual al nombre del dato en el formulario (ej. "correo").
// alCambiar se ejecuta cada vez que la persona escribe.
import "./Campo.css";

function CampoTexto({ etiqueta, nombre, valor, alCambiar, tipo = "text", placeholder, requerido = false, longitudMinima, autoComplete }) {
  return (
    <label className="campo">
      <span className="campo__etiqueta">{etiqueta}</span>
      <input
        className="campo__control"
        name={nombre}
        type={tipo}
        value={valor}
        onChange={alCambiar}
        placeholder={placeholder}
        required={requerido}
        minLength={longitudMinima}
        autoComplete={autoComplete}
      />
    </label>
  );
}

export default CampoTexto;
