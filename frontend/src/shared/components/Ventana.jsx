// Ventana emergente (modal) sobre la pantalla. Se cierra con la X, con la tecla Esc o pulsando fuera de ella.
// ancho: "normal" (560 px) o "ancha" (860 px, por ejemplo para un video)
import { useEffect } from "react";
import "./Ventana.css";

function Ventana({ titulo, alCerrar, ancho = "normal", children }) {
  // Esc cierra la ventana; mientras está abierta la pantalla de atrás no se desplaza
  useEffect(() => {
    const alPulsar = (evento) => evento.key === "Escape" && alCerrar();
    document.addEventListener("keydown", alPulsar);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", alPulsar);
      document.body.style.overflow = "";
    };
  }, [alCerrar]);

  return (
    <div className="ventana__fondo" onMouseDown={(evento) => evento.target === evento.currentTarget && alCerrar()}>
      <div className={`ventana ventana--${ancho}`} role="dialog" aria-modal="true" aria-label={titulo}>
        <button type="button" className="ventana__cerrar" onClick={alCerrar} aria-label="Cerrar">
          ×
        </button>
        {children}
      </div>
    </div>
  );
}

export default Ventana;
