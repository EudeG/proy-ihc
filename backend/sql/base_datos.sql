-- Base de datos: seguimiento de emprendedoras Red Mujer (PostgreSQL / Neon)
-- Ejecutar UNA sola vez, en una base vacía.
-- Todos los datos son INVENTADOS.

-- pgcrypto sirve para guardar las contraseñas cifradas
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- ===== Tipos (listas de valores permitidos) =====
CREATE TYPE "enum_negocios_etapa" AS ENUM ('micro', 'pequena', 'pyme');
CREATE TYPE "enum_historial_etapas_etapa" AS ENUM ('micro', 'pequena', 'pyme');
CREATE TYPE "enum_cambios_permisos_accion" AS ENUM ('agregar', 'quitar');
CREATE TYPE "enum_actividades_tipo" AS ENUM ('capacitacion', 'webinar', 'programa');
CREATE TYPE "enum_actividades_modalidad" AS ENUM ('presencial', 'virtual');

-- ===== Tablas =====
CREATE TABLE usuarios (
  id                SERIAL PRIMARY KEY,
  nombres           VARCHAR(255) NOT NULL,
  apellidos         VARCHAR(255) NOT NULL,
  correo            VARCHAR(255) NOT NULL UNIQUE,
  contrasena        VARCHAR(255) NOT NULL,
  ci                VARCHAR(255) UNIQUE,
  celular           VARCHAR(255),
  rango_edad        VARCHAR(255),
  departamento      VARCHAR(255),
  zona              VARCHAR(255),
  grado_instruccion VARCHAR(255),
  relacion_banco    VARCHAR(255),
  ocupacion         VARCHAR(255),
  participo_antes   BOOLEAN DEFAULT false,
  acepta_datos      BOOLEAN DEFAULT false,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE negocios (
  id               SERIAL PRIMARY KEY,
  nombre           VARCHAR(255) NOT NULL,
  rubro            VARCHAR(255),
  cargo            VARCHAR(255),
  empleados        INTEGER DEFAULT 0,
  tiene_turnos     BOOLEAN DEFAULT false,
  formalizado      BOOLEAN DEFAULT false,
  tiene_credito    BOOLEAN DEFAULT false,
  interesa_credito BOOLEAN DEFAULT false,
  etapa            "enum_negocios_etapa" DEFAULT 'micro',
  usuario_id       INTEGER REFERENCES usuarios (id) ON DELETE SET NULL ON UPDATE CASCADE,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE historial_etapas (
  id         SERIAL PRIMARY KEY,
  etapa      "enum_historial_etapas_etapa" NOT NULL,
  negocio_id INTEGER REFERENCES negocios (id) ON DELETE SET NULL ON UPDATE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE roles (
  id         SERIAL PRIMARY KEY,
  nombre     VARCHAR(255) NOT NULL UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE permisos (
  id          SERIAL PRIMARY KEY,
  clave       VARCHAR(255) NOT NULL UNIQUE,
  descripcion VARCHAR(255) NOT NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Una persona puede tener varios roles
CREATE TABLE usuarios_roles (
  usuario_id INTEGER REFERENCES usuarios (id) ON DELETE CASCADE ON UPDATE CASCADE,
  rol_id     INTEGER REFERENCES roles (id) ON DELETE CASCADE ON UPDATE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (usuario_id, rol_id)
);

-- Un rol puede tener varios permisos
CREATE TABLE roles_permisos (
  rol_id     INTEGER REFERENCES roles (id) ON DELETE CASCADE ON UPDATE CASCADE,
  permiso_id INTEGER REFERENCES permisos (id) ON DELETE CASCADE ON UPDATE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (rol_id, permiso_id)
);

CREATE TABLE cambios_permisos (
  id         SERIAL PRIMARY KEY,
  accion     "enum_cambios_permisos_accion" NOT NULL,
  usuario_id INTEGER REFERENCES usuarios (id) ON DELETE SET NULL ON UPDATE CASCADE,
  rol_id     INTEGER REFERENCES roles (id) ON DELETE SET NULL ON UPDATE CASCADE,
  permiso_id INTEGER REFERENCES permisos (id) ON DELETE SET NULL ON UPDATE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE actividades (
  id             SERIAL PRIMARY KEY,
  titulo         VARCHAR(255) NOT NULL,
  tipo           "enum_actividades_tipo" NOT NULL,
  tematica       VARCHAR(255),
  modalidad      "enum_actividades_modalidad" NOT NULL,
  fecha_inicio   TIMESTAMPTZ NOT NULL,
  fecha_fin      TIMESTAMPTZ,
  cupo           INTEGER, -- vacío = sin límite
  lugar          VARCHAR(255), -- dirección (presencial) o enlace (virtual)
  imagen         VARCHAR(500), -- afiche de la actividad (dirección en Cloudinary)
  facilitador_id INTEGER REFERENCES usuarios (id) ON DELETE SET NULL ON UPDATE CASCADE,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at     TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE inscripciones (
  id           SERIAL PRIMARY KEY,
  asistio      BOOLEAN DEFAULT false,
  culmino      BOOLEAN DEFAULT false,
  usuario_id   INTEGER REFERENCES usuarios (id) ON DELETE SET NULL ON UPDATE CASCADE,
  actividad_id INTEGER REFERENCES actividades (id) ON DELETE SET NULL ON UPDATE CASCADE,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);
-- No se puede inscribir dos veces en la misma actividad
CREATE UNIQUE INDEX inscripciones_usuario_id_actividad_id ON inscripciones (usuario_id, actividad_id);

CREATE TABLE mensajes_foro (
  id             SERIAL PRIMARY KEY,
  texto          TEXT NOT NULL,
  oculto         BOOLEAN DEFAULT false,
  usuario_id     INTEGER REFERENCES usuarios (id) ON DELETE SET NULL ON UPDATE CASCADE,
  actividad_id   INTEGER REFERENCES actividades (id) ON DELETE SET NULL ON UPDATE CASCADE, -- vacío = foro general
  respuesta_a_id INTEGER REFERENCES mensajes_foro (id) ON DELETE SET NULL ON UPDATE CASCADE,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at     TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE videos (
  id         SERIAL PRIMARY KEY,
  titulo     VARCHAR(255) NOT NULL,
  disertante VARCHAR(255),
  descripcion TEXT,          -- de qué trata el webinar
  enlace     VARCHAR(255) NOT NULL,
  fecha      DATE,           -- cuándo se hizo el webinar
  categoria  VARCHAR(255),
  vistas     INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ===== Datos iniciales =====
INSERT INTO permisos (clave, descripcion) VALUES
  ('actividades.gestionar', 'Crear y editar actividades'),
  ('asistencia.registrar',  'Marcar la asistencia'),
  ('foro.responder',        'Responder en el foro del curso'),
  ('foro.moderar',          'Ocultar mensajes del foro'),
  ('videos.gestionar',      'Subir y editar grabaciones'),
  ('reportes.ver',          'Ver reportes e indicadores'),
  ('reportes.exportar',     'Descargar datos personales (informe RSE)'),
  ('permisos.gestionar',    'Cambiar los permisos de cada rol');

INSERT INTO roles (nombre) VALUES
  ('administradora'), ('moderadora'), ('facilitador'), ('analista'), ('emprendedora');

-- La administradora empieza con todos los permisos
INSERT INTO roles_permisos (rol_id, permiso_id)
SELECT r.id, p.id FROM roles r, permisos p WHERE r.nombre = 'administradora';

INSERT INTO roles_permisos (rol_id, permiso_id)
SELECT r.id, p.id FROM roles r, permisos p
WHERE r.nombre = 'moderadora'
  AND p.clave IN ('actividades.gestionar', 'asistencia.registrar', 'foro.responder', 'foro.moderar', 'videos.gestionar');

INSERT INTO roles_permisos (rol_id, permiso_id)
SELECT r.id, p.id FROM roles r, permisos p
WHERE r.nombre = 'facilitador' AND p.clave = 'foro.responder';

INSERT INTO roles_permisos (rol_id, permiso_id)
SELECT r.id, p.id FROM roles r, permisos p
WHERE r.nombre = 'analista' AND p.clave IN ('reportes.ver', 'reportes.exportar');

-- Cuentas de prueba. CAMBIA 'PON_TU_CLAVE' antes de ejecutar (es la contraseña de las 5)
WITH clave AS (SELECT crypt('PON_TU_CLAVE', gen_salt('bf', 10)) AS cifrada)
INSERT INTO usuarios (nombres, apellidos, correo, contrasena, acepta_datos)
SELECT p.nombres, 'Prueba', p.correo, clave.cifrada, true
FROM clave, (VALUES
  ('Ana',   'admin@prueba.test'),
  ('Maria', 'moderadora@prueba.test'),
  ('Luis',  'facilitador@prueba.test'),
  ('Carla', 'analista@prueba.test'),
  ('Rosa',  'emprendedora@prueba.test')
) AS p (nombres, correo);

INSERT INTO usuarios_roles (usuario_id, rol_id)
SELECT u.id, r.id
FROM (VALUES
  ('admin@prueba.test',        'administradora'),
  ('moderadora@prueba.test',   'moderadora'),
  ('facilitador@prueba.test',  'facilitador'),
  ('analista@prueba.test',     'analista'),
  ('emprendedora@prueba.test', 'emprendedora')
) AS a (correo, rol)
JOIN usuarios u ON u.correo = a.correo
JOIN roles r ON r.nombre = a.rol;

INSERT INTO negocios (nombre, rubro, cargo, usuario_id)
SELECT 'Kiosco de prueba', 'Alimentos', 'Propietaria', id FROM usuarios WHERE correo = 'emprendedora@prueba.test';

INSERT INTO historial_etapas (etapa, negocio_id)
SELECT 'micro', id FROM negocios;
