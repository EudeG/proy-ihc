// Tarjetas con las herramientas que la persona puede usar (las mismas del menú lateral)
import { Link } from "react-router-dom";
import useOpcionesMenu from "../../../shared/hooks/useOpcionesMenu.js";
import { DESCRIPCION_ACCESO } from "../datos/accesosRapidos.js";
import "./Panel.css";

// Estas dos no se repiten aquí: el inicio ya es esta pantalla y el perfil está abajo del menú
const RUTAS_OCULTAS = ["/panel", "/perfil"];

function AccesosRapidos() {
  const opciones = useOpcionesMenu().filter((opcion) => !RUTAS_OCULTAS.includes(opcion.ruta));

  return (
    <section>
      <h2 className="panel__seccion-titulo">Tus herramientas</h2>
      <div className="accesos">
        {opciones.map((opcion) => (
          <Link key={opcion.ruta} to={opcion.ruta} className="acceso">
            <span className="acceso__inicial">{opcion.texto[0]}</span>
            <span>
              <span className="acceso__nombre">{opcion.texto}</span>
              <span className="acceso__detalle">{DESCRIPCION_ACCESO[opcion.ruta]}</span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default AccesosRapidos;
