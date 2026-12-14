# Seguimiento de emprendedoras - Red Mujer

Proyecto universitario. Todos los datos de prueba son inventados.

## Base de datos (Neon)

Abrir el **SQL Editor** de Neon, pegar `backend/sql/base_datos.sql`, cambiar `PON_TU_CLAVE` (solo en el editor) y ejecutar una sola vez en una base vacía.
Después ejecutar `backend/sql/02_materiales.sql`.

## Cómo arrancar el backend

1. `cd backend`
2. `pnpm install` (si no tienes pnpm: `npm install -g pnpm@10`)
3. Copiar `.env.example` como `.env` (si no existe) y llenar `DATABASE_URL`.
4. Crear los modelos desde las tablas (PowerShell; vuelve a escribir esos archivos cada vez):
   ```
   $env:PGSSLMODE="require"
   pnpm exec sequelize-auto -o "./src/models" -d neondb -h TU_SERVIDOR -u neondb_owner -x "TU_CONTRASENA" -p 5432 -e postgres -l es5 --cp c
   ```
5. `pnpm start` y abrir http://localhost:3000/api/salud

## Rutas del backend

| Método y ruta | Qué hace |
| --- | --- |
| POST /api/acceso/registro | Crea la cuenta de una emprendedora |
| POST /api/acceso/sesion | Inicia sesión y devuelve el token |
| GET /api/acceso/perfil | Datos, roles y permisos (pide token) |
| GET /api/roles | Roles con sus permisos (solo con permiso) |
