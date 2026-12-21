// Foros (pantalla 07 del Figma): junta el menú, la lista de temas y la conversación elegida
import Alerta from "../../../shared/components/Alerta.jsx";
import Boton from "../../../shared/components/Boton.jsx";
import CampoSeleccion from "../../../shared/components/CampoSeleccion.jsx";
import PantallaConMenu from "../../../shared/components/PantallaConMenu.jsx";
import { useSesion } from "../../../shared/sesion/SesionContexto.jsx";
import Conversacion from "../componentes/Conversacion.jsx";
import FormularioMensaje from "../componentes/FormularioMensaje.jsx";
import ListaTemas from "../componentes/ListaTemas.jsx";
import useForo from "../ganchos/useForo.js";
import "../componentes/Foro.css";

function PaginaForos() {
  const { tienePermiso } = useSesion();
  const foro = useForo();
  const sinTemas = !foro.cargando && foro.temas.length === 0;

  return (
    <PantallaConMenu>
      <header className="foro__encabezado">
        <div>
          <h1 className="foro__titulo">Foros</h1>
          <p className="foro__subtitulo">Conversa con otras emprendedoras y con el equipo.</p>
        </div>
        <Boton onClick={foro.empezarPregunta}>Nueva pregunta</Boton>
      </header>

      <div className="foro__selector">
        <CampoSeleccion
          etiqueta="Foro"
          valor={foro.actividadId}
          alCambiar={foro.cambiarForo}
          opciones={foro.actividades.map((actividad) => ({ valor: String(actividad.id), texto: actividad.titulo }))}
          textoVacia="Foro general"
        />
      </div>

      <Alerta>{foro.error}</Alerta>
      {foro.cargando && <p className="foro__vacio">Cargando el foro...</p>}

      {!foro.cargando && (
        <div className="foro__columnas">
          <section className="foro__panel foro__panel--temas" aria-label="Temas">
            {sinTemas ? (
              <p className="foro__vacio">Todavía no hay preguntas. ¡Haz la primera!</p>
            ) : (
              <ListaTemas temas={foro.temas} elegido={foro.tema} alElegir={foro.elegirTema} />
            )}
          </section>

          {(foro.redactando || foro.tema) && (
            <section className="foro__panel foro__panel--conversacion" aria-label="Conversación">
              {foro.redactando && (
                <FormularioMensaje
                  etiqueta="Escribe tu pregunta"
                  textoBoton="Publicar"
                  alEnviar={foro.publicarPregunta}
                  enviando={foro.enviando}
                  alCancelar={foro.cancelarPregunta}
                />
              )}
              {foro.tema && (
                <Conversacion
                  key={foro.tema.id}
                  tema={foro.tema}
                  puedeResponder={tienePermiso("foro.responder")}
                  puedeModerar={tienePermiso("foro.moderar")}
                  alResponder={foro.responder}
                  alOcultar={foro.ocultar}
                  enviando={foro.enviando}
                />
              )}
            </section>
          )}
        </div>
      )}
    </PantallaConMenu>
  );
}

export default PaginaForos;
