// Avance de la meta del año: cuántas emprendedoras se atendieron frente a lo que se propuso
import "./Panel.css";

function MetaAnualPanel({ meta }) {
  const sinMeta = !meta || !meta.meta;
  const ancho = sinMeta ? 0 : Math.min(100, meta.porcentaje);

  return (
    <section className="panel__tarjeta">
      <h2 className="panel__tarjeta-titulo">Meta {meta?.anio}</h2>
      {sinMeta ? (
        <p className="panel__vacio">Todavía no se definió la meta de este año.</p>
      ) : (
        <>
          <p className="meta__cifra">
            {meta.atendidas} <span className="meta__de">de {meta.meta} emprendedoras atendidas</span>
          </p>
          <div className="meta__barra">
            <div className="meta__avance" style={{ width: `${ancho}%` }} />
          </div>
          <p className="actividad__detalle">{meta.porcentaje}% de la meta</p>
        </>
      )}
    </section>
  );
}

export default MetaAnualPanel;
