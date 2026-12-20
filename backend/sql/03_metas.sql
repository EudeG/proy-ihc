-- Meta anual y límites de las etapas (editables por la administradora).
-- Ejecutar UNA vez, DESPUÉS de base_datos.sql y 02_materiales.sql
CREATE TABLE metas (
  id                      SERIAL PRIMARY KEY,
  anio                    INTEGER NOT NULL UNIQUE,
  emprendedoras_atendidas INTEGER NOT NULL, -- cuántas emprendedoras se quiere atender ese año
  created_at              TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at              TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE configuraciones (
  clave       VARCHAR(255) PRIMARY KEY,
  valor       INTEGER NOT NULL,
  descripcion VARCHAR(255) NOT NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

INSERT INTO configuraciones (clave, valor, descripcion) VALUES
  ('limite_pequena', 15, 'Hasta cuántas personas tiene una pequeña empresa; con más es PyME');

INSERT INTO permisos (clave, descripcion) VALUES
  ('metas.gestionar', 'Definir la meta anual y los límites de micro, pequeña y PyME');

INSERT INTO roles_permisos (rol_id, permiso_id)
SELECT r.id, p.id FROM roles r, permisos p
WHERE r.nombre = 'administradora' AND p.clave = 'metas.gestionar';
