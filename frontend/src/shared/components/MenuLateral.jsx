// Menú lateral: logo, opciones según el rol, datos de la persona y cerrar sesión (CU-04)
import { NavLink } from "react-router-dom";
import useOpcionesMenu from "../hooks/useOpcionesMenu.js";
import { useSesion } from "../sesion/SesionContexto.jsx";
import Logo from "./Logo.jsx";
import UsuariaMenu from "./UsuariaMenu.jsx";
import "./MenuLateral.css";

function MenuLateral() {
  const { perfil, cerrarSesion } = useSesion();
  const opciones = useOpcionesMenu();

  return (
    <aside className="menu">
      <div className="menu__marca">
        <Logo tamano="pequeno" />
        <div>
          <p className="menu__titulo">Red Mujer</p>
          <p className="menu__lema">Seguimiento de emprendedoras</p>
        </div>
      </div>

      <p className="menu__seccion">Menú</p>
      <nav className="menu__opciones">
        {opciones.map((opcion) => (
          <NavLink key={opcion.ruta} to={opcion.ruta} className="menu__opcion">
            {opcion.texto}
          </NavLink>
        ))}
      </nav>

      <UsuariaMenu {...perfil.usuario} roles={perfil.roles} />
      <button type="button" className="menu__opcion menu__salir" onClick={cerrarSesion}>
        Cerrar sesión
      </button>
    </aside>
  );
}

export default MenuLateral;
