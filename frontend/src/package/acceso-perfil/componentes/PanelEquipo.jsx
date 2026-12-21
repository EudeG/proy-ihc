// Inicio del equipo de Red Mujer: resumen del programa (si puede ver reportes), próximas actividades y herramientas
import IndicadorPanel from "./IndicadorPanel.jsx";
import MetaAnualPanel from "./MetaAnualPanel.jsx";
import AccesosRapidos from "./AccesosRapidos.jsx";
import ProximasActividades from "./ProximasActividades.jsx";
import "./Panel.css";

function PanelEquipo({ datos }) {
  const { indicadores, proximas } = datos;
  const asistencia = indicadores?.totalInscripciones > 0
    ? `${Math.round((indicadores.totalAsistencias * 100) / indicadores.totalInscripciones)}%`
    : "—";

  return (
    <>
      {indicadores && (
        <div className="panel__indicadores panel__indicadores--cuatro">
          <IndicadorPanel etiqueta="Emprendedoras registradas" valor={indicadores.totalUsuarias} detalle={`${indicadores.totalActividades} actividades`} />
          <IndicadorPanel etiqueta="Asistencia promedio" valor={asistencia} detalle={`${indicadores.totalAsistencias} de ${indicadores.totalInscripciones} inscripciones`} />
          <IndicadorPanel etiqueta="Certificados emitidos" valor={indicadores.totalCertificados} />
          <IndicadorPanel etiqueta="Interesadas en crédito" valor={indicadores.interesadas} detalle={`${indicadores.conCredito} ya tienen crédito`} />
        </div>
      )}

      <div className={indicadores ? "panel__columnas" : "panel__columnas panel__columnas--una"}>
        <ProximasActividades actividades={proximas} />
        {indicadores && <MetaAnualPanel meta={indicadores.metaAnual} />}
      </div>

      <AccesosRapidos />
    </>
  );
}

export default PanelEquipo;
