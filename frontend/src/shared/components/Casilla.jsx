// Casilla para marcar (sí / no) con su texto al lado
import "./Casilla.css";

function Casilla({ nombre, marcada, alCambiar, requerida = false, children }) {
  return (
    <label className="casilla">
      <input type="checkbox" name={nombre} checked={marcada} onChange={alCambiar} required={requerida} />
      <span>{children}</span>
    </label>
  );
}

export default Casilla;
