// Funciones que repiten varias pruebas
import { expect } from "@playwright/test";

// Las cuentas de prueba (semilla) comparten la contraseña que pusiste al crear la base de datos.
// No se escribe aquí: se pasa al correr las pruebas con la variable CLAVE_PRUEBA.
const CLAVE = process.env.CLAVE_PRUEBA;

export const CORREO_EMPRENDEDORA = "emprendedora@prueba.test";
export const CORREO_ADMINISTRADORA = "admin@prueba.test";
export const CORREO_MODERADORA = "moderadora@prueba.test";

// Inicia sesión escribiendo el correo y la contraseña en la pantalla, como lo haría una persona
export async function entrarComo(page, correo) {
  if (!CLAVE) throw new Error("Falta la variable CLAVE_PRUEBA (la contraseña de las cuentas de prueba)");

  await page.goto("/iniciar-sesion");
  await page.getByLabel("Correo electrónico").fill(correo);
  await page.getByLabel("Contraseña", { exact: true }).fill(CLAVE);
  await page.getByRole("button", { name: "Ingresar" }).click();
  await expect(page).toHaveURL(/\/panel/);
}

// Va a una pantalla usando el menú lateral (así no se confunde con otros enlaces de la página)
export const irA = (page, opcion) => page.getByRole("navigation").getByRole("link", { name: opcion, exact: true }).click();
