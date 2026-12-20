// Parte visual del registro: solo muestra los campos. La lógica viene de useRegistro.
import Alerta from "../../../shared/components/Alerta.jsx";
import Boton from "../../../shared/components/Boton.jsx";
import CampoSeleccion from "../../../shared/components/CampoSeleccion.jsx";
import CampoTexto from "../../../shared/components/CampoTexto.jsx";
import Casilla from "../../../shared/components/Casilla.jsx";
import Tarjeta from "../../../shared/components/Tarjeta.jsx";
import { DEPARTAMENTOS, GRADOS_INSTRUCCION, RANGOS_EDAD, RELACIONES_BANCO } from "../datos/opcionesRegistro.js";
import "./Formulario.css";

function FormularioRegistro({ valores, cambiar, enviar, error, cargando }) {
  return (
    <Tarjeta titulo="Registro de emprendedora" tamano="ancha">
      <Alerta>{error}</Alerta>

      <form className="formulario formulario--rejilla" onSubmit={enviar}>
        <CampoTexto etiqueta="Nombre(s)" nombre="nombres" valor={valores.nombres} alCambiar={cambiar} autoComplete="given-name" requerido />
        <CampoTexto etiqueta="Apellido(s)" nombre="apellidos" valor={valores.apellidos} alCambiar={cambiar} autoComplete="family-name" requerido />
        <CampoTexto etiqueta="Cédula de identidad" nombre="ci" valor={valores.ci} alCambiar={cambiar} placeholder="1234567" />
        <CampoTexto etiqueta="Celular (WhatsApp)" nombre="celular" tipo="tel" valor={valores.celular} alCambiar={cambiar} placeholder="70000000" autoComplete="tel" />
        <CampoTexto etiqueta="Correo electrónico" nombre="correo" tipo="email" valor={valores.correo} alCambiar={cambiar} placeholder="tucorreo@ejemplo.com" autoComplete="email" requerido />
        <CampoTexto
          etiqueta="Contraseña"
          nombre="contrasena"
          tipo="password"
          valor={valores.contrasena}
          alCambiar={cambiar}
          placeholder="Mínimo 8 caracteres"
          autoComplete="new-password"
          longitudMinima={8}
          requerido
        />
        <CampoSeleccion etiqueta="Rango de edad" nombre="rangoEdad" valor={valores.rangoEdad} alCambiar={cambiar} opciones={RANGOS_EDAD} />
        <CampoSeleccion etiqueta="Departamento" nombre="departamento" valor={valores.departamento} alCambiar={cambiar} opciones={DEPARTAMENTOS} />
        <CampoSeleccion etiqueta="Grado de instrucción" nombre="gradoInstruccion" valor={valores.gradoInstruccion} alCambiar={cambiar} opciones={GRADOS_INSTRUCCION} />
        <CampoSeleccion etiqueta="Relación con el Banco Económico" nombre="relacionBanco" valor={valores.relacionBanco} alCambiar={cambiar} opciones={RELACIONES_BANCO} />

        <p className="formulario__nota formulario__completo">Al registrarte quedas como emprendedora.</p>

        <div className="formulario__completo">
          <Casilla nombre="aceptaDatos" marcada={valores.aceptaDatos} alCambiar={cambiar} requerida>
            Acepto que mis datos se usen solo para el seguimiento del programa Red Mujer.
          </Casilla>
        </div>

        <div className="formulario__botones formulario__completo">
          <Boton type="submit" cargando={cargando}>
            Crear cuenta
          </Boton>
          <Boton variante="secundario" hacia="/iniciar-sesion">
            Ya tengo cuenta
          </Boton>
        </div>
      </form>
    </Tarjeta>
  );
}

export default FormularioRegistro;
