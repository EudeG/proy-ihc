// Panel para subir el Excel (.xlsx) o CSV con varias grabaciones, y ver qué se cargó y qué se omitió
import Alerta from "../../../shared/components/Alerta.jsx";
import Boton from "../../../shared/components/Boton.jsx";
import "./GestionGrabaciones.css";

const FILAS_VISIBLES = 10; // cuántas filas omitidas se listan; el resto se resume en "y N más"

const resumen = ({ cargadas, yaEstaban }) => {
  const partes = [`Se cargaron ${cargadas} ${cargadas === 1 ? "grabación" : "grabaciones"}`];
  if (yaEstaban > 0) partes.push(`${yaEstaban} ya estaban cargadas`);
  return `${partes.join(". ")}.`;
};

function CargaArchivo({ carga, alCerrar }) {
  const { resultado } = carga;

  return (
    <section className="gestion__panel">
      <h2 className="gestion__titulo-panel">Subir Excel o CSV</h2>
      <p className="gestion__ayuda">
        La primera fila lleva los encabezados: <strong>Título</strong>, Disertante, Descripción, <strong>Link</strong>, Fecha y Categoría. Solo Título y Link
        son obligatorios, y las columnas pueden ir en cualquier orden. Si el Excel tiene varias hojas, se lee la que se llama "Webinars". Los videos que ya
        están cargados no se repiten.
      </p>

      <input key={carga.clave} className="gestion__archivo" type="file" accept=".xlsx,.csv" onChange={carga.elegirArchivo} aria-label="Archivo Excel o CSV" />

      <Alerta>{carga.error}</Alerta>
      {resultado && (
        <>
          <Alerta tipo={resultado.cargadas > 0 || resultado.yaEstaban > 0 ? "exito" : "error"}>{resumen(resultado)}</Alerta>
          {resultado.omitidas.length > 0 && (
            <div className="gestion__omitidas">
              <p>No se cargaron {resultado.omitidas.length} filas. Corrígelas en tu archivo y vuelve a subirlo:</p>
              <ul>
                {resultado.omitidas.slice(0, FILAS_VISIBLES).map((fila) => (
                  <li key={fila.fila}>
                    Fila {fila.fila} · {fila.titulo}: {fila.motivo}
                  </li>
                ))}
              </ul>
              {resultado.omitidas.length > FILAS_VISIBLES && <p>Y {resultado.omitidas.length - FILAS_VISIBLES} más.</p>}
            </div>
          )}
        </>
      )}

      <div className="gestion__acciones">
        <Boton variante="secundario" onClick={alCerrar}>
          Cerrar
        </Boton>
        <Boton onClick={carga.subir} cargando={carga.subiendo} deshabilitado={!carga.archivo}>
          Subir archivo
        </Boton>
      </div>
    </section>
  );
}

export default CargaArchivo;
