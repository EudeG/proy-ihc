// Deja solo las usuarias que coinciden con lo escrito (nombre, correo o cédula, sin importar tildes) y con el rol elegido
import { normalizarTexto } from "../../../shared/utils/normalizarTexto.js";

export const filtrarUsuarias = (usuarias, busqueda, rol) => {
  const texto = normalizarTexto(busqueda.trim());

  return usuarias.filter((usuaria) => {
    const coincideRol = rol === "todas" || usuaria.roles.includes(rol);
    const datos = `${usuaria.nombres} ${usuaria.apellidos} ${usuaria.correo} ${usuaria.ci}`;
    return coincideRol && normalizarTexto(datos).includes(texto);
  });
};

// "moderadora" -> "Moderadora"
export const nombreRol = (rol) => rol.charAt(0).toUpperCase() + rol.slice(1);
