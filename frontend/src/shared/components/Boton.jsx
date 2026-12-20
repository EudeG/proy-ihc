// Botón del sistema.
// variante: "primario" (rojo) o "secundario" (borde morado)
// ancho: "completo" hace que ocupe todo el ancho
// hacia: si se da una dirección, se muestra como enlace con forma de botón
import { Link } from "react-router-dom";
import "./Boton.css";

function Boton({ children, variante = "primario", ancho, cargando = false, type = "button", hacia, onClick }) {
  const clases = `boton boton--${variante}${ancho === "completo" ? " boton--completo" : ""}`;

  if (hacia) {
    return (
      <Link className={clases} to={hacia}>
        {children}
      </Link>
    );
  }

  return (
    <button className={clases} type={type} disabled={cargando} onClick={onClick}>
      {cargando ? "Un momento..." : children}
    </button>
  );
}

export default Boton;
