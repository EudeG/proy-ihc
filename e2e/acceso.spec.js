// Pruebas E2E del acceso: iniciar sesión, cerrar sesión y rutas privadas (CU de acceso)
import { expect, test } from "@playwright/test";
import { CORREO_EMPRENDEDORA, entrarComo } from "./ayudas.js";

test("con una contraseña incorrecta muestra el error y no deja entrar", async ({ page }) => {
  await page.goto("/iniciar-sesion");
  await page.getByLabel("Correo electrónico").fill(CORREO_EMPRENDEDORA);
  await page.getByLabel("Contraseña", { exact: true }).fill("clave-equivocada-123");
  await page.getByRole("button", { name: "Ingresar" }).click();

  await expect(page.getByRole("alert")).toContainText("Correo o contraseña incorrectos");
  await expect(page).toHaveURL(/iniciar-sesion/);
});

test("al entrar ve su panel y al cerrar sesión vuelve al inicio de sesión", async ({ page }) => {
  await entrarComo(page, CORREO_EMPRENDEDORA);
  await expect(page.getByRole("heading", { name: /Hola, Rosa/ })).toBeVisible();

  await page.getByRole("button", { name: "Cerrar sesión" }).click();
  await expect(page).toHaveURL(/iniciar-sesion/);
});

test("sin sesión, una ruta privada manda a iniciar sesión", async ({ page }) => {
  await page.goto("/actividades");
  await expect(page).toHaveURL(/iniciar-sesion/);
});
