import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// El proxy envía las llamadas que empiezan con /api al backend (puerto 3000).
// Así el navegador cree que todo viene del mismo sitio y no hay problemas de CORS.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: { "/api": "http://localhost:3000" },
  },
});
