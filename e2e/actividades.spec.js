// Prueba E2E del flujo principal de la emprendedora: inscribirse a una actividad y cancelar la inscripción
import { expect, test } from "@playwright/test";
import { CORREO_EMPRENDEDORA, entrarComo, irA } from "./ayudas.js";

const ACTIVIDAD = "Planificación del año para tu negocio"; // actividad próxima de la semilla

test("la emprendedora se inscribe a una actividad y luego cancela", async ({ page }) => {
  await entrarComo(page, CORREO_EMPRENDEDORA);
  await irA(page, "Actividades");

  // La tarjeta de esa actividad
  const tarjeta = page.locator("article", { has: page.getByRole("heading", { name: ACTIVIDAD }) });

  await tarjeta.getByRole("button", { name: "Inscribirme" }).click();
  await expect(tarjeta.getByRole("button", { name: "Cancelar inscripción" })).toBeVisible();

  // Se cancela para dejar la base de datos como estaba
  await tarjeta.getByRole("button", { name: "Cancelar inscripción" }).click();
  await expect(tarjeta.getByRole("button", { name: "Inscribirme" })).toBeVisible();
});
