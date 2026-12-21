// Lista de las próximas actividades del panel de inicio
import { formatoFecha } from "../../../shared/utils/formatoFecha.js";
import "./Panel.css";

function ProximasActividades({ actividades }) {
  return (
    <section className="panel__tarjeta">
      <h2 className="panel__tarjeta-titulo">Próximas actividades</h2>
      {actividades.length === 0 && <p className="panel__vacio">Por ahora no hay actividades programadas.</p>}
      {actividades.map((actividad) => (
        <div className="actividad" key={actividad.id}>
          <p className="actividad__nombre">{actividad.titulo}</p>
          <p className="actividad__detalle">
            {formatoFecha(actividad.fechaInicio)} · {actividad.modalidad}
          </p>
        </div>
      ))}
    </section>
  );
}

export default ProximasActividades;
