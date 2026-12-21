// Límite que separa a la pequeña empresa de la PyME. Micro y pequeña se separan por reglas (turnos y empleados).
import Alerta from "../../../shared/components/Alerta.jsx";
import Boton from "../../../shared/components/Boton.jsx";
import CampoTexto from "../../../shared/components/CampoTexto.jsx";
import "./Metas.css";

function FormularioLimites({ limites }) {
  return (
    <section className="metas__tarjeta">
      <h2 className="metas__titulo-tarjeta">Límites de las etapas</h2>

      <ul className="metas__reglas">
        <li>
          <strong>Micro:</strong> trabaja sola o con familia, sin turnos.
        </li>
        <li>
          <strong>Pequeña:</strong> tiene turnos o empleados, hasta {limites.guardado || "…"} personas.
        </li>
        <li>
          <strong>PyME:</strong> más de {limites.guardado || "…"} personas.
        </li>
      </ul>

      <Alerta tipo="exito">{limites.aviso}</Alerta>
      <Alerta>{limites.error}</Alerta>

      {!limites.cargando && (
        <form className="metas__formulario" onSubmit={limites.guardar} noValidate>
          <CampoTexto etiqueta="Máximo de personas de una pequeña empresa" nombre="limite" tipo="number" min="1" valor={limites.limite} alCambiar={limites.cambiarLimite} />
          <Boton type="submit" cargando={limites.enviando}>
            Guardar límite
          </Boton>
        </form>
      )}
    </section>
  );
}

export default FormularioLimites;
