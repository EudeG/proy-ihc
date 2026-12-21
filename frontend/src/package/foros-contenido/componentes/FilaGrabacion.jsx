// Una grabación de la lista: título, expositor, categoría, fecha y descripción.
// Lo que se pone dentro (children) queda a la derecha: "Ver grabación" para las emprendedoras, "Editar" y "Eliminar" para quien gestiona.
import { useState } from "react";
import { formatoFechaCorta } from "../../../shared/utils/formatoFecha.js";
import "./Grabaciones.css";

const LARGO_RESUMEN = 180; // desde aquí la descripción se corta y aparece "Ver más"

function FilaGrabacion({ video, children }) {
  const [completa, setCompleta] = useState(false);
  const esLarga = (video.descripcion || "").length > LARGO_RESUMEN;
  const detalle = [video.disertante, video.categoria, video.fecha && formatoFechaCorta(video.fecha)].filter(Boolean).join(" · ");

  return (
    <article className="grabacion">
      <div className="grabacion__texto">
        <h2 className="grabacion__titulo">{video.titulo}</h2>
        <p className="grabacion__detalle">{detalle}</p>
        {video.descripcion && (
          <>
            <p className={`grabacion__descripcion${esLarga && !completa ? " grabacion__descripcion--corta" : ""}`}>{video.descripcion}</p>
            {esLarga && (
              <button type="button" className="grabacion__ver-mas" onClick={() => setCompleta(!completa)}>
                {completa ? "Ver menos" : "Ver más"}
              </button>
            )}
          </>
        )}
      </div>
      <div className="grabacion__acciones">{children}</div>
    </article>
  );
}

export default FilaGrabacion;
