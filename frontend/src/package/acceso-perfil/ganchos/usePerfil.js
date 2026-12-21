// Gancho (hook): editar mis datos personales (CU-06)
import { useState } from "react";
import { useSesion } from "../../../shared/sesion/SesionContexto.jsx";
import { actualizarPerfilApi } from "../servicios/perfilServicio.js";

// El backend manda null en lo que nunca se llenó; los campos del formulario necesitan texto
const texto = (dato) => dato ?? "";

function usePerfil() {
  const { perfil, recargarPerfil } = useSesion();
  const usuario = perfil.usuario;

  const [valores, setValores] = useState({
    nombres: texto(usuario.nombres),
    apellidos: texto(usuario.apellidos),
    ci: texto(usuario.ci),
    celular: texto(usuario.celular),
    rangoEdad: texto(usuario.rangoEdad),
    departamento: texto(usuario.departamento),
    zona: texto(usuario.zona),
    gradoInstruccion: texto(usuario.gradoInstruccion),
    relacionBanco: texto(usuario.relacionBanco),
    ocupacion: texto(usuario.ocupacion),
    participoAntes: Boolean(usuario.participoAntes),
  });
  const [enviando, setEnviando] = useState(false);
  const [aviso, setAviso] = useState("");
  const [error, setError] = useState("");

  // Las casillas guardan true/false; los demás campos guardan el texto
  const cambiar = (evento) => {
    const { name, value, type, checked } = evento.target;
    setValores({ ...valores, [name]: type === "checkbox" ? checked : value });
  };

  const guardar = async (evento) => {
    evento.preventDefault();
    setAviso("");
    setError("");

    if (!valores.nombres.trim()) return setError("Escribe tus nombres");
    if (!valores.apellidos.trim()) return setError("Escribe tus apellidos");

    setEnviando(true);
    try {
      await actualizarPerfilApi(valores);
      await recargarPerfil(); // para que el menú muestre el nombre nuevo
      setAviso("Tus datos se guardaron.");
    } catch (fallo) {
      setError(fallo.message);
    } finally {
      setEnviando(false);
    }
  };

  return { valores, correo: usuario.correo, enviando, aviso, error, cambiar, guardar };
}

export default usePerfil;
