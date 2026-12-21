// Formulario para crear una actividad o editar una que ya está.
// Eliminar solo aparece si nadie se inscribió (el backend tampoco lo permite si hay inscritas).
import { useState } from "react";
import Boton from "../../../shared/components/Boton.jsx";
import CampoImagen from "../../../shared/components/CampoImagen.jsx";
import CampoSeleccion from "../../../shared/components/CampoSeleccion.jsx";
import CampoTexto from "../../../shared/components/CampoTexto.jsx";
import { OPCIONES_MODALIDAD, OPCIONES_TIPO } from "../datos/tiposActividad.js";
import "./GestionActividades.css";

function FormularioActividad({ valores, cambiar, alGuardar, alEliminar, alCancelar, enviando, subiendoImagen, mensajeImagen, alElegirImagen, alQuitarImagen, editando, facilitadores }) {
  const [confirmando, setConfirmando] = useState(false);
  const presencial = valores.modalidad === "presencial";
  const sePuedeEliminar = editando && !editando.inscritas;

  return (
    <form className="gestion-actividades__formulario" onSubmit={alGuardar}>
      <h2 className="gestion-actividades__titulo-formulario">{editando ? "Editar actividad" : "Nueva actividad"}</h2>

      <CampoTexto etiqueta="Título" nombre="titulo" valor={valores.titulo} alCambiar={cambiar} requerido />
      <CampoSeleccion etiqueta="Tipo" nombre="tipo" valor={valores.tipo} alCambiar={cambiar} opciones={OPCIONES_TIPO} conVacia={false} />
      <CampoSeleccion etiqueta="Modalidad" nombre="modalidad" valor={valores.modalidad} alCambiar={cambiar} opciones={OPCIONES_MODALIDAD} conVacia={false} />
      <CampoTexto etiqueta="Temática (opcional)" nombre="tematica" valor={valores.tematica} alCambiar={cambiar} placeholder="Ej. Finanzas, Marketing" />
      <CampoSeleccion
        etiqueta="Facilita (opcional)"
        nombre="facilitadorId"
        valor={valores.facilitadorId}
        alCambiar={cambiar}
        opciones={facilitadores.map((persona) => ({ valor: String(persona.id), texto: `${persona.nombres} ${persona.apellidos || ""}` }))}
        textoVacia="Sin asignar"
      />
      <CampoTexto etiqueta="Fecha y hora" nombre="fechaInicio" tipo="datetime-local" valor={valores.fechaInicio} alCambiar={cambiar} requerido />
      <CampoTexto etiqueta="Fecha y hora de fin (opcional)" nombre="fechaFin" tipo="datetime-local" valor={valores.fechaFin} alCambiar={cambiar} />
      <CampoTexto
        etiqueta="Lugar o enlace"
        nombre="lugar"
        valor={valores.lugar}
        alCambiar={cambiar}
        placeholder={presencial ? "Ej. Auditorio del Banco, Av. Cañoto" : "https://meet.google.com/..."}
      />
      {presencial && <CampoTexto etiqueta="Cupo (vacío = sin límite)" nombre="cupo" tipo="number" valor={valores.cupo} alCambiar={cambiar} min={1} />}

      <CampoImagen
        etiqueta="Afiche (opcional)"
        url={valores.imagen}
        subiendo={subiendoImagen}
        mensaje={mensajeImagen}
        alElegir={alElegirImagen}
        alQuitar={alQuitarImagen}
        ayuda="PNG, JPG o WebP de hasta 5 MB. Se ve en el catálogo de actividades."
      />

      <div className="gestion-actividades__acciones">
        <Boton type="submit" cargando={enviando} deshabilitado={subiendoImagen}>
          Guardar actividad
        </Boton>
        <Boton variante="secundario" onClick={alCancelar}>
          Cancelar
        </Boton>
      </div>

      {sePuedeEliminar && !confirmando && (
        <button type="button" className="gestion-actividades__eliminar" onClick={() => setConfirmando(true)}>
          Eliminar actividad
        </button>
      )}
      {sePuedeEliminar && confirmando && (
        <p className="gestion-actividades__confirmar">
          ¿Eliminar esta actividad?{" "}
          <button type="button" className="gestion-actividades__eliminar" onClick={alEliminar}>
            Sí, eliminar
          </button>{" "}
          <button type="button" className="gestion-actividades__cancelar" onClick={() => setConfirmando(false)}>
            No
          </button>
        </p>
      )}
    </form>
  );
}

export default FormularioActividad;
