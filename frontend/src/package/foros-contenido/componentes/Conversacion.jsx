// Columna derecha del foro: la pregunta con sus respuestas y la caja para responder
import FormularioMensaje from "./FormularioMensaje.jsx";
import MensajeForo from "./MensajeForo.jsx";

function Conversacion({ tema, puedeResponder, puedeModerar, alResponder, alOcultar, enviando }) {
  const mensajes = [tema.pregunta, ...tema.respuestas];

  return (
    <>
      <div className="foro__mensajes">
        {mensajes.map((mensaje) => (
          <MensajeForo
            key={mensaje.id}
            mensaje={mensaje}
            puedeModerar={puedeModerar}
            alOcultar={() => alOcultar(mensaje)}
            enviando={enviando}
          />
        ))}
      </div>

      {puedeResponder ? (
        <FormularioMensaje etiqueta="Escribe tu respuesta" textoBoton="Responder" alEnviar={alResponder} enviando={enviando} />
      ) : (
        <p className="foro__aviso">El equipo de Red Mujer responderá tu pregunta en este espacio.</p>
      )}
    </>
  );
}

export default Conversacion;
