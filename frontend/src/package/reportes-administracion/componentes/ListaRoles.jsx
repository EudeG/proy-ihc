// Lista de roles de la izquierda: al tocar uno se ven sus permisos
import Etiqueta from "../../../shared/components/Etiqueta.jsx";
import "./RolesPermisos.css";

const mayuscula = (texto) => texto.charAt(0).toUpperCase() + texto.slice(1);

function ListaRoles({ roles, seleccionado, tieneCambios, alSeleccionar }) {
  return (
    <nav className="roles__lista" aria-label="Roles">
      <h2 className="roles__lista-titulo">Roles</h2>
      {roles.map((rol) => (
        <button
          type="button"
          key={rol.id}
          className={`roles__rol${rol.id === seleccionado ? " roles__rol--activo" : ""}`}
          aria-current={rol.id === seleccionado ? "true" : undefined}
          onClick={() => alSeleccionar(rol.id)}
        >
          <span>{mayuscula(rol.nombre)}</span>
          {tieneCambios(rol) && <Etiqueta>Sin guardar</Etiqueta>}
        </button>
      ))}
    </nav>
  );
}

export default ListaRoles;
