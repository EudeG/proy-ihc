// Mensaje de aviso. tipo: "error" (rojo) o "exito" (verde). Si no hay mensaje, no se muestra.
import "./Alerta.css";

function Alerta({ tipo = "error", children }) {
  if (!children) return null;

  return (
    <p className={`alerta alerta--${tipo}`} role={tipo === "error" ? "alert" : "status"}>
      {children}
    </p>
  );
}

export default Alerta;
