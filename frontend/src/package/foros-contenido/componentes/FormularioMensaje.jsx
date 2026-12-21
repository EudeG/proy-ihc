// Caja para escribir un mensaje (una pregunta nueva o una respuesta) con su botón de enviar
import { useState } from "react";
import Boton from "../../../shared/components/Boton.jsx";

function FormularioMensaje({ etiqueta, textoBoton, alEnviar, enviando, alCancelar }) {
  const [texto, setTexto] = useState("");

  const enviar = async (evento) => {
    evento.preventDefault();
    const salioBien = await alEnviar(texto);
    if (salioBien) setTexto("");
  };

  return (
    <form className="foro__formulario" onSubmit={enviar}>
      <textarea
        className="foro__texto"
        value={texto}
        onChange={(evento) => setTexto(evento.target.value)}
        placeholder={etiqueta}
        aria-label={etiqueta}
        rows={3}
      />
      <div className="foro__acciones">
        {alCancelar && (
          <Boton variante="secundario" onClick={alCancelar}>
            Cancelar
          </Boton>
        )}
        <Boton type="submit" cargando={enviando} deshabilitado={!texto.trim()}>
          {textoBoton}
        </Boton>
      </div>
    </form>
  );
}

export default FormularioMensaje;
