// Avance de la meta anual de emprendedoras atendidas (CU-31)
import { anchoBarra } from "../utils/formatoIndicadores.js";
import "./Reportes.css";

function MetaAnual({ meta }) {
  return (
    <section className="reportes__tarjeta">
      <h2 className="reportes__tarjeta-titulo">Meta {meta.anio}</h2>

      {meta.meta === null ? (
        <p className="reportes__vacio">Todavía no se definió la meta de {meta.anio}.</p>
      ) : (
        <>
          <p className="reportes__meta-texto">
            <strong>{meta.atendidas}</strong> de {meta.meta} emprendedoras atendidas ({meta.porcentaje}%)
          </p>
          <div className="reportes__barra-pista">
            <div className="reportes__barra-relleno" style={{ width: `${anchoBarra(meta.atendidas, meta.meta)}%` }} />
          </div>
        </>
      )}
    </section>
  );
}

export default MetaAnual;
