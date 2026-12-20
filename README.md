# Seguimiento de emprendedoras - Red Mujer

Proyecto universitario. Todos los datos de prueba son inventados.

## Base de datos (Neon)

## Cómo arrancar el backend

1. `cd backend`
2. `pnpm install` (si no tienes pnpm: `npm install -g pnpm@10`)
3. Copiar `.env.example` como `.env` (si no existe) y llenar `DATABASE_URL`.
4. Crear los modelos desde las tablas (PowerShell; vuelve a escribir esos archivos cada vez):
   ```
   $env:PGSSLMODE="require"
   pnpm exec sequelize-auto -o "./src/models" -d neondb -h TU_SERVIDOR -u neondb_owner -x "TU_CONTRASENA" -p 5432 -e postgres -l es5 --cp c
   ```
5. `pnpm add exceljs nodemailer` (una sola vez: descarga del informe en Excel y envío de correos)
6. `pnpm start` y abrir http://localhost:3000/api/salud

## Estructura del backend (por paquetes)

Los `controllers` y las `routes` están agrupados en carpetas, una por cada paquete del diagrama de casos de uso. Dentro va un `<tema>.controller.js` y su `<tema>.route.js` con el mismo nombre de carpeta.

| Paquete (carpeta)         | Temas                                |
| ------------------------- | ------------------------------------ |
| `acceso-perfil`           | `acceso`, `negocio`, `configuracion` |
| `actividades-asistencia`  | `actividad`, `inscripcion`           |
| `foros-contenido`         | `foro`, `video`, `material`          |
| `reportes-administracion` | `reporte`, `meta`, `usuario`, `rol`  |

Fuera de los paquetes, porque los usan varios: `config` (base de datos y modelos), `models`, `middleware` (sesión y permisos), `utils` y `servidor.js`.

## Cómo arrancar el front (React)

1. Tener el backend funcionando (`pnpm start` en `backend`).
2. En otra terminal: `cd frontend`
3. `pnpm install` (una sola vez)
4. `pnpm dev` y abrir http://localhost:5173

El front le habla al backend con el prefijo `/api`; `vite.config.js` lo redirige al puerto 3000.

## Estructura del front (por paquetes y por capas)

Igual que el backend, cada paquete del diagrama de casos de uso tiene su carpeta en `frontend/src/package/`. Dentro, cada cosa va en su capa:

| Carpeta | Qué contiene |
| --- | --- |
| `paginas` | Arman una pantalla completa juntando componentes y ganchos |
| `componentes` | Solo lo visual (formularios, tarjetas); no llaman a la API |
| `ganchos` | La lógica de la pantalla: datos del formulario, envío, errores (`useXxx`) |
| `servicios` | Las llamadas al backend (consumo de la API) |
| `datos` | Listas fijas, como las opciones de los campos de selección |

Lo que usan todos los paquetes está en `frontend/src/shared`: `components` (botón, campos, tarjeta), `api` (cliente que habla con el backend), `sesion` (quién inició sesión) y `routes` (páginas protegidas). Los colores y medidas están en `src/style/variables.css`, y cada componente tiene su propio `.css`.

## Rutas del backend

| Método y ruta                                                 | Qué hace                                                                                                      |
| ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| POST /api/acceso/registro                                     | Crea la cuenta de una emprendedora                                                                            |
| POST /api/acceso/sesion                                       | Inicia sesión y devuelve el token                                                                             |
| GET /api/acceso/perfil                                        | Datos, roles y permisos (pide token)                                                                          |
| PUT /api/acceso/perfil                                        | Edita mis datos personales (pide token)                                                                       |
| POST /api/acceso/recuperar                                    | Envía al correo el enlace para cambiar la contraseña                                                          |
| POST /api/acceso/restablecer                                  | Guarda la contraseña nueva con el enlace del correo                                                           |
| GET /api/roles                                                | Roles con sus permisos (solo con permiso)                                                                     |
| GET /api/actividades                                          | Lista de actividades (pide token)                                                                             |
| GET /api/actividades/:id                                      | Una actividad (pide token)                                                                                    |
| POST /api/actividades                                         | Crea una actividad (permiso `actividades.gestionar`)                                                          |
| PUT /api/actividades/:id                                      | Edita una actividad (permiso `actividades.gestionar`)                                                         |
| DELETE /api/actividades/:id                                   | Elimina una actividad sin inscritas (permiso `actividades.gestionar`)                                         |
| GET /api/inscripciones/mias                                   | Mis inscripciones (pide token)                                                                                |
| POST /api/inscripciones                                       | Me inscribo a una actividad (pide token)                                                                      |
| DELETE /api/inscripciones/:id                                 | Cancelo mi inscripción (pide token)                                                                           |
| GET /api/inscripciones/actividad/:actividadId                 | Inscritas de una actividad (permiso `asistencia.registrar`)                                                   |
| PUT /api/inscripciones/:id/asistencia                         | Marca si asistió (permiso `asistencia.registrar`)                                                             |
| PUT /api/inscripciones/actividad/:actividadId/culminados      | Marca los culminados que entregó Unifranz, por carnet o correo (permiso `asistencia.registrar`)               |
| GET /api/inscripciones/actividad/:actividadId/certifier       | Descarga el CSV con quienes cumplieron, para Certifier (permiso `asistencia.registrar`)                       |
| GET /api/negocios/mios                                        | Mis negocios con el historial de etapas (pide token)                                                          |
| POST /api/negocios                                            | Registra un negocio; la etapa se calcula sola (pide token)                                                    |
| PUT /api/negocios/:id                                         | Edita mi negocio; si cambia de etapa queda en el historial (pide token)                                       |
| GET /api/foros                                                | Mensajes del foro general, o de una actividad con `?actividadId=` (pide token)                                |
| POST /api/foros                                               | Publica un mensaje (pide token)                                                                               |
| POST /api/foros/:id/respuesta                                 | Responde un mensaje (permiso `foro.responder`)                                                                |
| PUT /api/foros/:id/oculto                                     | Oculta o muestra un mensaje (permiso `foro.moderar`)                                                          |
| GET /api/videos                                               | Webinars grabados, con `?categoria=` opcional (pide token)                                                    |
| GET /api/videos/:id                                           | Una grabación (pide token)                                                                                    |
| POST /api/videos/:id/vista                                    | Suma una vista (pide token)                                                                                   |
| POST /api/videos, PUT /api/videos/:id, DELETE /api/videos/:id | Agrega, edita y elimina grabaciones (permiso `videos.gestionar`)                                              |
| POST /api/videos/lote                                         | Carga varias grabaciones de una vez, el Excel de webinars ya convertido a lista (permiso `videos.gestionar`)  |
| GET /api/materiales/actividad/:actividadId                    | Material de una actividad (pide token)                                                                        |
| POST /api/materiales, DELETE /api/materiales/:id              | Sube y quita material (permiso `contenido.subir`)                                                             |
| GET /api/reportes/indicadores                                 | Números generales y avance de la meta; filtros `?desde=&hasta=&departamento=&etapa=` (permiso `reportes.ver`) |
| GET /api/reportes/rse                                         | Informe de RSE en datos; con `?formato=excel` se descarga el .xlsx (permiso `reportes.exportar`)              |
| GET /api/usuarios                                             | Usuarias con sus roles (permiso `permisos.gestionar`)                                                         |
| PUT /api/usuarios/:id/roles                                   | Cambia los roles de una usuaria (permiso `permisos.gestionar`)                                                |
| GET /api/roles/permisos                                       | Todos los permisos que existen (permiso `permisos.gestionar`)                                                 |
| PUT /api/roles/:id/permisos                                   | Cambia los permisos de un rol y lo anota en `cambios_permisos` (permiso `permisos.gestionar`)                 |
| GET /api/metas?anio=2026                                      | Meta del año y cuánto se avanzó (permiso `reportes.ver`)                                                      |
| PUT /api/metas/:anio                                          | Define la meta anual (permiso `metas.gestionar`)                                                              |
| GET /api/configuraciones                                      | Límites editables, como el de la pequeña empresa (permiso `metas.gestionar`)                                  |
| PUT /api/configuraciones/:clave                               | Cambia un límite (permiso `metas.gestionar`)                                                                  |

Si falta configurar el correo (`SMTP_*` en `.env`), el enlace de recuperar contraseña aparece en la consola del servidor.
