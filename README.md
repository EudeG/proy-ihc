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
| GET /api/actividades | Lista de actividades (pide token) |
| GET /api/actividades/:id | Una actividad (pide token) |
| POST /api/actividades | Crea una actividad (permiso `actividades.gestionar`) |
| PUT /api/actividades/:id | Edita una actividad (permiso `actividades.gestionar`) |
| DELETE /api/actividades/:id | Elimina una actividad sin inscritas (permiso `actividades.gestionar`) |
| GET /api/inscripciones/mias | Mis inscripciones (pide token) |
| POST /api/inscripciones | Me inscribo a una actividad (pide token) |
| DELETE /api/inscripciones/:id | Cancelo mi inscripción (pide token) |
| GET /api/inscripciones/actividad/:actividadId | Inscritas de una actividad (permiso `asistencia.registrar`) |
| PUT /api/inscripciones/:id/asistencia | Marca si asistió (permiso `asistencia.registrar`) |
