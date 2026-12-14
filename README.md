# Seguimiento de emprendedoras - Red Mujer

Proyecto universitario. Todos los datos de prueba son inventados.

## Base de datos (Neon)

Abrir el **SQL Editor** de Neon, pegar `backend/sql/base_datos.sql`, cambiar `PON_TU_CLAVE` (solo en el editor) y ejecutar una sola vez en una base vacía.
Después ejecutar `backend/sql/02_materiales.sql`.

## Cómo arrancar el backend

1. `cd backend`
2. `npm install`
3. Copiar `.env.example` como `.env` (si no existe) y llenar `DATABASE_URL`.
4. `npm run modelos` (crea `src/modelos` leyendo las tablas; vuelve a escribir esos archivos cada vez).
5. `npm start` y abrir http://localhost:3000/api/salud
