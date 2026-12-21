// Panel de inicio (pantalla 03 del Figma). Las emprendedoras ven su resumen;
// el equipo ve el resumen del programa y las herramientas que sus permisos le dejan usar.
import Alerta from "../../../shared/components/Alerta.jsx";
import Boton from "../../../shared/components/Boton.jsx";
import PantallaConMenu from "../../../shared/components/PantallaConMenu.jsx";
import { useSesion } from "../../../shared/sesion/SesionContexto.jsx";
import IndicadorPanel from "../componentes/IndicadorPanel.jsx";
import PanelEquipo from "../componentes/PanelEquipo.jsx";
import ProximasActividades from "../componentes/ProximasActividades.jsx";
import ResumenNegocio from "../componentes/ResumenNegocio.jsx";
import { NOMBRE_ETAPA } from "../datos/etapasNegocio.js";
import usePanelEquipo from "../ganchos/usePanelEquipo.js";
import usePanelInicio from "../ganchos/usePanelInicio.js";
import "../componentes/Panel.css";

function PaginaPanel() {
  const { perfil, tieneRol, tienePermiso } = useSesion();
  const esEmprendedora = tieneRol("emprendedora");
  const verReportes = tienePermiso("reportes.ver");
  const { datos, error } = usePanelInicio(esEmprendedora);
  const { datos: datosEquipo, error: errorEquipo } = usePanelEquipo(!esEmprendedora, verReportes);

  const subtitulo = esEmprendedora
    ? "Este es el resumen de tu avance en Red Mujer."
    : verReportes
      ? "Este es el resumen del programa Red Mujer."
      : "Elige una herramienta para empezar.";

  return (
    <PantallaConMenu>
      <header className="panel__encabezado">
        <div>
          <h1 className="panel__titulo">Hola, {perfil.usuario.nombres}</h1>
          <p className="panel__subtitulo">{subtitulo}</p>
        </div>
        {esEmprendedora && <Boton hacia="/actividades">Ver actividades</Boton>}
      </header>

      <Alerta>{error || errorEquipo}</Alerta>

      {datosEquipo && <PanelEquipo datos={datosEquipo} />}

      {datos && (
        <>
          <div className="panel__indicadores">
            <IndicadorPanel etiqueta="Actividades inscritas" valor={datos.inscritas} />
            <IndicadorPanel etiqueta="Certificados" valor={datos.certificados} />
            <IndicadorPanel
              etiqueta="Tamaño de mi negocio"
              valor={datos.negocio ? NOMBRE_ETAPA[datos.negocio.etapa] : "Sin registrar"}
            />
          </div>
          <div className="panel__columnas">
            <ProximasActividades actividades={datos.proximas} />
            <ResumenNegocio negocio={datos.negocio} />
          </div>
        </>
      )}
    </PantallaConMenu>
  );
}

export default PaginaPanel;
