// Etiqueta + campo para escribir.
// nombre debe ser igual al nombre del dato en el formulario (ej. "correo").
// alCambiar se ejecuta cada vez que la persona escribe.
// sugerencias (opcional): lista de textos que se ofrecen mientras escribe, sin obligar a elegir ninguno.
import "./Campo.css";

function CampoTexto({ etiqueta, nombre, valor, alCambiar, tipo = "text", placeholder, requerido = false, longitudMinima, autoComplete, sugerencias, min }) {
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
        min={min}
        autoComplete={autoComplete}
        list={sugerencias ? `sugerencias-${nombre}` : undefined}
      />
      {sugerencias && (
        <datalist id={`sugerencias-${nombre}`}>
          {sugerencias.map((texto) => (
            <option key={texto} value={texto} />
          ))}
        </datalist>
      )}
    </label>
  );
}

export default CampoTexto;
