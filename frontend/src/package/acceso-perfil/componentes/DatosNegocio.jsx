// Tarjeta "Datos del negocio": los campos que la emprendedora llena o edita
import CampoSeleccion from "../../../shared/components/CampoSeleccion.jsx";
import CampoTexto from "../../../shared/components/CampoTexto.jsx";
import { OPCIONES_TURNOS } from "../datos/opcionesNegocio.js";
import "./Negocio.css";

function DatosNegocio({ valores, cambiar }) {
  return (
    <section className="negocio__tarjeta">
      <h2 className="negocio__titulo-tarjeta">Datos del negocio</h2>
      <div className="negocio__campos">
        <CampoTexto etiqueta="Nombre del negocio" nombre="nombre" valor={valores.nombre} alCambiar={cambiar} requerido />
        <CampoTexto etiqueta="Rubro" nombre="rubro" valor={valores.rubro} alCambiar={cambiar} placeholder="Ej. Comercio" />
        <CampoTexto etiqueta="Función o cargo" nombre="cargo" valor={valores.cargo} alCambiar={cambiar} placeholder="Ej. Dueña" />
        <CampoTexto etiqueta="Cantidad de empleados" nombre="empleados" tipo="number" valor={valores.empleados} alCambiar={cambiar} requerido />
        <CampoSeleccion etiqueta="¿Trabajas con turnos?" nombre="tieneTurnos" valor={valores.tieneTurnos} alCambiar={cambiar} opciones={OPCIONES_TURNOS} />
      </div>
    </section>
  );
}

export default DatosNegocio;
