// Catálogo de actividades (pantalla 04 del Figma): junta el menú, los filtros, las tarjetas y la lógica
import Alerta from "../../../shared/components/Alerta.jsx";
import BotonesFiltro from "../../../shared/components/BotonesFiltro.jsx";
import PantallaConMenu from "../../../shared/components/PantallaConMenu.jsx";
import { useSesion } from "../../../shared/sesion/SesionContexto.jsx";
import TarjetaActividad from "../componentes/TarjetaActividad.jsx";
import { FILTROS } from "../datos/tiposActividad.js";
import useCatalogo from "../ganchos/useCatalogo.js";
import "../componentes/Catalogo.css";

function PaginaActividades() {
  const { tieneRol } = useSesion();
  const catalogo = useCatalogo();

  return (
    <PantallaConMenu>
      <header className="catalogo__encabezado">
        <h1 className="catalogo__titulo">Actividades</h1>
        <p className="catalogo__subtitulo">Capacitaciones presenciales, webinars y programas con Unifranz.</p>
      </header>

      <BotonesFiltro opciones={FILTROS} elegida={catalogo.filtro} alElegir={catalogo.cambiarFiltro} />
      <Alerta>{catalogo.error}</Alerta>

      {catalogo.cargando && <p className="catalogo__vacio">Cargando actividades...</p>}
      {!catalogo.cargando && catalogo.lista.length === 0 && (
        <p className="catalogo__vacio">No hay actividades para mostrar.</p>
      )}

      <div className="catalogo__tarjetas">
        {catalogo.lista.map((actividad) => (
          <TarjetaActividad
            key={actividad.id}
            actividad={actividad}
            inscrita={catalogo.inscritas.has(actividad.id)}
            procesando={catalogo.procesando === actividad.id}
            puedeInscribirse={tieneRol("emprendedora")}
            alPulsar={() => catalogo.cambiarInscripcion(actividad)}
          />
        ))}
      </div>
    </PantallaConMenu>
  );
}

export default PaginaActividades;
