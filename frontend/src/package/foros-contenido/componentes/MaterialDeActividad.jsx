// Para quien está inscrita: botón que muestra u oculta el material de la actividad (se pide al abrirlo)
import { useState } from "react";
import { obtenerMaterialesApi } from "../servicios/materialServicio.js";
import { esEnlaceWeb, nombreEnlace } from "../utils/nombreEnlace.js";
import "./Material.css";

function MaterialDeActividad({ actividadId }) {
  const [abierto, setAbierto] = useState(false);
  const [materiales, setMateriales] = useState(null); // null = todavía no se pidió
  const [error, setError] = useState("");

  const alternar = async () => {
    setAbierto(!abierto);
    if (abierto || materiales) return;
    try {
      setMateriales(await obtenerMaterialesApi(actividadId));
    } catch (fallo) {
      setError(fallo.message);
    }
  };

  return (
    <div className="material-actividad">
      <button type="button" className="material-actividad__boton" onClick={alternar} aria-expanded={abierto}>
        {abierto ? "Ocultar material" : "Ver material"}
      </button>

      {abierto && (
        <ul className="material-actividad__lista">
          {error && <li className="material-actividad__vacio">{error}</li>}
          {!error && materiales === null && <li className="material-actividad__vacio">Cargando...</li>}
          {materiales?.length === 0 && <li className="material-actividad__vacio">Todavía no hay material.</li>}
          {materiales?.map((material) => (
            <li key={material.id}>
              {esEnlaceWeb(material.enlace) ? (
                <a href={material.enlace} target="_blank" rel="noopener noreferrer">
                  {material.titulo}
                </a>
              ) : (
                material.titulo
              )}{" "}
              {esEnlaceWeb(material.enlace) && (
                <span className="material-actividad__sitio">· {nombreEnlace(material.enlace)}</span>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default MaterialDeActividad;
