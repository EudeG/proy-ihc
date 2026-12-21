// Roles y permisos (pantalla 09 del Figma): la administradora elige un rol y enciende o apaga lo que puede hacer
import Alerta from "../../../shared/components/Alerta.jsx";
import Boton from "../../../shared/components/Boton.jsx";
import PantallaConMenu from "../../../shared/components/PantallaConMenu.jsx";
import ListaRoles from "../componentes/ListaRoles.jsx";
import PermisosDelRol from "../componentes/PermisosDelRol.jsx";
import useRolesPermisos from "../ganchos/useRolesPermisos.js";
import "../componentes/RolesPermisos.css";

function PaginaRolesPermisos() {
  const roles = useRolesPermisos();

  return (
    <PantallaConMenu>
      <header className="roles__encabezado">
        <div>
          <h1 className="roles__titulo">Roles y permisos</h1>
          <p className="roles__subtitulo">Cada cambio se aplica de inmediato, sin tocar el código.</p>
        </div>
        <Boton cargando={roles.enviando} deshabilitado={!roles.hayCambios} onClick={roles.guardar}>
          Guardar permisos
        </Boton>
      </header>

      <Alerta tipo="exito">{roles.aviso}</Alerta>
      <Alerta>{roles.error}</Alerta>

      {roles.cargando && <p className="roles__vacio">Cargando roles...</p>}

      {roles.rol && (
        <div className="roles__columnas">
          <ListaRoles roles={roles.roles} seleccionado={roles.rol.id} tieneCambios={roles.tieneCambios} alSeleccionar={roles.seleccionar} />
          <PermisosDelRol rol={roles.rol} permisos={roles.permisos} activos={roles.permisosDe(roles.rol)} alCambiar={roles.cambiarPermiso} />
        </div>
      )}
    </PantallaConMenu>
  );
}

export default PaginaRolesPermisos;
