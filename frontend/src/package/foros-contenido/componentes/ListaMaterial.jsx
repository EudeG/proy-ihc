// Material ya subido de una actividad: título (abre el enlace), dónde está guardado, fecha y botón para quitarlo
import { useState } from "react";
import Boton from "../../../shared/components/Boton.jsx";
import Etiqueta from "../../../shared/components/Etiqueta.jsx";
import { formatoDiaMes } from "../../../shared/utils/formatoFecha.js";
import { esEnlaceWeb, nombreEnlace } from "../utils/nombreEnlace.js";
import "./Material.css";

function ListaMaterial({ materiales, alQuitar, enviando }) {
  const [confirmando, setConfirmando] = useState(null); // id del material que se está por quitar

  return (
    <section className="material__lista">
      <h2 className="material__lista-titulo">Material subido</h2>
      {materiales.length === 0 && <p className="material__vacio">Todavía no subiste material a esta actividad.</p>}

      {materiales.map((material) => (
        <div className="material__fila" key={material.id}>
          {esEnlaceWeb(material.enlace) ? (
            <a className="material__nombre" href={material.enlace} target="_blank" rel="noopener noreferrer">
              {material.titulo}
            </a>
          ) : (
            <span className="material__nombre">{material.titulo}</span>
          )}
          {esEnlaceWeb(material.enlace) && <Etiqueta>{nombreEnlace(material.enlace)}</Etiqueta>}
          <span className="material__fecha">{formatoDiaMes(material.createdAt)}</span>

          {confirmando === material.id ? (
            <span className="material__confirmar">
              ¿Quitar?{" "}
              <button type="button" className="material__quitar" onClick={() => alQuitar(material).then(() => setConfirmando(null))} disabled={enviando}>
                Sí
              </button>{" "}
              <button type="button" className="material__cancelar" onClick={() => setConfirmando(null)}>
                No
              </button>
            </span>
          ) : (
            <Boton variante="secundario" onClick={() => setConfirmando(material.id)}>
              Quitar
            </Boton>
          )}
        </div>
      ))}
    </section>
  );
}

export default ListaMaterial;
