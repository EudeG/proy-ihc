// Dice dónde está guardado un material según su dirección. Ej.: "https://drive.google.com/..." -> "Google Drive"
const SITIOS = [
  ["drive.google.com", "Google Drive"],
  ["docs.google.com", "Google Docs"],
  ["1drv.ms", "OneDrive"],
  ["onedrive", "OneDrive"],
  ["sharepoint.com", "SharePoint"],
  ["dropbox.com", "Dropbox"],
  ["youtube.com", "YouTube"],
  ["youtu.be", "YouTube"],
  ["canva.com", "Canva"],
];

// Solo se abren direcciones web (nunca "javascript:" u otras)
export const esEnlaceWeb = (enlace) => /^https?:\/\//i.test(enlace);

export const nombreEnlace = (enlace) => {
  try {
    const sitio = new URL(enlace).hostname.replace(/^www\./, "");
    const conocido = SITIOS.find(([parte]) => sitio.includes(parte));
    return conocido ? conocido[1] : sitio;
  } catch {
    return "Enlace";
  }
};
