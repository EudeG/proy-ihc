// Gancho (hook): lógica de "recuperar contraseña" (pide el correo y muestra la respuesta)
import { useState } from "react";
import { recuperarContrasenaApi } from "../servicios/accesoServicio.js";

function useRecuperacion() {
  const [correo, setCorreo] = useState("");
  const [aviso, setAviso] = useState("");
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  const enviar = async (evento) => {
    evento.preventDefault();
    setAviso("");
    setError("");
    setCargando(true);
    try {
      const { mensaje } = await recuperarContrasenaApi(correo);
      setAviso(mensaje);
    } catch (fallo) {
      setError(fallo.message);
    } finally {
      setCargando(false);
    }
  };

  return { correo, cambiar: (evento) => setCorreo(evento.target.value), enviar, aviso, error, cargando };
}

export default useRecuperacion;
