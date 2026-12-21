// Tarjeta de una actividad: datos y botón para inscribirse o cancelar (solo si puede inscribirse)
import { useState } from "react";
import Boton from "../../../shared/components/Boton.jsx";
import Ventana from "../../../shared/components/Ventana.jsx";
import { formatoFecha } from "../../../shared/utils/formatoFecha.js";
import { imagenNube } from "../../../shared/utils/imagenNube.js";
import MaterialDeActividad from "../../foros-contenido/componentes/MaterialDeActividad.jsx";
import { NOMBRE_MODALIDAD, NOMBRE_TIPO } from "../datos/tiposActividad.js";
import "./Catalogo.css";

// Presencial: "Lugar: ..."; virtual: si es una dirección web, un enlace para entrar
const textoLugar = ({ modalidad, lugar }) => {
  if (modalidad === "presencial") return `Lugar: ${lugar}`;
  return /^https?:\/\//i.test(lugar) ? (
    <a href={lugar} target="_blank" rel="noopener noreferrer">
      Enlace para entrar
    </a>
  ) : (
    `Enlace: ${lugar}`
  );
};

function TarjetaActividad({ actividad, inscrita, procesando, puedeInscribirse, alPulsar }) {
  const { facilitador, cupo } = actividad;
  const [verAfiche, setVerAfiche] = useState(false);

  return (
    <article className="actividad-tarjeta">
      {actividad.imagen && (
        <button type="button" className="actividad-tarjeta__afiche" onClick={() => setVerAfiche(true)} aria-label={`Ver el afiche de ${actividad.titulo}`}>
          <img src={imagenNube(actividad.imagen, 640)} alt="" loading="lazy" />
        </button>
      )}
      <p className="actividad-tarjeta__etiquetas">
        {NOMBRE_TIPO[actividad.tipo]} · {NOMBRE_MODALIDAD[actividad.modalidad]}
      </p>
      <h2 className="actividad-tarjeta__titulo">{actividad.titulo}</h2>
      {actividad.tematica && <p className="actividad-tarjeta__dato">{actividad.tematica}</p>}
      <p className="actividad-tarjeta__dato">{formatoFecha(actividad.fechaInicio)}</p>
      {actividad.lugar && <p className="actividad-tarjeta__dato">{textoLugar(actividad)}</p>}
      {facilitador && <p className="actividad-tarjeta__dato">Facilita: {`${facilitador.nombres} ${facilitador.apellidos || ""}`}</p>}
      <p className="actividad-tarjeta__dato">{cupo ? `Cupo: ${cupo} ${cupo === 1 ? "persona" : "personas"}` : "Sin límite de cupo"}</p>

      {inscrita && <MaterialDeActividad actividadId={actividad.id} />}

      {puedeInscribirse && (
        <Boton variante={inscrita ? "secundario" : "primario"} cargando={procesando} onClick={alPulsar}>
          {inscrita ? "Cancelar inscripción" : "Inscribirme"}
        </Boton>
      )}
      {verAfiche && (
        <Ventana titulo={`Afiche de ${actividad.titulo}`} alCerrar={() => setVerAfiche(false)}>
          <img className="actividad-tarjeta__afiche-grande" src={imagenNube(actividad.imagen, 1000)} alt={`Afiche de ${actividad.titulo}`} />
        </Ventana>
      )}
    </article>
  );
}

export default TarjetaActividad;
