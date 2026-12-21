// Meta anual: cuántas emprendedoras se quiere atender en un año y cuántas van
import Alerta from "../../../shared/components/Alerta.jsx";
import Boton from "../../../shared/components/Boton.jsx";
import CampoTexto from "../../../shared/components/CampoTexto.jsx";
import MetaAnual from "./MetaAnual.jsx";
import "./Metas.css";

function FormularioMeta({ metaAnual }) {
  return (
    <section className="metas__tarjeta">
      <h2 className="metas__titulo-tarjeta">Meta anual</h2>
      <p className="metas__texto">Cuántas emprendedoras quiere atender el programa en un año. Se cuentan las que asistieron al menos a una actividad.</p>

      <Alerta tipo="exito">{metaAnual.aviso}</Alerta>
      <Alerta>{metaAnual.error}</Alerta>

      <form className="metas__formulario" onSubmit={metaAnual.guardar} noValidate>
        <CampoTexto etiqueta="Año" nombre="anio" tipo="number" min="2000" valor={metaAnual.anio} alCambiar={metaAnual.cambiarAnio} />
        <CampoTexto etiqueta="Emprendedoras a atender" nombre="meta" tipo="number" min="1" valor={metaAnual.cantidad} alCambiar={metaAnual.cambiarCantidad} placeholder="Ej. 500" />
        <Boton type="submit" cargando={metaAnual.enviando}>
          Guardar meta
        </Boton>
      </form>

      {metaAnual.meta && <MetaAnual meta={metaAnual.meta} />}
    </section>
  );
}

export default FormularioMeta;
