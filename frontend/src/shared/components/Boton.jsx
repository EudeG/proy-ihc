// Botón del sistema.
// variante: "primario" (rojo) o "secundario" (borde morado)
// ancho: "completo" hace que ocupe todo el ancho
// cargando: muestra "Un momento..." y bloquea el botón mientras se espera al servidor
// deshabilitado: bloquea el botón sin cambiar su texto
// hacia: si se da una dirección, se muestra como enlace con forma de botón
import { Link } from "react-router-dom";
import "./Boton.css";

function Boton({ children, variante = "primario", ancho, cargando = false, deshabilitado = false, type = "button", hacia, onClick }) {
  const clases = `boton boton--${variante}${ancho === "completo" ? " boton--completo" : ""}`;

  if (hacia) {
    return (
      <Link className={clases} to={hacia}>
        {children}
      </Link>
    );
  }

  return (
    <button className={clases} type={type} disabled={cargando || deshabilitado} onClick={onClick}>
      {cargando ? "Un momento..." : children}
    </button>
  );
}

export default Boton;
