// Pruebas E2E de permisos: cada rol ve en el menú solo lo que puede usar
import { expect, test } from "@playwright/test";
import { CORREO_ADMINISTRADORA, CORREO_EMPRENDEDORA, entrarComo } from "./ayudas.js";

test("la emprendedora ve su menú y no ve las opciones de administración", async ({ page }) => {
  await entrarComo(page, CORREO_EMPRENDEDORA);
  const menu = page.getByRole("navigation");

  await expect(menu.getByRole("link", { name: "Mi negocio" })).toBeVisible();
  await expect(menu.getByRole("link", { name: "Usuarias" })).toHaveCount(0);
  await expect(menu.getByRole("link", { name: "Roles y permisos" })).toHaveCount(0);
  await expect(menu.getByRole("link", { name: "Reportes" })).toHaveCount(0);
});

test("la administradora ve las opciones de administración", async ({ page }) => {
  await entrarComo(page, CORREO_ADMINISTRADORA);
  const menu = page.getByRole("navigation");

  await expect(menu.getByRole("link", { name: "Usuarias" })).toBeVisible();
  await expect(menu.getByRole("link", { name: "Roles y permisos" })).toBeVisible();
  await expect(menu.getByRole("link", { name: "Reportes" })).toBeVisible();
});
