// Formulario para agregar una grabación o editar una que ya está
import Boton from "../../../shared/components/Boton.jsx";
import CampoArea from "../../../shared/components/CampoArea.jsx";
import CampoTexto from "../../../shared/components/CampoTexto.jsx";
import "./GestionGrabaciones.css";

function FormularioGrabacion({ valores, cambiar, alGuardar, alCancelar, enviando, esEdicion, categorias }) {
  return (
    <form className="gestion__panel" onSubmit={alGuardar}>
      <h2 className="gestion__titulo-panel">{esEdicion ? "Editar grabación" : "Agregar grabación"}</h2>
      <div className="gestion__campos">
        <CampoTexto etiqueta="Título" nombre="titulo" valor={valores.titulo} alCambiar={cambiar} requerido />
        <CampoTexto etiqueta="Disertante" nombre="disertante" valor={valores.disertante} alCambiar={cambiar} />
        <CampoTexto etiqueta="Enlace del video" nombre="enlace" valor={valores.enlace} alCambiar={cambiar} placeholder="https://youtu.be/..." requerido />
        <CampoTexto etiqueta="Categoría" nombre="categoria" valor={valores.categoria} alCambiar={cambiar} sugerencias={categorias} placeholder="Ej. Marketing y Ventas" />
        <CampoTexto etiqueta="Fecha del webinar" nombre="fecha" tipo="date" valor={valores.fecha} alCambiar={cambiar} />
      </div>
      <CampoArea etiqueta="Descripción" nombre="descripcion" valor={valores.descripcion} alCambiar={cambiar} placeholder="De qué trata el webinar (opcional)" />
      <div className="gestion__acciones">
        <Boton variante="secundario" onClick={alCancelar}>
          Cancelar
        </Boton>
        <Boton type="submit" cargando={enviando}>
          {esEdicion ? "Guardar cambios" : "Agregar"}
        </Boton>
      </div>
    </form>
  );
}

export default FormularioGrabacion;
