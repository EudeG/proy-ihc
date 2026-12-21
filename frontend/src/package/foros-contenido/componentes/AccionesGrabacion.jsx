// "Editar" y "Eliminar" de una grabación; antes de eliminar pide confirmar
import { useState } from "react";
import "./Grabaciones.css";

function AccionesGrabacion({ alEditar, alEliminar, enviando }) {
  const [confirmando, setConfirmando] = useState(false);

  if (confirmando) {
    return (
      <>
        <span className="grabacion__pregunta">¿Eliminar?</span>
        <button type="button" className="grabacion__accion grabacion__accion--peligro" disabled={enviando} onClick={alEliminar}>
          Sí, eliminar
        </button>
        <button type="button" className="grabacion__accion" onClick={() => setConfirmando(false)}>
          Cancelar
        </button>
      </>
    );
  }

  return (
    <>
      <button type="button" className="grabacion__accion" onClick={alEditar}>
        Editar
      </button>
      <button type="button" className="grabacion__accion grabacion__accion--peligro" onClick={() => setConfirmando(true)}>
        Eliminar
      </button>
    </>
  );
}

export default AccionesGrabacion;
