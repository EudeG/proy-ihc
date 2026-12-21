// Configuración de las pruebas E2E (de punta a punta): abren el sistema en un navegador de verdad.
// Antes de correrlas hay que tener encendidos el backend (puerto 3000) y el frontend (puerto 5173).
import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  timeout: 30000,
  workers: 1, // una prueba a la vez, porque todas usan la misma base de datos
  reporter: [["list"]],
  use: {
    baseURL: "http://localhost:5173",
    screenshot: "only-on-failure", // si una prueba falla, guarda una foto de la pantalla
    trace: "retain-on-failure", // y el paso a paso para verlo con: pnpm exec playwright show-trace
  },
});
