// Metas y etapas: la administradora define la meta anual y el límite entre pequeña empresa y PyME
import PantallaConMenu from "../../../shared/components/PantallaConMenu.jsx";
import FormularioLimites from "../componentes/FormularioLimites.jsx";
import FormularioMeta from "../componentes/FormularioMeta.jsx";
import useLimitesEtapas from "../ganchos/useLimitesEtapas.js";
import useMetaAnual from "../ganchos/useMetaAnual.js";
import "../componentes/Metas.css";
import "../componentes/Reportes.css";

function PaginaMetas() {
  const metaAnual = useMetaAnual();
  const limites = useLimitesEtapas();

  return (
    <PantallaConMenu>
      <header className="metas__encabezado">
        <h1 className="metas__titulo">Metas y etapas</h1>
        <p className="metas__subtitulo">Define la meta del año y cómo se clasifican los negocios.</p>
      </header>

      <div className="metas__columnas">
        <FormularioMeta metaAnual={metaAnual} />
        <FormularioLimites limites={limites} />
      </div>
    </PantallaConMenu>
  );
}

export default PaginaMetas;
