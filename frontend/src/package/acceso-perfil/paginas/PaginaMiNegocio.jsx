// Mi negocio (pantalla 05 del Figma): junta el menú, las tarjetas y la lógica de useNegocio
import Alerta from "../../../shared/components/Alerta.jsx";
import Boton from "../../../shared/components/Boton.jsx";
import PantallaConMenu from "../../../shared/components/PantallaConMenu.jsx";
import CreditoNegocio from "../componentes/CreditoNegocio.jsx";
import DatosNegocio from "../componentes/DatosNegocio.jsx";
import EtapaNegocio from "../componentes/EtapaNegocio.jsx";
import HistorialEtapas from "../componentes/HistorialEtapas.jsx";
import useNegocio from "../ganchos/useNegocio.js";
import "../componentes/Negocio.css";

function PaginaMiNegocio() {
  const { negocio, limite, etapaPrevista, valores, cambiar, guardar, error, aviso, cargando, guardando } = useNegocio();

  return (
    <PantallaConMenu>
      <form onSubmit={guardar}>
        <header className="negocio__encabezado">
          <div>
            <h1 className="negocio__titulo">Mi negocio</h1>
            <p className="negocio__subtitulo">Edita los datos de tu negocio y guarda los cambios. La etapa (micro, pequeña o PyME) se calcula sola con tus empleados y turnos.</p>
          </div>
          <Boton type="submit" cargando={guardando}>
            Guardar cambios
          </Boton>
        </header>

        <Alerta tipo="exito">{aviso}</Alerta>
        <Alerta>{error}</Alerta>

        {cargando ? (
          <p className="negocio__nota">Cargando tu negocio...</p>
        ) : (
          <div className="negocio__columnas">
            <DatosNegocio valores={valores} cambiar={cambiar} />
            <div className="negocio__columna-derecha">
              <EtapaNegocio guardada={negocio?.etapa} prevista={etapaPrevista} limite={limite} />
              <CreditoNegocio activado={valores.interesaCredito} cambiar={cambiar} />
              <HistorialEtapas historial={negocio?.historialEtapas} />
            </div>
          </div>
        )}
      </form>
    </PantallaConMenu>
  );
}

export default PaginaMiNegocio;
