// Pide a Cloudinary la imagen ya reducida (más liviana y rápida de cargar).
// ancho: ancho en píxeles. f_auto y q_auto = mejor formato y calidad automáticos.
// Si la dirección no es de Cloudinary, se devuelve igual.
export const imagenNube = (url, ancho) => (url && url.includes("/upload/") ? url.replace("/upload/", `/upload/f_auto,q_auto,w_${ancho}/`) : url);
