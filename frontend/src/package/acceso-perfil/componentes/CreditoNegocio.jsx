// Tarjeta "Interés en crédito": la emprendedora avisa si le interesa un crédito
import Interruptor from "../../../shared/components/Interruptor.jsx";
import "./Negocio.css";

function CreditoNegocio({ activado, cambiar }) {
  return (
    <section className="negocio__tarjeta">
      <h2 className="negocio__titulo-tarjeta">Interés en crédito</h2>
      <p className="negocio__nota">Si quieres crecer, avísale al equipo de Red Mujer y te contactan.</p>
      <Interruptor nombre="interesaCredito" activado={activado} alCambiar={cambiar}>
        Me interesa un crédito
      </Interruptor>
    </section>
  );
}

export default CreditoNegocio;
