// Gancho (hook): cambiar mi contraseña (pide la actual, por ejemplo la temporal que llegó al correo)
import { useState } from "react";
import { cambiarContrasenaApi } from "../servicios/perfilServicio.js";

const VACIOS = { actual: "", nueva: "", repetida: "" };

function useCambiarContrasena() {
  const [valores, setValores] = useState(VACIOS);
  const [enviando, setEnviando] = useState(false);
  const [aviso, setAviso] = useState("");
  const [error, setError] = useState("");

  const cambiar = (evento) => setValores({ ...valores, [evento.target.name]: evento.target.value });

  const guardar = async (evento) => {
    evento.preventDefault();
    setAviso("");
    setError("");

    if (valores.nueva.length < 8) return setError("La contraseña nueva debe tener al menos 8 caracteres");
    if (valores.nueva !== valores.repetida) return setError("La contraseña nueva y su repetición no son iguales");
    if (valores.nueva === valores.actual) return setError("La contraseña nueva debe ser distinta de la actual");

    setEnviando(true);
    try {
      await cambiarContrasenaApi(valores.actual, valores.nueva);
      setValores(VACIOS);
      setAviso("Contraseña actualizada.");
    } catch (fallo) {
      setError(fallo.message);
    } finally {
      setEnviando(false);
    }
  };

  return { valores, enviando, aviso, error, cambiar, guardar };
}

export default useCambiarContrasena;
