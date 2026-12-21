// Reportes (pantalla 10 del Figma): indicadores del programa, meta del año y descarga del informe de RSE
import Alerta from "../../../shared/components/Alerta.jsx";
import PantallaConMenu from "../../../shared/components/PantallaConMenu.jsx";
import { useSesion } from "../../../shared/sesion/SesionContexto.jsx";
import FiltrosReportes from "../componentes/FiltrosReportes.jsx";
import InformeRse from "../componentes/InformeRse.jsx";
import MetaAnual from "../componentes/MetaAnual.jsx";
import NegociosPorEtapa from "../componentes/NegociosPorEtapa.jsx";
import TarjetasIndicadores from "../componentes/TarjetasIndicadores.jsx";
import useIndicadores from "../ganchos/useIndicadores.js";
import useInformeRse from "../ganchos/useInformeRse.js";
import "../componentes/Reportes.css";

function PaginaReportes() {
  const { tienePermiso } = useSesion();
  const reportes = useIndicadores();
  const informe = useInformeRse();
  const datos = reportes.indicadores;

  return (
    <PantallaConMenu>
      <header className="reportes__encabezado">
        <h1 className="reportes__titulo">Reportes</h1>
        <p className="reportes__subtitulo">Indicadores del programa y reporte para RSE.</p>
      </header>

      <FiltrosReportes filtros={reportes.filtros} alCambiar={reportes.cambiarFiltro} alLimpiar={reportes.limpiarFiltros} hayFiltros={reportes.hayFiltros} />

      <Alerta>{reportes.error}</Alerta>
      {reportes.cargando && !datos && <p className="reportes__vacio">Cargando indicadores...</p>}

      {datos && (
        <>
          <TarjetasIndicadores datos={datos} />
          <div className="reportes__columnas">
            <div className="reportes__izquierda">
              <NegociosPorEtapa porEtapa={datos.porEtapa} total={datos.totalNegocios} />
              <MetaAnual meta={datos.metaAnual} />
            </div>
            <InformeRse informe={informe} puedeDescargar={tienePermiso("reportes.exportar")} />
          </div>
        </>
      )}
    </PantallaConMenu>
  );
}

export default PaginaReportes;
