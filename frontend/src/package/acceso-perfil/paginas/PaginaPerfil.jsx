// Mi perfil: cualquier persona con sesión edita sus datos y cambia su contraseña
import PantallaConMenu from "../../../shared/components/PantallaConMenu.jsx";
import FormularioContrasena from "../componentes/FormularioContrasena.jsx";
import FormularioPerfil from "../componentes/FormularioPerfil.jsx";
import useCambiarContrasena from "../ganchos/useCambiarContrasena.js";
import usePerfil from "../ganchos/usePerfil.js";
import "../componentes/Perfil.css";

function PaginaPerfil() {
  const perfil = usePerfil();
  const contrasena = useCambiarContrasena();

  return (
    <PantallaConMenu>
      <header className="perfil__encabezado">
        <h1 className="perfil__titulo">Mi perfil</h1>
        <p className="perfil__subtitulo">Mantén tus datos al día y cuida el acceso a tu cuenta.</p>
      </header>

      <div className="perfil__columnas">
        <FormularioPerfil perfil={perfil} />
        <FormularioContrasena contrasena={contrasena} />
      </div>
    </PantallaConMenu>
  );
}

export default PaginaPerfil;
