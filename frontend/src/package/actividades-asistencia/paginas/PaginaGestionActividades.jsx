// Gestión de actividades (pantalla 13 del Figma): la moderadora crea, edita y elimina capacitaciones, webinars y programas
import Alerta from "../../../shared/components/Alerta.jsx";
import Boton from "../../../shared/components/Boton.jsx";
import PantallaConMenu from "../../../shared/components/PantallaConMenu.jsx";
import FormularioActividad from "../componentes/FormularioActividad.jsx";
import TablaActividades from "../componentes/TablaActividades.jsx";
import useGestionActividades from "../ganchos/useGestionActividades.js";
import "../componentes/GestionActividades.css";

function PaginaGestionActividades() {
  const gestion = useGestionActividades();

  return (
    <PantallaConMenu>
      <header className="gestion-actividades__encabezado">
        <div>
          <h1 className="gestion-actividades__titulo">Gestión de actividades</h1>
          <p className="gestion-actividades__subtitulo">Crea y edita las capacitaciones, webinars y programas.</p>
        </div>
        <Boton onClick={() => gestion.abrir()}>Nueva actividad</Boton>
      </header>

      <Alerta tipo="exito">{gestion.aviso}</Alerta>
      <Alerta>{gestion.error}</Alerta>

      <div className="gestion-actividades__columnas">
        <div>
          {gestion.cargando && <p className="gestion-actividades__vacio">Cargando actividades...</p>}
          {!gestion.cargando && gestion.actividades.length === 0 && <p className="gestion-actividades__vacio">Todavía no hay actividades. Crea la primera.</p>}
          {gestion.actividades.length > 0 && <TablaActividades actividades={gestion.actividades} editando={gestion.editando} alEditar={gestion.abrir} />}
        </div>

        <FormularioActividad
          key={gestion.editando?.id || "nueva"}
          valores={gestion.valores}
          cambiar={gestion.cambiarValor}
          alGuardar={gestion.guardar}
          alEliminar={gestion.eliminar}
          alCancelar={() => gestion.abrir()}
          enviando={gestion.enviando}
          subiendoImagen={gestion.subiendoImagen}
          mensajeImagen={gestion.mensajeImagen}
          alElegirImagen={gestion.elegirImagen}
          alQuitarImagen={gestion.quitarImagen}
          editando={gestion.editando}
          facilitadores={gestion.facilitadores}
        />
      </div>
    </PantallaConMenu>
  );
}

export default PaginaGestionActividades;
