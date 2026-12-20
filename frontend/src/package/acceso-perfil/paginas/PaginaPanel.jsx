// Panel de inicio. PROVISIONAL: por ahora solo saluda y deja cerrar sesión (CU-04).
// Luego aquí irá el menú según el rol de la persona.
import Boton from "../../../shared/components/Boton.jsx";
import Tarjeta from "../../../shared/components/Tarjeta.jsx";
import { useSesion } from "../../../shared/sesion/SesionContexto.jsx";

function PaginaPanel() {
  const { perfil, cerrarSesion } = useSesion();

  return (
    <main className="centrado">
      <Tarjeta titulo={`Hola, ${perfil.usuario.nombres}`} subtitulo={`Tu rol: ${perfil.roles.join(", ")}`}>
        <Boton variante="secundario" onClick={cerrarSesion}>
          Cerrar sesión
        </Boton>
      </Tarjeta>
    </main>
  );
}

export default PaginaPanel;
