// Tarjeta "Historial": cuándo se registró el negocio y cada vez que cambió de etapa
import { formatoMes } from "../../../shared/utils/formatoFecha.js";
import { ETAPA_EN_FRASE } from "../datos/etapasNegocio.js";
import "./Negocio.css";

function HistorialEtapas({ historial = [] }) {
  return (
    <section className="negocio__tarjeta">
      <h2 className="negocio__titulo-tarjeta">Historial</h2>
      {historial.length === 0 && <p className="negocio__nota">Aún no hay movimientos.</p>}
      {historial.map((registro, posicion) => (
        <div className="historial__fila" key={registro.id}>
          <span>
            {posicion === 0 ? "Registro como" : "Cambio a"} {ETAPA_EN_FRASE[registro.etapa]}
          </span>
          <span className="historial__fecha">{formatoMes(registro.createdAt)}</span>
        </div>
      ))}
    </section>
  );
}

export default HistorialEtapas;
