// Lista para elegir la actividad, con su tipo y modalidad al lado
import Etiqueta from "../../../shared/components/Etiqueta.jsx";
import { formatoDiaCorto } from "../../../shared/utils/formatoFecha.js";
import { NOMBRE_MODALIDAD, NOMBRE_TIPO } from "../datos/tiposActividad.js";
import "./Asistencia.css";

function SelectorActividad({ actividades, actividad, alElegir }) {
  return (
    <div className="asistencia__actividad">
      <select
        className="asistencia__selector"
        aria-label="Actividad"
        value={actividad?.id ?? ""}
        onChange={(evento) => alElegir(Number(evento.target.value))}
      >
        {actividades.map((item) => (
          <option key={item.id} value={item.id}>
            {item.titulo} · {formatoDiaCorto(item.fechaInicio)}
          </option>
        ))}
      </select>
      {actividad && <Etiqueta>{NOMBRE_TIPO[actividad.tipo]}</Etiqueta>}
      {actividad && <Etiqueta>{NOMBRE_MODALIDAD[actividad.modalidad]}</Etiqueta>}
    </div>
  );
}

export default SelectorActividad;
