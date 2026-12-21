// Prueba E2E del foro: la emprendedora publica una pregunta y la moderadora la oculta
import { expect, test } from "@playwright/test";
import { CORREO_EMPRENDEDORA, CORREO_MODERADORA, entrarComo, irA } from "./ayudas.js";

test("la emprendedora publica una pregunta y la moderadora la oculta", async ({ browser }) => {
  const pregunta = `Pregunta de prueba E2E ${Date.now()}`;

  // 1) La emprendedora publica la pregunta en el foro general
  const paginaEmprendedora = await browser.newPage();
  await entrarComo(paginaEmprendedora, CORREO_EMPRENDEDORA);
  await irA(paginaEmprendedora, "Foros");
  await paginaEmprendedora.getByRole("button", { name: "Nueva pregunta" }).click();
  await paginaEmprendedora.getByLabel("Escribe tu pregunta").fill(pregunta);
  await paginaEmprendedora.getByRole("button", { name: "Publicar" }).click();
  await expect(paginaEmprendedora.getByText(pregunta).first()).toBeVisible();

  // 2) La moderadora la ve y la oculta (así la prueba no deja basura en el foro)
  const paginaModeradora = await browser.newPage();
  await entrarComo(paginaModeradora, CORREO_MODERADORA);
  await irA(paginaModeradora, "Foros");
  await paginaModeradora.getByRole("button", { name: pregunta }).click();
  await paginaModeradora.getByRole("button", { name: "Ocultar" }).first().click();
  await paginaModeradora.getByRole("button", { name: "Sí, ocultar" }).click();
  await expect(paginaModeradora.getByRole("button", { name: pregunta })).toHaveCount(0);
});
