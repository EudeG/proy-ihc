// Campo para elegir una imagen: muestra la vista previa, deja cambiarla o quitarla.
// url: dirección de la imagen ya subida ("" si no hay); alElegir recibe el archivo; alQuitar borra la imagen;
// mensaje: { tipo: "exito" | "error", texto } que se muestra aquí mismo, junto al campo.
import { useRef } from "react";
import { imagenNube } from "../utils/imagenNube.js";
import Boton from "./Boton.jsx";
import "./CampoImagen.css";

function CampoImagen({ etiqueta, url, subiendo, mensaje, alElegir, alQuitar, ayuda }) {
  const entrada = useRef(null);

  const alCambiar = (evento) => {
    const archivo = evento.target.files[0];
    evento.target.value = ""; // para poder elegir el mismo archivo otra vez
    if (archivo) alElegir(archivo);
  };

  return (
    <div className="campo-imagen">
      <span className="campo__etiqueta">{etiqueta}</span>
      {url && <img className="campo-imagen__vista" src={imagenNube(url, 480)} alt="Vista previa" />}
      <div className="campo-imagen__botones">
        <Boton variante="secundario" cargando={subiendo} onClick={() => entrada.current.click()}>
          {url ? "Cambiar imagen" : "Subir imagen"}
        </Boton>
        {url && !subiendo && (
          <button type="button" className="campo-imagen__quitar" onClick={alQuitar}>
            Quitar
          </button>
        )}
      </div>
      <input ref={entrada} type="file" accept="image/png,image/jpeg,image/webp" hidden onChange={alCambiar} />
      {subiendo && <p className="campo-imagen__mensaje">Subiendo imagen...</p>}
      {mensaje && !subiendo && (
        <p className={`campo-imagen__mensaje campo-imagen__mensaje--${mensaje.tipo}`} role="status">
          {mensaje.texto}
        </p>
      )}
      {ayuda && <p className="campo-imagen__ayuda">{ayuda}</p>}
    </div>
  );
}

export default CampoImagen;
