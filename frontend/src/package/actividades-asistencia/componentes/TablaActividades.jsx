// Lista de actividades para gestionar: título, fecha, cupo, estado y botón para editar
import Boton from "../../../shared/components/Boton.jsx";
import Etiqueta from "../../../shared/components/Etiqueta.jsx";
import { formatoDiaCorto } from "../../../shared/utils/formatoFecha.js";
import { NOMBRE_MODALIDAD, NOMBRE_TIPO } from "../datos/tiposActividad.js";
import { ESTADOS, estadoDe } from "../utils/estadoActividad.js";
import "./GestionActividades.css";

// Cupo: "12 / 40" si tiene límite, "12" si no tiene
const textoCupo = (actividad) => {
  const inscritas = actividad.inscritas || 0;
  return actividad.cupo === null ? `${inscritas}` : `${inscritas} / ${actividad.cupo}`;
};

function TablaActividades({ actividades, editando, alEditar }) {
  return (
    <div className="gestion-actividades__tabla" role="table">
      <div className="gestion-actividades__fila gestion-actividades__fila--cabecera" role="row">
        <span role="columnheader">Actividad</span>
        <span role="columnheader">Fecha</span>
        <span role="columnheader">Inscritas</span>
        <span role="columnheader">Estado</span>
        <span role="columnheader">Acción</span>
      </div>

      {actividades.map((actividad) => {
        const estado = ESTADOS[estadoDe(actividad)];
        const claseFila = `gestion-actividades__fila${editando?.id === actividad.id ? " gestion-actividades__fila--editando" : ""}`;

        return (
          <div className={claseFila} role="row" key={actividad.id}>
            <div>
              <p className="gestion-actividades__nombre">{actividad.titulo}</p>
              <div className="gestion-actividades__etiquetas">
                <Etiqueta>{NOMBRE_TIPO[actividad.tipo]}</Etiqueta>
                <Etiqueta>{NOMBRE_MODALIDAD[actividad.modalidad]}</Etiqueta>
              </div>
            </div>
            <span>{formatoDiaCorto(actividad.fechaInicio)}</span>
            <span>{textoCupo(actividad)}</span>
            <span>
              <Etiqueta tipo={estado.tipo}>{estado.texto}</Etiqueta>
            </span>
            <span>
              <Boton variante="secundario" onClick={() => alEditar(actividad)}>
                Editar
              </Boton>
            </span>
          </div>
        );
      })}
    </div>
  );
}

export default TablaActividades;
