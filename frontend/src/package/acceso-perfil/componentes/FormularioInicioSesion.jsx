// Parte visual del inicio de sesión: solo muestra los campos. La lógica viene de useInicioSesion.
import { Link } from "react-router-dom";
import Alerta from "../../../shared/components/Alerta.jsx";
import Boton from "../../../shared/components/Boton.jsx";
import CampoTexto from "../../../shared/components/CampoTexto.jsx";
import Tarjeta from "../../../shared/components/Tarjeta.jsx";
import "./Formulario.css";

function FormularioInicioSesion({ valores, cambiar, enviar, error, cargando, aviso }) {
  return (
    <Tarjeta titulo="Iniciar sesión" subtitulo="Ingresa con tu correo y contraseña.">
      <Alerta tipo="exito">{aviso}</Alerta>
      <Alerta>{error}</Alerta>

      <form className="formulario" onSubmit={enviar}>
        <CampoTexto
          etiqueta="Correo electrónico"
          nombre="correo"
          tipo="email"
          valor={valores.correo}
          alCambiar={cambiar}
          placeholder="tucorreo@ejemplo.com"
          autoComplete="email"
          requerido
        />
        <CampoTexto
          etiqueta="Contraseña"
          nombre="contrasena"
          tipo="password"
          valor={valores.contrasena}
          alCambiar={cambiar}
          placeholder="Tu contraseña"
          autoComplete="current-password"
          requerido
        />
        <Link className="formulario__enlace" to="/recuperar">
          ¿Olvidaste tu contraseña?
        </Link>
        <Boton type="submit" ancho="completo" cargando={cargando}>
          Ingresar
        </Boton>
      </form>

      <p className="formulario__pie">
        ¿Aún no tienes cuenta? <Link to="/registro">Regístrate</Link>
      </p>
    </Tarjeta>
  );
}

export default FormularioInicioSesion;
