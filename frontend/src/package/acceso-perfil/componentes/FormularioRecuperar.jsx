// Parte visual de recuperar contraseña. La lógica viene de useRecuperacion.
import { Link } from "react-router-dom";
import Alerta from "../../../shared/components/Alerta.jsx";
import Boton from "../../../shared/components/Boton.jsx";
import CampoTexto from "../../../shared/components/CampoTexto.jsx";
import Tarjeta from "../../../shared/components/Tarjeta.jsx";
import "./Formulario.css";

function FormularioRecuperar({ correo, cambiar, enviar, aviso, error, cargando }) {
  return (
    <Tarjeta
      titulo="Recuperar contraseña"
      subtitulo="Escribe tu correo y te enviamos una contraseña temporal para volver a entrar."
    >
      <form className="formulario" onSubmit={enviar}>
        <CampoTexto
          etiqueta="Correo electrónico"
          nombre="correo"
          tipo="email"
          valor={correo}
          alCambiar={cambiar}
          placeholder="tucorreo@ejemplo.com"
          autoComplete="email"
          requerido
        />
        <Alerta tipo="exito">{aviso}</Alerta>
        <Alerta>{error}</Alerta>
        <Boton type="submit" ancho="completo" cargando={cargando}>
          Enviar contraseña temporal
        </Boton>
      </form>

      <p className="formulario__pie">
        <Link to="/iniciar-sesion">Volver al inicio de sesión</Link>
      </p>
    </Tarjeta>
  );
}

export default FormularioRecuperar;
