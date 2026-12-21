// Interruptor de encendido / apagado con su texto al lado (es una casilla con otra forma)
import "./Interruptor.css";

function Interruptor({ nombre, activado, alCambiar, deshabilitado = false, children }) {
  return (
    <label className={`interruptor${deshabilitado ? " interruptor--deshabilitado" : ""}`}>
      <span>{children}</span>
      <input type="checkbox" name={nombre} checked={activado} onChange={alCambiar} disabled={deshabilitado} />
      <span className="interruptor__pista" />
    </label>
  );
}

export default Interruptor;
