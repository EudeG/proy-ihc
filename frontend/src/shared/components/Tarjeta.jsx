// Tarjeta blanca con título. tamano: "angosta" (400 px) o "ancha" (640 px)
import "./Tarjeta.css";

function Tarjeta({ titulo, subtitulo, tamano = "angosta", children }) {
  return (
    <section className={`tarjeta tarjeta--${tamano}`}>
      <h2 className="tarjeta__titulo">{titulo}</h2>
      {subtitulo && <p className="tarjeta__subtitulo">{subtitulo}</p>}
      {children}
    </section>
  );
}

export default Tarjeta;
