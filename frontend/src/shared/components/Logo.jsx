// Cuadro rojo con las iniciales de Red Mujer. tamano: "pequeno" para el menú lateral
import "./Logo.css";

function Logo({ tamano }) {
  return <div className={`logo${tamano === "pequeno" ? " logo--pequeno" : ""}`}>RM</div>;
}

export default Logo;
