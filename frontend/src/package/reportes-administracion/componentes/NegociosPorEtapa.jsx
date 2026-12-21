// Barras con la cantidad de negocios micro, pequeños y PyME
import { NOMBRE_ETAPA } from "../../acceso-perfil/datos/etapasNegocio.js";
import { anchoBarra } from "../utils/formatoIndicadores.js";
import "./Reportes.css";

function NegociosPorEtapa({ porEtapa, total }) {
  return (
    <section className="reportes__tarjeta">
      <h2 className="reportes__tarjeta-titulo">Negocios por etapa</h2>
      {total === 0 && <p className="reportes__vacio">Todavía no hay negocios registrados con estos filtros.</p>}

      {Object.keys(NOMBRE_ETAPA).map((etapa) => (
        <div className="reportes__barra-fila" key={etapa}>
          <span>{NOMBRE_ETAPA[etapa]}</span>
          <div className="reportes__barra-pista">
            <div className="reportes__barra-relleno" style={{ width: `${anchoBarra(porEtapa[etapa], total)}%` }} />
          </div>
          <span className="reportes__barra-numero">{porEtapa[etapa]}</span>
        </div>
      ))}
    </section>
  );
}

export default NegociosPorEtapa;
