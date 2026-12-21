// Los cuatro números principales del programa (pantalla 10 del Figma)
import { porcentajeTexto } from "../utils/formatoIndicadores.js";
import "./Reportes.css";

function Tarjeta({ etiqueta, valor, detalle }) {
  return (
    <div className="reportes__indicador">
      <p className="reportes__indicador-etiqueta">{etiqueta}</p>
      <p className="reportes__indicador-valor">{valor}</p>
      {detalle && <p className="reportes__indicador-detalle">{detalle}</p>}
    </div>
  );
}

function TarjetasIndicadores({ datos }) {
  return (
    <div className="reportes__indicadores">
      <Tarjeta etiqueta="Registradas" valor={datos.totalUsuarias} detalle={`${datos.totalActividades} actividades`} />
      <Tarjeta etiqueta="Asistencia promedio" valor={porcentajeTexto(datos.totalAsistencias, datos.totalInscripciones)} detalle={`${datos.totalAsistencias} de ${datos.totalInscripciones} inscripciones`} />
      <Tarjeta etiqueta="Certificados emitidos" valor={datos.totalCertificados} />
      <Tarjeta etiqueta="Interesadas en crédito" valor={datos.interesadas} detalle={`${datos.conCredito} ya tienen crédito`} />
    </div>
  );
}

export default TarjetasIndicadores;
