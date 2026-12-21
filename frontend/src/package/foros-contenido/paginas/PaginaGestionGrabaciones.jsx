// Grabaciones, para quien las gestiona: agregar, editar, eliminar y subir un Excel o CSV (no está en el Figma)
import Alerta from "../../../shared/components/Alerta.jsx";
import Boton from "../../../shared/components/Boton.jsx";
import BotonesFiltro from "../../../shared/components/BotonesFiltro.jsx";
import PantallaConMenu from "../../../shared/components/PantallaConMenu.jsx";
import AccionesGrabacion from "../componentes/AccionesGrabacion.jsx";
import BuscadorGrabaciones from "../componentes/BuscadorGrabaciones.jsx";
import CargaArchivo from "../componentes/CargaArchivo.jsx";
import FilaGrabacion from "../componentes/FilaGrabacion.jsx";
import FormularioGrabacion from "../componentes/FormularioGrabacion.jsx";
import useGestionGrabaciones from "../ganchos/useGestionGrabaciones.js";
import "../componentes/Grabaciones.css";
import "../componentes/GestionGrabaciones.css";

function PaginaGestionGrabaciones() {
  const gestion = useGestionGrabaciones();
  const { grabaciones } = gestion;

  return (
    <PantallaConMenu>
      <header className="gestion__encabezado">
        <div>
          <h1 className="grabaciones__titulo">Grabaciones</h1>
          <p className="grabaciones__subtitulo">Agrega webinars grabados uno por uno o subiendo un Excel o CSV.</p>
        </div>
        <div className="gestion__botones">
          <Boton variante="secundario" onClick={gestion.abrirArchivo}>
            Subir Excel o CSV
          </Boton>
          <Boton onClick={gestion.abrirNueva}>Agregar grabación</Boton>
        </div>
      </header>

      <Alerta tipo="exito">{gestion.aviso}</Alerta>
      <Alerta>{gestion.error || grabaciones.error}</Alerta>

      {gestion.panel === "formulario" && (
        <FormularioGrabacion
          key={gestion.editando?.id || "nueva"}
          valores={gestion.valores}
          cambiar={gestion.cambiarValor}
          alGuardar={gestion.guardar}
          alCancelar={gestion.cerrarPanel}
          enviando={gestion.enviando}
          esEdicion={Boolean(gestion.editando)}
          categorias={grabaciones.nombresCategorias}
        />
      )}
      {gestion.panel === "archivo" && <CargaArchivo carga={gestion.carga} alCerrar={gestion.cerrarPanel} />}

      <div className="grabaciones__barra">
        <BuscadorGrabaciones valor={grabaciones.busqueda} alCambiar={grabaciones.cambiarBusqueda} />
        <BotonesFiltro opciones={grabaciones.categorias} elegida={grabaciones.categoria} alElegir={grabaciones.cambiarCategoria} />
      </div>

      {grabaciones.cargando && <p className="grabaciones__vacio">Cargando grabaciones...</p>}
      {!grabaciones.cargando && grabaciones.lista.length === 0 && <p className="grabaciones__vacio">No hay grabaciones para mostrar.</p>}

      {grabaciones.lista.length > 0 && (
        <div className="grabaciones__lista">
          {grabaciones.lista.map((video) => (
            <FilaGrabacion key={video.id} video={video}>
              <AccionesGrabacion alEditar={() => gestion.abrirEdicion(video)} alEliminar={() => gestion.eliminar(video)} enviando={gestion.enviando} />
            </FilaGrabacion>
          ))}
        </div>
      )}
    </PantallaConMenu>
  );
}

export default PaginaGestionGrabaciones;
