-- Dos cuentas para probar con correos reales (por ejemplo, el correo de recuperar contraseña):
-- una emprendedora y una administradora. Ejecutar DESPUÉS de 05_semilla.sql. Se puede repetir sin duplicar nada.
-- La contraseña de las dos es la misma que la de emprendedora@prueba.test (se copia de esa cuenta);
-- si usan "Recuperar contraseña", les llega una temporal por correo.
-- Los demás datos son inventados. Si no quieres subir tus correos a GitHub, agrega este archivo al .gitignore.

INSERT INTO usuarios (nombres, apellidos, correo, contrasena, ci, celular, rango_edad, departamento, zona, grado_instruccion, relacion_banco, ocupacion, participo_antes, acepta_datos)
SELECT v.nombres, v.apellidos, v.correo, (SELECT contrasena FROM usuarios WHERE correo = 'emprendedora@prueba.test'),
       v.ci, v.celular, '26 a 35 años', 'Santa Cruz', v.zona, 'Universitario', 'Cliente', v.ocupacion, false, true
FROM (VALUES
  ('Eudenia', 'Flores Prueba', 'eudeniaflores@gmail.com', '9000012', '70010012', 'UAGRM', 'Emprendedora'),
  ('Gandira', 'Flores Prueba', 'gandirafv@gmail.com',     '9000013', '70010013', 'Centro', 'Administradora del programa')
) AS v (nombres, apellidos, correo, ci, celular, zona, ocupacion)
ON CONFLICT DO NOTHING;

INSERT INTO usuarios_roles (usuario_id, rol_id)
SELECT u.id, r.id
FROM usuarios u
JOIN roles r ON r.nombre = CASE WHEN u.correo = 'gandirafv@gmail.com' THEN 'administradora' ELSE 'emprendedora' END
WHERE u.correo IN ('eudeniaflores@gmail.com', 'gandirafv@gmail.com')
ON CONFLICT DO NOTHING;

-- La emprendedora ya viene inscrita en dos actividades: una que ya pasó (con asistencia, así que tiene certificado) y una próxima.
-- No tiene negocio: lo puede registrar ella en "Mi negocio" durante la prueba.
INSERT INTO inscripciones (usuario_id, actividad_id, asistio, culmino)
SELECT u.id, a.id, (a.fecha_inicio < now()), false
FROM usuarios u, actividades a
WHERE u.correo = 'eudeniaflores@gmail.com'
  AND a.titulo IN ('Atención al cliente que fideliza', 'Presentaciones de venta que convencen')
ON CONFLICT DO NOTHING;

-- Una pregunta suya en el foro de una actividad, todavía sin respuesta, para que la administradora la conteste en la prueba
INSERT INTO mensajes_foro (texto, usuario_id, actividad_id, created_at, updated_at)
SELECT E'¿Puedo ir con una compañera?\nQuisiera invitar a una amiga que también tiene un emprendimiento. ¿Tiene que inscribirse ella también?',
       u.id, a.id, now() - interval '3 hours', now() - interval '3 hours'
FROM usuarios u, actividades a
WHERE u.correo = 'eudeniaflores@gmail.com' AND a.titulo = 'Presentaciones de venta que convencen'
  AND NOT EXISTS (SELECT 1 FROM mensajes_foro m WHERE m.texto LIKE '¿Puedo ir con una compañera?%');
