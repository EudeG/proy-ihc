// Parte de abajo del menú: iniciales, nombre y rol de quien tiene la sesión
import { iniciales } from "../utils/iniciales.js";

function UsuariaMenu({ nombres, apellidos, roles }) {
  return (
    <div className="menu__usuaria">
      <div className="menu__avatar">{iniciales(nombres, apellidos)}</div>
      <div>
        <p className="menu__nombre">{`${nombres} ${apellidos || ""}`}</p>
        <p className="menu__rol">{roles.join(", ")}</p>
      </div>
    </div>
  );
}

export default UsuariaMenu;
