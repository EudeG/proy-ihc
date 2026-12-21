// Panel para cambiar los roles de la usuaria elegida (una casilla por rol)
import Boton from "../../../shared/components/Boton.jsx";
import Casilla from "../../../shared/components/Casilla.jsx";
import { nombreRol } from "../utils/filtrarUsuarias.js";
import "./Usuarias.css";

function FormularioRolesUsuaria({ usuaria, roles, elegidos, soyYo, enviando, alCambiar, alGuardar, alCancelar }) {
  return (
    <form className="usuarias__panel" onSubmit={alGuardar}>
      <h2 className="usuarias__panel-titulo">Roles de {usuaria.nombres}</h2>
      <p className="usuarias__panel-ayuda">
        {usuaria.nombres} {usuaria.apellidos} · {usuaria.correo}
      </p>

      <div className="usuarias__casillas">
        {roles.map((rol) => (
          <Casilla key={rol} nombre={rol} marcada={elegidos.includes(rol)} deshabilitada={soyYo && rol === "administradora"} alCambiar={(evento) => alCambiar(rol, evento.target.checked)}>
            {nombreRol(rol)}
          </Casilla>
        ))}
      </div>
      {soyYo && <p className="usuarias__nota">No puedes quitarte a ti misma el rol de administradora.</p>}
      {elegidos.length === 0 && <p className="usuarias__nota">Elige al menos un rol.</p>}

      <div className="usuarias__acciones">
        <Boton type="submit" cargando={enviando} deshabilitado={elegidos.length === 0}>
          Guardar roles
        </Boton>
        <Boton variante="secundario" onClick={alCancelar}>
          Cancelar
        </Boton>
      </div>
    </form>
  );
}

export default FormularioRolesUsuaria;
