// Mis datos personales. El correo se muestra pero no se cambia (con él se inicia sesión).
import Alerta from "../../../shared/components/Alerta.jsx";
import Boton from "../../../shared/components/Boton.jsx";
import CampoSeleccion from "../../../shared/components/CampoSeleccion.jsx";
import CampoTexto from "../../../shared/components/CampoTexto.jsx";
import Casilla from "../../../shared/components/Casilla.jsx";
import { DEPARTAMENTOS, GRADOS_INSTRUCCION, RANGOS_EDAD, RELACIONES_BANCO } from "../datos/opcionesRegistro.js";
import "./Formulario.css";
import "./Perfil.css";

function FormularioPerfil({ perfil }) {
  const { valores, correo, enviando, aviso, error, cambiar, guardar } = perfil;

  return (
    <section className="perfil__tarjeta">
      <h2 className="perfil__titulo-tarjeta">Mis datos</h2>
      <p className="perfil__correo">
        Correo: <strong>{correo}</strong> (no se puede cambiar)
      </p>

      <Alerta tipo="exito">{aviso}</Alerta>
      <Alerta>{error}</Alerta>

      <form className="formulario formulario--rejilla" onSubmit={guardar} noValidate>
        <CampoTexto etiqueta="Nombre(s)" nombre="nombres" valor={valores.nombres} alCambiar={cambiar} autoComplete="given-name" />
        <CampoTexto etiqueta="Apellido(s)" nombre="apellidos" valor={valores.apellidos} alCambiar={cambiar} autoComplete="family-name" />
        <CampoTexto etiqueta="Cédula de identidad" nombre="ci" valor={valores.ci} alCambiar={cambiar} placeholder="1234567" />
        <CampoTexto etiqueta="Celular (WhatsApp)" nombre="celular" tipo="tel" valor={valores.celular} alCambiar={cambiar} placeholder="70000000" autoComplete="tel" />
        <CampoSeleccion etiqueta="Rango de edad" nombre="rangoEdad" valor={valores.rangoEdad} alCambiar={cambiar} opciones={RANGOS_EDAD} />
        <CampoSeleccion etiqueta="Departamento" nombre="departamento" valor={valores.departamento} alCambiar={cambiar} opciones={DEPARTAMENTOS} />
        <CampoTexto etiqueta="Zona o barrio" nombre="zona" valor={valores.zona} alCambiar={cambiar} placeholder="Ej. Equipetrol" />
        <CampoSeleccion etiqueta="Grado de instrucción" nombre="gradoInstruccion" valor={valores.gradoInstruccion} alCambiar={cambiar} opciones={GRADOS_INSTRUCCION} />
        <CampoTexto etiqueta="Ocupación" nombre="ocupacion" valor={valores.ocupacion} alCambiar={cambiar} placeholder="Ej. Comerciante" />
        <CampoSeleccion etiqueta="Relación con el Banco Económico" nombre="relacionBanco" valor={valores.relacionBanco} alCambiar={cambiar} opciones={RELACIONES_BANCO} />

        <div className="formulario__completo">
          <Casilla nombre="participoAntes" marcada={valores.participoAntes} alCambiar={cambiar}>
            Ya participé en otros cursos del banco.
          </Casilla>
        </div>

        <div className="formulario__botones formulario__completo">
          <Boton type="submit" cargando={enviando}>
            Guardar datos
          </Boton>
        </div>
      </form>
    </section>
  );
}

export default FormularioPerfil;
