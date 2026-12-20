// Pantalla partida en dos: a la izquierda el panel morado de la marca y a la derecha el contenido.
// panel: "ancho" (inicio de sesión) o "angosto" (registro)
import Logo from "./Logo.jsx";
import "./PantallaDividida.css";

function PantallaDividida({ titulo, texto, pie, panel = "ancho", children }) {
  return (
    <main className={`pantalla pantalla--${panel}`}>
      <aside className="pantalla__panel">
        <Logo />
        <h1 className="pantalla__titulo">{titulo}</h1>
        <p className="pantalla__texto">{texto}</p>
        {pie && <p className="pantalla__pie">{pie}</p>}
      </aside>
      <section className="pantalla__contenido">{children}</section>
    </main>
  );
}

export default PantallaDividida;
