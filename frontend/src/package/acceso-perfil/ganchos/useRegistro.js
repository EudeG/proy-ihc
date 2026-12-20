// Gancho (hook) con la lógica del registro: datos del formulario, envío y errores.
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registrarseApi } from "../servicios/accesoServicio.js";

const VALORES_INICIALES = {
  nombres: "",
  apellidos: "",
  ci: "",
  celular: "",
  correo: "",
  contrasena: "",
  rangoEdad: "",
  departamento: "",
  gradoInstruccion: "",
  relacionBanco: "",
  aceptaDatos: false,
};

function useRegistro() {
  const [valores, setValores] = useState(VALORES_INICIALES);
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);
  const navegar = useNavigate();

  // Las casillas guardan true/false; los demás campos guardan el texto
  const cambiar = (evento) => {
    const { name, value, type, checked } = evento.target;
    setValores({ ...valores, [name]: type === "checkbox" ? checked : value });
  };

  const enviar = async (evento) => {
    evento.preventDefault();
    setError("");
    setCargando(true);
    try {
      await registrarseApi(valores);
      // Cuenta creada: la lleva a iniciar sesión con un aviso
      navegar("/iniciar-sesion", { state: { mensaje: "Cuenta creada. Ya puedes iniciar sesión." } });
    } catch (fallo) {
      setError(fallo.message);
    } finally {
      setCargando(false);
    }
  };

  return { valores, cambiar, enviar, error, cargando };
}

export default useRegistro;
