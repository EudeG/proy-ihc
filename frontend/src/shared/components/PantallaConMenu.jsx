// Estructura de las pantallas de adentro: menú lateral a la izquierda y el contenido a la derecha
import MenuLateral from "./MenuLateral.jsx";
import "./PantallaConMenu.css";

function PantallaConMenu({ children }) {
  return (
    <div className="con-menu">
      <MenuLateral />
      <main className="con-menu__contenido">{children}</main>
    </div>
  );
}

export default PantallaConMenu;
