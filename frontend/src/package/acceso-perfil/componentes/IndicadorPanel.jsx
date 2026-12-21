// Tarjeta con un número o dato resumido (ej. actividades inscritas)
import "./Panel.css";

function IndicadorPanel({ etiqueta, valor, detalle }) {
  return (
    <div className="indicador">
      <p className="indicador__etiqueta">{etiqueta}</p>
      <p className="indicador__valor">{valor}</p>
      {detalle && <p className="indicador__detalle">{detalle}</p>}
    </div>
  );
}

export default IndicadorPanel;
