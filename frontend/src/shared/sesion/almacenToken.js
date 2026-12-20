// Guarda el token de la sesión en el navegador (localStorage = memoria del navegador).
// El token es el "pase" que da el backend al iniciar sesión y dura 7 días.
const CLAVE = "red_mujer_token";

export const leerToken = () => localStorage.getItem(CLAVE);
export const guardarToken = (token) => localStorage.setItem(CLAVE, token);
export const borrarToken = () => localStorage.removeItem(CLAVE);
