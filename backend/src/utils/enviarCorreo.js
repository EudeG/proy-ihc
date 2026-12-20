// Envía un correo. Si no están los datos del servidor de correo (SMTP_*), solo lo muestra
// en la consola del servidor: así se puede probar sin configurar nada
const enviarCorreo = async (para, asunto, texto) => {
  if (!process.env.SMTP_HOST) {
    console.log("[correo de prueba]", para, "|", asunto, "|", texto);
    return;
  }

  const nodemailer = require("nodemailer"); // se carga aquí para que el servidor arranque aunque falte instalarlo
  const transporte = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PUERTO || 587),
    secure: process.env.SMTP_PUERTO === "465",
    auth: { user: process.env.SMTP_USUARIO, pass: process.env.SMTP_CLAVE },
  });
  await transporte.sendMail({ from: process.env.SMTP_USUARIO, to: para, subject: asunto, text: texto });
};

module.exports = enviarCorreo;
