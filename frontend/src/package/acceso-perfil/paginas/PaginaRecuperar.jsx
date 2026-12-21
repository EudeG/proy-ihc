// Página de recuperar contraseña: junta el diseño de pantalla, el formulario y la lógica
import PantallaDividida from "../../../shared/components/PantallaDividida.jsx";
import FormularioRecuperar from "../componentes/FormularioRecuperar.jsx";
import useRecuperacion from "../ganchos/useRecuperacion.js";

function PaginaRecuperar() {
  const formulario = useRecuperacion();

  return (
    <PantallaDividida titulo="Red Mujer" texto="Te ayudamos a volver a entrar a tu cuenta.">
      <FormularioRecuperar {...formulario} />
    </PantallaDividida>
  );
}

export default PaginaRecuperar;
