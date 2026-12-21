// Material del curso (pantalla 14 del Figma): el facilitador agrega y quita el material de sus capacitaciones
import Alerta from "../../../shared/components/Alerta.jsx";
import PantallaConMenu from "../../../shared/components/PantallaConMenu.jsx";
import FormularioMaterial from "../componentes/FormularioMaterial.jsx";
import ListaMaterial from "../componentes/ListaMaterial.jsx";
import useMaterial from "../ganchos/useMaterial.js";
import "../componentes/Material.css";

function PaginaMaterial() {
  const material = useMaterial();

  return (
    <PantallaConMenu>
      <header className="material__encabezado">
        <h1 className="material__titulo">Material del curso</h1>
        <p className="material__subtitulo">Agrega los enlaces a las presentaciones y guías de tus capacitaciones.</p>
      </header>

      <Alerta tipo="exito">{material.aviso}</Alerta>
      <Alerta>{material.error}</Alerta>

      {material.cargando && <p className="material__vacio">Cargando actividades...</p>}
      {!material.cargando && material.actividades.length === 0 && (
        <p className="material__vacio">Todavía no tienes actividades asignadas. La moderadora te asigna una al crearla o editarla.</p>
      )}

      {material.actividadId !== null && (
        <>
          <FormularioMaterial
            actividades={material.actividades}
            actividadId={material.actividadId}
            alElegirActividad={material.elegirActividad}
            valores={material.valores}
            cambiar={material.cambiarValor}
            alAgregar={material.agregar}
            enviando={material.enviando}
          />
          <ListaMaterial materiales={material.materiales} alQuitar={material.quitar} enviando={material.enviando} />
        </>
      )}
    </PantallaConMenu>
  );
}

export default PaginaMaterial;
