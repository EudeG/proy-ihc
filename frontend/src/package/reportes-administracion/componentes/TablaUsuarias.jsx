// Lista de usuarias: nombre, correo, roles, etapa del negocio y botón para cambiar sus roles
import Boton from "../../../shared/components/Boton.jsx";
import Etiqueta from "../../../shared/components/Etiqueta.jsx";
import { NOMBRE_ETAPA } from "../../acceso-perfil/datos/etapasNegocio.js";
import { nombreRol } from "../utils/filtrarUsuarias.js";
import "./Usuarias.css";

function TablaUsuarias({ usuarias, editando, alEditar }) {
  return (
    <div className="usuarias__tabla" role="table">
      <div className="usuarias__fila usuarias__fila--cabecera" role="row">
        <span role="columnheader">Nombre</span>
        <span role="columnheader">Correo</span>
        <span role="columnheader">Rol</span>
        <span role="columnheader">Etapa</span>
        <span role="columnheader">Acción</span>
      </div>

      {usuarias.map((usuaria) => {
        const claseFila = `usuarias__fila${editando?.id === usuaria.id ? " usuarias__fila--editando" : ""}`;

        return (
          <div className={claseFila} role="row" key={usuaria.id}>
            <div>
              <p className="usuarias__nombre">
                {usuaria.nombres} {usuaria.apellidos}
              </p>
              <p className="usuarias__ci">CI {usuaria.ci}</p>
            </div>
            <span className="usuarias__correo" title={usuaria.correo}>
              {usuaria.correo}
            </span>
            <div className="usuarias__roles">
              {usuaria.roles.map((rol) => (
                <Etiqueta key={rol}>{nombreRol(rol)}</Etiqueta>
              ))}
            </div>
            <span>{NOMBRE_ETAPA[usuaria.etapa] || "—"}</span>
            <span>
              <Boton variante="secundario" onClick={() => alEditar(usuaria)}>
                Editar
              </Boton>
            </span>
          </div>
        );
      })}
    </div>
  );
}

export default TablaUsuarias;
