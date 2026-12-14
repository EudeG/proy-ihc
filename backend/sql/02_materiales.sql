-- Material que sube el facilitador en cada actividad.
-- Ejecutar UNA vez, DESPUÉS de base_datos.sql
CREATE TABLE materiales (
  id           SERIAL PRIMARY KEY,
  titulo       VARCHAR(255) NOT NULL,
  enlace       VARCHAR(255) NOT NULL,
  actividad_id INTEGER NOT NULL REFERENCES actividades (id) ON DELETE CASCADE ON UPDATE CASCADE,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);

INSERT INTO permisos (clave, descripcion) VALUES ('contenido.subir', 'Subir material del curso');

INSERT INTO roles_permisos (rol_id, permiso_id)
SELECT r.id, p.id FROM roles r, permisos p
WHERE r.nombre IN ('administradora', 'facilitador') AND p.clave = 'contenido.subir';
