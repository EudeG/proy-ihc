// Filtros de los indicadores: fechas de las actividades, departamento y tamaño del negocio
import Boton from "../../../shared/components/Boton.jsx";
import CampoSeleccion from "../../../shared/components/CampoSeleccion.jsx";
import CampoTexto from "../../../shared/components/CampoTexto.jsx";
import { DEPARTAMENTOS } from "../../acceso-perfil/datos/opcionesRegistro.js";
import { OPCIONES_ETAPA } from "../datos/filtrosReportes.js";
import "./Reportes.css";

function FiltrosReportes({ filtros, alCambiar, alLimpiar, hayFiltros }) {
  return (
    <div className="reportes__filtros">
      <CampoTexto etiqueta="Desde" nombre="desde" tipo="date" valor={filtros.desde} alCambiar={alCambiar} />
      <CampoTexto etiqueta="Hasta" nombre="hasta" tipo="date" valor={filtros.hasta} alCambiar={alCambiar} />
      <CampoSeleccion etiqueta="Departamento" nombre="departamento" valor={filtros.departamento} alCambiar={alCambiar} opciones={DEPARTAMENTOS} textoVacia="Todos" />
      <CampoSeleccion etiqueta="Tamaño del negocio" nombre="etapa" valor={filtros.etapa} alCambiar={alCambiar} opciones={OPCIONES_ETAPA} textoVacia="Todos" />
      {hayFiltros && (
        <Boton variante="secundario" onClick={alLimpiar}>
          Quitar filtros
        </Boton>
      )}
    </div>
  );
}

export default FiltrosReportes;
