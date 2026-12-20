// Página de registro de emprendedoras: junta el diseño de pantalla, el formulario y la lógica
import PantallaDividida from "../../../shared/components/PantallaDividida.jsx";
import FormularioRegistro from "../componentes/FormularioRegistro.jsx";
import useRegistro from "../ganchos/useRegistro.js";

function PaginaRegistro() {
  const formulario = useRegistro();

  return (
    <PantallaDividida
      titulo="Crea tu cuenta"
      texto="Inscríbete a capacitaciones, registra tu negocio y sigue tu crecimiento."
      panel="angosto"
    >
      <FormularioRegistro {...formulario} />
    </PantallaDividida>
  );
}

export default PaginaRegistro;
