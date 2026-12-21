// Resumen del negocio de la emprendedora (o aviso para registrarlo)
import Boton from "../../../shared/components/Boton.jsx";
import { NOMBRE_ETAPA } from "../datos/etapasNegocio.js";
import "./Panel.css";

function ResumenNegocio({ negocio }) {
  return (
    <section className="panel__tarjeta">
      <h2 className="panel__tarjeta-titulo">Mi negocio</h2>
      {negocio ? (
        <>
          <p className="negocio__nombre">{negocio.nombre}</p>
          <p className="negocio__rubro">Rubro: {negocio.rubro || "sin indicar"}</p>
          <span className="negocio__etiqueta">{NOMBRE_ETAPA[negocio.etapa]}</span>
        </>
      ) : (
        <>
          <p className="panel__vacio">Aún no registraste tu negocio.</p>
          <Boton variante="secundario" hacia="/mi-negocio">
            Registrar mi negocio
          </Boton>
        </>
      )}
    </section>
  );
}

export default ResumenNegocio;
