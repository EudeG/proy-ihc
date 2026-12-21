// Zona para agregar material: se elige la actividad, se escribe el título y se pega el enlace donde está el archivo
import Boton from "../../../shared/components/Boton.jsx";
import CampoSeleccion from "../../../shared/components/CampoSeleccion.jsx";
import CampoTexto from "../../../shared/components/CampoTexto.jsx";
import { formatoDiaMes } from "../../../shared/utils/formatoFecha.js";
import "./Material.css";

function FormularioMaterial({ actividades, actividadId, alElegirActividad, valores, cambiar, alAgregar, enviando }) {
  const opciones = actividades.map((actividad) => ({ valor: String(actividad.id), texto: `${actividad.titulo} · ${formatoDiaMes(actividad.fechaInicio)}` }));

  return (
    <>
      <div className="material__selector">
        <CampoSeleccion
          etiqueta="Actividad"
          nombre="actividad"
          valor={String(actividadId)}
          alCambiar={(evento) => alElegirActividad(Number(evento.target.value))}
          opciones={opciones}
          conVacia={false}
        />
      </div>

      <form className="material__zona" onSubmit={alAgregar}>
        <h2 className="material__zona-titulo">Agrega un enlace a tu material</h2>
        <p className="material__zona-ayuda">
          Sube tu presentación, guía o planilla a Google Drive u OneDrive, activa &quot;cualquiera con el enlace puede ver&quot; y pega aquí el enlace.
        </p>
        <div className="material__campos">
          <CampoTexto etiqueta="Título" nombre="titulo" valor={valores.titulo} alCambiar={cambiar} placeholder="Ej. Presentación de marketing digital" requerido />
          <CampoTexto etiqueta="Enlace" nombre="enlace" valor={valores.enlace} alCambiar={cambiar} placeholder="https://drive.google.com/..." requerido />
        </div>
        <Boton type="submit" cargando={enviando}>
          Agregar material
        </Boton>
      </form>
    </>
  );
}

export default FormularioMaterial;
