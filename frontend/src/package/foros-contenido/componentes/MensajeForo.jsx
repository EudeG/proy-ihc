// Un mensaje del foro: avatar, nombre, rol, fecha y texto. Quien puede moderar ve el botón "Ocultar".
import { useState } from "react";
import { formatoDiaRelativo } from "../../../shared/utils/formatoFecha.js";
import { iniciales } from "../../../shared/utils/iniciales.js";

const conMayuscula = (texto) => texto.charAt(0).toUpperCase() + texto.slice(1);

function MensajeForo({ mensaje, puedeModerar, alOcultar, enviando }) {
  const [confirmando, setConfirmando] = useState(false); // pide confirmar antes de ocultar
  const { nombres, apellidos } = mensaje.usuario;

  return (
    <article className="mensaje">
      <div className="mensaje__avatar">{iniciales(nombres, apellidos)}</div>
      <div className="mensaje__cuerpo">
        <p className="mensaje__autor">
          <span className="mensaje__nombre">{`${nombres} ${apellidos || ""}`}</span>
          {mensaje.rol && <span className="mensaje__rol">{conMayuscula(mensaje.rol)}</span>}
          <span className="mensaje__fecha">{formatoDiaRelativo(mensaje.createdAt)}</span>
        </p>
        <p className="mensaje__texto">{mensaje.texto}</p>

        {puedeModerar && !confirmando && (
          <button type="button" className="mensaje__ocultar" onClick={() => setConfirmando(true)}>
            Ocultar
          </button>
        )}
        {puedeModerar && confirmando && (
          <p className="mensaje__confirmar">
            ¿Ocultar este mensaje? Dejará de verse en el foro.
            <button type="button" className="mensaje__ocultar" disabled={enviando} onClick={alOcultar}>
              Sí, ocultar
            </button>
            <button type="button" className="mensaje__ocultar" onClick={() => setConfirmando(false)}>
              Cancelar
            </button>
          </p>
        )}
      </div>
    </article>
  );
}

export default MensajeForo;
