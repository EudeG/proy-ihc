// Cambiar contraseña: contraseña actual, nueva y su repetición
import Alerta from "../../../shared/components/Alerta.jsx";
import Boton from "../../../shared/components/Boton.jsx";
import CampoTexto from "../../../shared/components/CampoTexto.jsx";
import "./Formulario.css";
import "./Perfil.css";

function FormularioContrasena({ contrasena }) {
  const { valores, enviando, aviso, error, cambiar, guardar } = contrasena;

  return (
    <section className="perfil__tarjeta">
      <h2 className="perfil__titulo-tarjeta">Cambiar contraseña</h2>
      <p className="perfil__texto">Si entraste con una contraseña temporal que llegó a tu correo, escríbela como contraseña actual.</p>

      <Alerta tipo="exito">{aviso}</Alerta>
      <Alerta>{error}</Alerta>

      <form className="formulario" onSubmit={guardar} noValidate>
        <CampoTexto etiqueta="Contraseña actual" nombre="actual" tipo="password" valor={valores.actual} alCambiar={cambiar} autoComplete="current-password" />
        <CampoTexto etiqueta="Contraseña nueva" nombre="nueva" tipo="password" valor={valores.nueva} alCambiar={cambiar} placeholder="Mínimo 8 caracteres" autoComplete="new-password" />
        <CampoTexto etiqueta="Repite la contraseña nueva" nombre="repetida" tipo="password" valor={valores.repetida} alCambiar={cambiar} autoComplete="new-password" />
        <div className="formulario__botones">
          <Boton type="submit" cargando={enviando}>
            Cambiar contraseña
          </Boton>
        </div>
      </form>
    </section>
  );
}

export default FormularioContrasena;
