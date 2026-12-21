// Hace que el navegador descargue un archivo que ya tenemos en memoria
export const guardarArchivo = (archivo, nombre) => {
  const enlace = document.createElement("a");
  enlace.href = URL.createObjectURL(archivo);
  enlace.download = nombre;
  enlace.click();
  URL.revokeObjectURL(enlace.href);
};
