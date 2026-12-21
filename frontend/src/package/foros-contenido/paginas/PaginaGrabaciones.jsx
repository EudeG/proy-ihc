// Webinars grabados (pantalla 06 del Figma): junta el menú, el buscador, las categorías y la lista
import Alerta from "../../../shared/components/Alerta.jsx";
import BotonesFiltro from "../../../shared/components/BotonesFiltro.jsx";
import PantallaConMenu from "../../../shared/components/PantallaConMenu.jsx";
import BuscadorGrabaciones from "../componentes/BuscadorGrabaciones.jsx";
import ReproductorWebinar from "../componentes/ReproductorWebinar.jsx";
import TarjetaWebinar from "../componentes/TarjetaWebinar.jsx";
import useGrabaciones from "../ganchos/useGrabaciones.js";
import "../componentes/Grabaciones.css";
import "../componentes/Webinars.css";

function PaginaGrabaciones() {
  const grabaciones = useGrabaciones();

  return (
    <PantallaConMenu>
      <header className="grabaciones__encabezado">
        <h1 className="grabaciones__titulo">Webinars grabados</h1>
        <p className="grabaciones__subtitulo">Mira las grabaciones de los webinars cuando quieras.</p>
      </header>

      <div className="grabaciones__barra">
        <BuscadorGrabaciones valor={grabaciones.busqueda} alCambiar={grabaciones.cambiarBusqueda} />
        <BotonesFiltro opciones={grabaciones.categorias} elegida={grabaciones.categoria} alElegir={grabaciones.cambiarCategoria} />
      </div>

      <Alerta>{grabaciones.error}</Alerta>
      {grabaciones.cargando && <p className="grabaciones__vacio">Cargando grabaciones...</p>}
      {!grabaciones.cargando && !grabaciones.error && grabaciones.lista.length === 0 && (
        <p className="grabaciones__vacio">No hay grabaciones para mostrar.</p>
      )}

      {grabaciones.lista.length > 0 && (
        <div className="webinars__rejilla">
          {grabaciones.lista.map((video) => (
            <TarjetaWebinar key={video.id} video={video} alAbrir={grabaciones.abrir} />
          ))}
        </div>
      )}
      {grabaciones.viendo && <ReproductorWebinar video={grabaciones.viendo} alCerrar={grabaciones.cerrar} />}
    </PantallaConMenu>
  );
}

export default PaginaGrabaciones;
