// Envía un correo. Si no están los datos del servidor de correo (SMTP_*), solo lo muestra
// en la consola del servidor: así se puede probar sin configurar nada.
// texto = versión sencilla; html (opcional) = versión con formato, la que se ve en la mayoría de los correos.
const enviarCorreo = async (para, asunto, texto, html) => {
  if (!process.env.SMTP_HOST) {
    console.log("[correo de prueba]", para, "|", asunto, "|", texto);
    return;
  }

  const nodemailer = require("nodemailer"); // se carga aquí para que el servidor arranque aunque falte instalarlo
  const puerto = Number(process.env.SMTP_PUERTO || 587);
  const transporte = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: puerto,
    secure: puerto === 465, // 465 va cifrado desde el inicio; 587 se cifra después (STARTTLS)
    // Google muestra la contraseña de aplicación en grupos de 4 con espacios: se quitan por si se copió así
    auth: { user: process.env.SMTP_USUARIO, pass: String(process.env.SMTP_CLAVE || "").replace(/\s+/g, "") },
  });
  await transporte.sendMail({
    from: `"Red Mujer" <${process.env.SMTP_USUARIO}>`,
    to: para,
    subject: asunto,
    text: texto,
    html,
  });
};

module.exports = enviarCorreo;
