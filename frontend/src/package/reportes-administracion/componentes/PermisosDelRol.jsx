// Permisos del rol elegido: una fila con interruptor por cada permiso que existe
import Interruptor from "../../../shared/components/Interruptor.jsx";
import { NOMBRE_PERMISO, PERMISO_FIJO } from "../datos/nombresPermisos.js";
import "./RolesPermisos.css";

const mayuscula = (texto) => texto.charAt(0).toUpperCase() + texto.slice(1);

function PermisosDelRol({ rol, permisos, activos, alCambiar }) {
  return (
    <section className="roles__permisos">
      <h2 className="roles__permisos-titulo">Permisos de {mayuscula(rol.nombre)}</h2>
      <p className="roles__permisos-ayuda">Activa o apaga lo que este rol puede hacer.</p>

      <ul className="roles__permisos-lista">
        {permisos.map((permiso) => {
          const fijo = rol.nombre === PERMISO_FIJO.rol && permiso.clave === PERMISO_FIJO.clave;

          return (
            <li className="roles__permiso" key={permiso.clave}>
              <Interruptor
                nombre={permiso.clave}
                activado={activos.includes(permiso.clave)}
                deshabilitado={fijo}
                alCambiar={(evento) => alCambiar(permiso.clave, evento.target.checked)}
              >
                <span className="roles__permiso-nombre">{NOMBRE_PERMISO[permiso.clave] || permiso.clave}</span>
                <span className="roles__permiso-descripcion">{fijo ? "La administradora siempre lo conserva, para poder seguir cambiando permisos." : permiso.descripcion}</span>
              </Interruptor>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default PermisosDelRol;
