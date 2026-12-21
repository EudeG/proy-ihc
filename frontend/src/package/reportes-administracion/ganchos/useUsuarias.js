// Gancho (hook): lógica de la pantalla de usuarias (CU-28 ver usuarias y cambiar sus roles)
import { useCallback, useEffect, useState } from "react";
import { useSesion } from "../../../shared/sesion/SesionContexto.jsx";
import { ORDEN_ROLES } from "../datos/nombresPermisos.js";
import { obtenerRolesApi } from "../servicios/rolServicio.js";
import { guardarRolesUsuariaApi, obtenerUsuariasApi } from "../servicios/usuarioServicio.js";
import { filtrarUsuarias, nombreRol } from "../utils/filtrarUsuarias.js";

function useUsuarias() {
  const { perfil, recargarPerfil } = useSesion();
  const [usuarias, setUsuarias] = useState([]);
  const [roles, setRoles] = useState([]); // nombres de los roles que existen
  const [busqueda, setBusqueda] = useState("");
  const [rolFiltro, setRolFiltro] = useState("todas");
  const [editando, setEditando] = useState(null); // la usuaria a la que se le cambian los roles
  const [rolesElegidos, setRolesElegidos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [enviando, setEnviando] = useState(false);
  const [aviso, setAviso] = useState("");
  const [error, setError] = useState("");

  const recargar = useCallback(async () => setUsuarias(await obtenerUsuariasApi()), []);

  useEffect(() => {
    Promise.all([recargar(), obtenerRolesApi()])
      .then(([, lista]) => {
        const nombres = lista.map((rol) => rol.nombre);
        setRoles(ORDEN_ROLES.filter((nombre) => nombres.includes(nombre)).concat(nombres.filter((nombre) => !ORDEN_ROLES.includes(nombre))));
      })
      .catch((fallo) => setError(fallo.message))
      .finally(() => setCargando(false));
  }, [recargar]);

  const abrir = (usuaria) => {
    setAviso("");
    setError("");
    setEditando(usuaria);
    setRolesElegidos(usuaria ? usuaria.roles : []);
  };

  const cambiarRol = (rol, marcado) => setRolesElegidos(marcado ? [...rolesElegidos, rol] : rolesElegidos.filter((r) => r !== rol));

  const guardar = async (evento) => {
    evento.preventDefault();
    setAviso("");
    setError("");
    setEnviando(true);
    try {
      await guardarRolesUsuariaApi(editando.id, roles.filter((rol) => rolesElegidos.includes(rol)));
      await recargar();
      if (editando.id === perfil.usuario.id) await recargarPerfil(); // cambió sus propios roles
      setAviso(`Roles de ${editando.nombres} actualizados.`);
      setEditando(null);
    } catch (fallo) {
      setError(fallo.message);
    } finally {
      setEnviando(false);
    }
  };

  const filtros = [{ clave: "todas", texto: "Todas" }, ...roles.map((rol) => ({ clave: rol, texto: nombreRol(rol) }))];

  return {
    lista: filtrarUsuarias(usuarias, busqueda, rolFiltro),
    total: usuarias.length,
    roles,
    filtros,
    busqueda,
    rolFiltro,
    editando,
    rolesElegidos,
    soyYo: editando?.id === perfil.usuario.id,
    cargando,
    enviando,
    aviso,
    error,
    cambiarBusqueda: setBusqueda,
    cambiarFiltro: setRolFiltro,
    abrir,
    cambiarRol,
    guardar,
  };
}

export default useUsuarias;
