// Prueba E2E de Mi negocio: la etapa (micro, pequeña o PyME) cambia sola al escribir los empleados
import { expect, test } from "@playwright/test";
import { CORREO_EMPRENDEDORA, entrarComo, irA } from "./ayudas.js";

test("al escribir muchos empleados el negocio se marca como PyME (sin guardar)", async ({ page }) => {
  await entrarComo(page, CORREO_EMPRENDEDORA);
  await irA(page, "Mi negocio");

  await page.getByLabel("Cantidad de empleados").fill("40");

  await expect(page.locator(".etapas__item--actual")).toHaveText("PyME");
});
