// Saca el código de un video de YouTube desde su enlace. Si no es de YouTube devuelve null.
// Sirve para: youtube.com/watch?v=CODIGO, youtu.be/CODIGO, youtube.com/embed/CODIGO, /live/CODIGO y /shorts/CODIGO
export const idYoutube = (enlace) => {
  try {
    const url = new URL(enlace);
    const host = url.hostname.replace(/^www\.|^m\./, "");
    let codigo = null;
    if (host === "youtu.be") codigo = url.pathname.slice(1);
    else if (host === "youtube.com" || host === "youtube-nocookie.com") {
      codigo = url.searchParams.get("v") || url.pathname.match(/^\/(?:embed|live|shorts)\/([^/?]+)/)?.[1];
    }
    return codigo && /^[\w-]{6,}$/.test(codigo) ? codigo : null;
  } catch {
    return null; // el texto no es una dirección web
  }
};

// Miniatura que YouTube guarda de cada video
export const miniaturaYoutube = (id) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
