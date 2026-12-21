// Botón que abre el selector de archivos y entrega el archivo elegido (un CSV)
import { useRef } from "react";
import Boton from "../../../shared/components/Boton.jsx";

function BotonSubirLista({ children, cargando, alElegir }) {
  const entrada = useRef(null);

  const elegir = (evento) => {
    const archivo = evento.target.files[0];
    evento.target.value = ""; // para poder volver a elegir el mismo archivo
    if (archivo) alElegir(archivo);
  };

  return (
    <>
      <input ref={entrada} type="file" accept=".csv,.txt,.xls,.xlsx" hidden onChange={elegir} />
      <Boton cargando={cargando} onClick={() => entrada.current.click()}>
        {children}
      </Boton>
    </>
  );
}

export default BotonSubirLista;
