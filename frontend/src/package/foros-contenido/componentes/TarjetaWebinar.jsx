// Tarjeta de un webinar grabado: miniatura con botón de reproducir, título, expositor, categoría y descripción.
// Al pulsarla se abre el video (alAbrir); la página decide si se ve dentro de la plataforma.
import { useState } from "react";
import { formatoFechaCorta } from "../../../shared/utils/formatoFecha.js";
import { idYoutube, miniaturaYoutube } from "../utils/idYoutube.js";
import "./Webinars.css";

function TarjetaWebinar({ video, alAbrir }) {
  const [sinMiniatura, setSinMiniatura] = useState(false);
  const id = idYoutube(video.enlace);
  const fecha = video.fecha && formatoFechaCorta(video.fecha);

  return (
    <article className="webinar">
      <button type="button" className="webinar__imagen" onClick={() => alAbrir(video)} aria-label={`Ver grabación: ${video.titulo}`}>
        {id && !sinMiniatura && <img src={miniaturaYoutube(id)} alt="" loading="lazy" onError={() => setSinMiniatura(true)} />}
        <span className="webinar__reproducir" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="22" height="22">
            <path d="M8 5v14l11-7z" fill="currentColor" />
          </svg>
        </span>
        {video.categoria && <span className="webinar__categoria">{video.categoria}</span>}
      </button>

      <div className="webinar__cuerpo">
        <h2 className="webinar__titulo">{video.titulo}</h2>
        <p className="webinar__detalle">{[video.disertante, fecha].filter(Boolean).join(" · ")}</p>
        {video.descripcion && <p className="webinar__descripcion">{video.descripcion}</p>}
      </div>
    </article>
  );
}

export default TarjetaWebinar;
