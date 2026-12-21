// Tabla de inscritas: casilla "Firmó" (solo si no es programa), nombre, cédula y si ya tiene certificado
import Etiqueta from "../../../shared/components/Etiqueta.jsx";
import { cumpleCertificado, esPrograma } from "../utils/certificado.js";
import "./Asistencia.css";

function TablaInscritas({ actividad, inscritas, marcas, alCambiarMarca }) {
  const programa = esPrograma(actividad);
  const claseFila = `asistencia__fila${programa ? " asistencia__fila--programa" : ""}`;

  return (
    <div className="asistencia__tabla" role="table">
      <div className={`${claseFila} asistencia__fila--cabecera`} role="row">
        {!programa && <span role="columnheader">Firmó</span>}
        <span role="columnheader">Nombre</span>
        <span role="columnheader">Cédula</span>
        <span role="columnheader">Certificado</span>
      </div>

      {inscritas.map((inscripcion) => {
        const { usuario } = inscripcion;
        const nombre = `${usuario.nombres} ${usuario.apellidos || ""}`;
        const conCertificado = cumpleCertificado(actividad, inscripcion);

        return (
          <div className={claseFila} role="row" key={inscripcion.id}>
            {!programa && (
              <input
                className="asistencia__casilla"
                type="checkbox"
                aria-label={`Firmó ${nombre}`}
                checked={Boolean(marcas[inscripcion.id])}
                onChange={() => alCambiarMarca(inscripcion.id)}
              />
            )}
            <span>{nombre}</span>
            <span>{usuario.ci}</span>
            <span>
              <Etiqueta tipo={conCertificado ? "exito" : "neutro"}>{conCertificado ? "Con certificado" : "Sin certificado"}</Etiqueta>
            </span>
          </div>
        );
      })}
    </div>
  );
}

export default TablaInscritas;
