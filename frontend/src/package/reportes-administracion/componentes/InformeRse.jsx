// Tarjeta para descargar el informe de RSE en Excel (CU-27). Trae datos personales, por eso pide su propio permiso.
import Alerta from "../../../shared/components/Alerta.jsx";
import Boton from "../../../shared/components/Boton.jsx";
import CampoTexto from "../../../shared/components/CampoTexto.jsx";
import { COLUMNAS_RSE_TOTAL, COLUMNAS_RSE_VISIBLES } from "../datos/filtrosReportes.js";
import "./Reportes.css";

function InformeRse({ informe, puedeDescargar }) {
  return (
    <section className="reportes__tarjeta">
      <h2 className="reportes__tarjeta-titulo">Reporte para RSE</h2>
      <p className="reportes__tarjeta-texto">Excel con las {COLUMNAS_RSE_TOTAL} columnas que pide el banco, desde apellidos hasta los cursos de la gestión.</p>

      <ul className="reportes__columnas-rse">
        {COLUMNAS_RSE_VISIBLES.map((columna) => (
          <li key={columna}>{columna}</li>
        ))}
      </ul>
      <p className="reportes__mas">y {COLUMNAS_RSE_TOTAL - COLUMNAS_RSE_VISIBLES.length} columnas más…</p>

      {puedeDescargar ? (
        <>
          <Alerta tipo="exito">{informe.aviso}</Alerta>
          <Alerta>{informe.error}</Alerta>
          <CampoTexto etiqueta="Gestión (año)" nombre="gestion" valor={informe.gestion} alCambiar={informe.cambiarGestion} longitudMinima={4} />
          <Boton ancho="completo" cargando={informe.descargando} onClick={informe.descargar}>
            Descargar Excel RSE
          </Boton>
        </>
      ) : (
        <p className="reportes__vacio">No tienes permiso para descargar este informe porque trae datos personales.</p>
      )}
    </section>
  );
}

export default InformeRse;
