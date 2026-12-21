// Gancho (hook): lógica de "Mi negocio" (CU-07 registrar y editar, CU-08 ver etapa e historial)
import { useEffect, useState } from "react";
import { crearNegocioApi, editarNegocioApi, obtenerMisNegociosApi, obtenerReglasApi } from "../servicios/negocioServicio.js";
import { calcularEtapa } from "../utils/calcularEtapa.js";

const VALORES_INICIALES = { nombre: "", rubro: "", cargo: "", empleados: "0", tieneTurnos: "No", interesaCredito: false };

// Pasa el negocio guardado a los valores del formulario (los campos de texto no aceptan null)
const aValores = (negocio) => ({
  nombre: negocio.nombre,
  rubro: negocio.rubro || "",
  cargo: negocio.cargo || "",
  empleados: String(negocio.empleados),
  tieneTurnos: negocio.tieneTurnos ? "Sí" : "No",
  interesaCredito: negocio.interesaCredito,
});

function useNegocio() {
  const [negocio, setNegocio] = useState(null); // el negocio guardado (null si aún no registró ninguno)
  const [valores, setValores] = useState(VALORES_INICIALES);
  const [error, setError] = useState("");
  const [aviso, setAviso] = useState("");
  const [limite, setLimite] = useState(15); // hasta cuántas personas es pequeña
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);

  // Trae el negocio guardado (con su etapa e historial) y llena el formulario
  const cargar = async () => {
    const [guardado] = await obtenerMisNegociosApi();
    setNegocio(guardado || null);
    if (guardado) setValores(aValores(guardado));
  };

  useEffect(() => {
    obtenerReglasApi()
      .then((reglas) => setLimite(reglas.limitePequena))
      .catch(() => {}); // si falla se usa 15; no vale la pena avisar
    cargar()
      .catch((fallo) => setError(fallo.message))
      .finally(() => setCargando(false));
  }, []);

  const cambiar = (evento) => {
    const { name, value, type, checked } = evento.target;
    setValores({ ...valores, [name]: type === "checkbox" ? checked : value });
  };

  const guardar = async (evento) => {
    evento.preventDefault();
    setError("");
    setAviso("");
    setGuardando(true);
    try {
      const datos = { ...valores, empleados: Number(valores.empleados), tieneTurnos: valores.tieneTurnos === "Sí" };
      if (negocio) await editarNegocioApi(negocio.id, datos);
      else await crearNegocioApi(datos);
      await cargar(); // vuelve a pedirlo para mostrar la etapa que calculó el backend
      setAviso("Datos guardados");
    } catch (fallo) {
      setError(fallo.message);
    } finally {
      setGuardando(false);
    }
  };

  // La etapa que tendría con lo que está escrito ahora (se guarda recién al presionar "Guardar cambios")
  const empleados = Number(valores.empleados);
  const etapaPrevista = Number.isInteger(empleados) && empleados >= 0 ? calcularEtapa(empleados, valores.tieneTurnos === "Sí", limite) : null;

  return { negocio, limite, etapaPrevista, valores, cambiar, guardar, error, aviso, cargando, guardando };
}

export default useNegocio;
