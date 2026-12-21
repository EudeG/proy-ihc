// Registro de asistencia: la moderadora marca quién firmó la lista impresa y descarga la lista para Certifier.
// En los programas largos no se marca asistencia: se sube la lista de quienes culminaron que entrega Unifranz.
import Alerta from "../../../shared/components/Alerta.jsx";
import Boton from "../../../shared/components/Boton.jsx";
import PantallaConMenu from "../../../shared/components/PantallaConMenu.jsx";
import BotonSubirLista from "../componentes/BotonSubirLista.jsx";
import SelectorActividad from "../componentes/SelectorActividad.jsx";
import TablaInscritas from "../componentes/TablaInscritas.jsx";
import useAsistencia from "../ganchos/useAsistencia.js";
import useCertificados from "../ganchos/useCertificados.js";
import { esPrograma } from "../utils/certificado.js";
import "../componentes/Asistencia.css";

function PaginaAsistencia() {
  const asistencia = useAsistencia();
  const { actividad, inscritas } = asistencia;
  const certificados = useCertificados({
    actividad,
    recargar: asistencia.recargar,
    avisar: asistencia.avisar,
    fallar: asistencia.fallar,
  });
  const programa = esPrograma(actividad);

  return (
    <PantallaConMenu>
      <header className="asistencia__encabezado">
        <div>
          <h1 className="asistencia__titulo">Registro de asistencia</h1>
          <p className="asistencia__subtitulo">
            {programa
              ? "En los programas, Unifranz entrega al final la lista de quienes culminaron."
              : "Marca a quienes firmaron la lista impresa; solo ellas reciben certificado."}
          </p>
        </div>

        {actividad && (
          <div className="asistencia__botones">
            <Boton variante="secundario" deshabilitado={asistencia.cumplen === 0 || certificados.procesando} onClick={certificados.descargarParaCertifier}>
              Descargar para Certifier
            </Boton>
            {programa ? (
              <BotonSubirLista cargando={certificados.procesando} alElegir={certificados.subirLista}>
                Subir lista de Unifranz
              </BotonSubirLista>
            ) : (
              <Boton cargando={asistencia.guardando} deshabilitado={asistencia.cambios === 0} onClick={asistencia.guardar}>
                Guardar asistencia
              </Boton>
            )}
          </div>
        )}
      </header>

      <Alerta tipo="exito">{asistencia.aviso}</Alerta>
      <Alerta>{asistencia.error}</Alerta>

      {asistencia.cargando && <p className="asistencia__vacio">Cargando actividades...</p>}
      {!asistencia.cargando && asistencia.actividades.length === 0 && <p className="asistencia__vacio">Todavía no hay actividades.</p>}

      {actividad && (
        <>
          <SelectorActividad actividades={asistencia.actividades} actividad={actividad} alElegir={asistencia.elegirActividad} />

          {inscritas.length === 0 ? (
            <p className="asistencia__vacio">Nadie se inscribió a esta actividad todavía.</p>
          ) : (
            <TablaInscritas actividad={actividad} inscritas={inscritas} marcas={asistencia.marcas} alCambiarMarca={asistencia.cambiarMarca} />
          )}

          <p className="asistencia__nota">
            {programa
              ? "Las que culminaron quedan listas para el certificado de Certifier. Sube el archivo como CSV, con la cédula o el correo de cada persona."
              : "Al guardar, las que firmaron quedan listas para el certificado de Certifier."}
            {asistencia.cambios > 0 && ` Tienes ${asistencia.cambios} ${asistencia.cambios === 1 ? "cambio" : "cambios"} sin guardar.`}
          </p>
        </>
      )}
    </PantallaConMenu>
  );
}

export default PaginaAsistencia;
