// Columna izquierda del foro: los temas (preguntas) con cuántas respuestas tienen
import { formatoDiaRelativo } from "../../../shared/utils/formatoFecha.js";

function ListaTemas({ temas, elegido, alElegir }) {
  return (
    <ul className="foro__temas">
      {temas.map((tema) => {
        const cantidad = tema.respuestas.length;
        return (
          <li key={tema.id}>
            <button
              type="button"
              className={`foro__tema${tema.id === elegido?.id ? " foro__tema--activo" : ""}`}
              onClick={() => alElegir(tema.id)}
            >
              <span className="foro__tema-titulo">{tema.titulo}</span>
              <span className="foro__tema-detalle">
                {cantidad} {cantidad === 1 ? "respuesta" : "respuestas"} · {formatoDiaRelativo(tema.ultimaActividad)}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

export default ListaTemas;
