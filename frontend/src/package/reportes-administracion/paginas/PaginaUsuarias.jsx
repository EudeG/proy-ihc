// Usuarias (pantalla 12 del Figma): la administradora busca a una usuaria, ve sus roles y los cambia
import Alerta from "../../../shared/components/Alerta.jsx";
import BotonesFiltro from "../../../shared/components/BotonesFiltro.jsx";
import PantallaConMenu from "../../../shared/components/PantallaConMenu.jsx";
import FormularioRolesUsuaria from "../componentes/FormularioRolesUsuaria.jsx";
import TablaUsuarias from "../componentes/TablaUsuarias.jsx";
import useUsuarias from "../ganchos/useUsuarias.js";
import "../componentes/Usuarias.css";

function PaginaUsuarias() {
  const usuarias = useUsuarias();

  return (
    <PantallaConMenu>
      <header className="usuarias__encabezado">
        <h1 className="usuarias__titulo">Usuarias</h1>
        <p className="usuarias__subtitulo">Consulta quién está registrada y qué roles tiene.</p>
      </header>

      <div className="usuarias__barra">
        <input
          className="usuarias__buscador"
          type="search"
          value={usuarias.busqueda}
          onChange={(evento) => usuarias.cambiarBusqueda(evento.target.value)}
          placeholder="Buscar por nombre, correo o cédula"
          aria-label="Buscar usuarias"
        />
        <BotonesFiltro opciones={usuarias.filtros} elegida={usuarias.rolFiltro} alElegir={usuarias.cambiarFiltro} />
      </div>

      <Alerta tipo="exito">{usuarias.aviso}</Alerta>
      <Alerta>{usuarias.error}</Alerta>

      {usuarias.cargando && <p className="usuarias__vacio">Cargando usuarias...</p>}
      {!usuarias.cargando && usuarias.total > 0 && usuarias.lista.length === 0 && <p className="usuarias__vacio">Ninguna usuaria coincide con la búsqueda.</p>}

      {usuarias.lista.length > 0 && (
        <div className={`usuarias__columnas${usuarias.editando ? " usuarias__columnas--editando" : ""}`}>
          <TablaUsuarias usuarias={usuarias.lista} editando={usuarias.editando} alEditar={usuarias.abrir} />

          {usuarias.editando && (
            <FormularioRolesUsuaria
              key={usuarias.editando.id}
              usuaria={usuarias.editando}
              roles={usuarias.roles}
              elegidos={usuarias.rolesElegidos}
              soyYo={usuarias.soyYo}
              enviando={usuarias.enviando}
              alCambiar={usuarias.cambiarRol}
              alGuardar={usuarias.guardar}
              alCancelar={() => usuarias.abrir(null)}
            />
          )}
        </div>
      )}
    </PantallaConMenu>
  );
}

export default PaginaUsuarias;
