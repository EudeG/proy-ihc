// Tarjeta "Etapa del negocio": muestra la etapa que tendría con los datos escritos y la que está guardada.
// La etapa se guarda al presionar "Guardar cambios"; el backend la calcula con la misma regla.
import { descripcionEtapa, ETAPA_EN_FRASE, NOMBRE_ETAPA } from "../datos/etapasNegocio.js";
import "./Negocio.css";

function EtapaNegocio({ guardada, prevista, limite }) {
  const marcada = prevista || guardada;
  const cambiara = guardada && prevista && guardada !== prevista;

  return (
    <section className="negocio__tarjeta">
      <h2 className="negocio__titulo-tarjeta">Etapa del negocio</h2>
      <div className="etapas">
        {Object.entries(NOMBRE_ETAPA).map(([clave, nombre]) => (
          <span key={clave} className={`etapas__item${clave === marcada ? " etapas__item--actual" : ""}`}>
            {nombre}
          </span>
        ))}
      </div>

      {marcada && <p className="negocio__nota">{descripcionEtapa(marcada, limite)}</p>}
      {!guardada && <p className="negocio__nota">Así se clasificaría con los datos que escribes. Guarda para registrarla.</p>}
      {cambiara && (
        <p className="negocio__aviso-etapa">
          Hoy tu negocio figura como {ETAPA_EN_FRASE[guardada]}. Al guardar pasará a {ETAPA_EN_FRASE[prevista]}.
        </p>
      )}
    </section>
  );
}

export default EtapaNegocio;
