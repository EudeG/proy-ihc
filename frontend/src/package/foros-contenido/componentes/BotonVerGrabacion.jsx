// Botón que abre la grabación en YouTube, en otra pestaña
import "./Grabaciones.css";

// Solo se abren enlaces web (http o https)
const esEnlaceWeb = (enlace) => /^https?:\/\//i.test(enlace);

function BotonVerGrabacion({ enlace, alVer }) {
  if (!esEnlaceWeb(enlace)) return null;

  return (
    <a className="boton boton--secundario" href={enlace} target="_blank" rel="noopener noreferrer" onClick={alVer}>
      Ver grabación
    </a>
  );
}

export default BotonVerGrabacion;
