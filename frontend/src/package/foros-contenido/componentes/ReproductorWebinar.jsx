// Ventana con el video de YouTube dentro de la plataforma, más el detalle completo del webinar
import Ventana from "../../../shared/components/Ventana.jsx";
import { formatoFechaCorta } from "../../../shared/utils/formatoFecha.js";
import { idYoutube } from "../utils/idYoutube.js";
import "./Webinars.css";

function ReproductorWebinar({ video, alCerrar }) {
  const id = idYoutube(video.enlace);
  const detalle = [video.disertante, video.categoria, video.fecha && formatoFechaCorta(video.fecha)].filter(Boolean).join(" · ");

  return (
    <Ventana titulo={video.titulo} alCerrar={alCerrar} ancho="ancha">
      <div className="reproductor__video">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={video.titulo}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
      <div className="reproductor__texto">
        <h2 className="reproductor__titulo">{video.titulo}</h2>
        <p className="webinar__detalle">{detalle}</p>
        {video.descripcion && <p className="reproductor__descripcion">{video.descripcion}</p>}
        <a className="reproductor__enlace" href={video.enlace} target="_blank" rel="noopener noreferrer">
          ¿No se reproduce? Ábrelo en YouTube
        </a>
      </div>
    </Ventana>
  );
}

export default ReproductorWebinar;
