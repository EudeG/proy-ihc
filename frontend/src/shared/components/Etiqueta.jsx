// Etiqueta pequeña con color. tipo: "neutro" (gris) o "exito" (verde)
import "./Etiqueta.css";

function Etiqueta({ tipo = "neutro", children }) {
  return <span className={`etiqueta etiqueta--${tipo}`}>{children}</span>;
}

export default Etiqueta;
