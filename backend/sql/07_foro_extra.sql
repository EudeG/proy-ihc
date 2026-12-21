-- Más conversaciones de foro para mostrar en la prueba. Ejecutar DESPUÉS de 05_semilla.sql y 06_usuarios_correo.sql.
-- Se puede repetir sin duplicar nada. Todos los mensajes son inventados.
-- Deja SIN responder la pregunta de eudeniaflores@gmail.com en "Presentaciones de venta que convencen",
-- para contestarla en vivo con la cuenta de administradora.

-- ===== Preguntas nuevas (la primera línea es el título que se ve en la lista) =====
INSERT INTO mensajes_foro (texto, usuario_id, actividad_id, created_at, updated_at)
SELECT v.texto, u.id, a.id, now() - v.hace, now() - v.hace
FROM (VALUES
  ('gandirafv@gmail.com',          NULL::text, E'¡Bienvenidas al foro de Red Mujer!\nAquí pueden hacer preguntas sobre las capacitaciones, los webinars y sus negocios. Cada capacitación tiene además su propio foro: elíjanlo arriba, en la lista "Foro".', interval '5 days'),
  ('eudeniaflores@gmail.com',      NULL,       E'¿Cuándo es el próximo webinar?\nMe interesa el de crédito y no sé en qué fecha se hace.', interval '1 day 4 hours'),
  ('elena.cuellar@prueba.test',    NULL,       E'¿Se puede participar si mi negocio es muy pequeño?\nVendo en un puesto del mercado y trabajo sola. ¿Igual puedo inscribirme a las capacitaciones?', interval '3 days'),
  ('eudeniaflores@gmail.com',      'Atención al cliente que fideliza', E'Gracias por el taller\nMe gustó mucho el ejercicio de ponerse en el lugar del cliente. ¿Dónde puedo ver de nuevo el material?', interval '4 days'),
  ('carmen.flores@prueba.test',    'Introducción al crédito para emprendedoras', E'¿Qué documentos piden para un primer crédito?\nQuisiera ir preparando mis papeles antes del webinar.', interval '20 hours'),
  ('valeria.suarez@prueba.test',   'Presentaciones de venta que convencen', E'¿Hay que llevar computadora?\nQuiero practicar mi presentación, ¿puedo llevar mi laptop o proyectan ustedes?', interval '8 hours'),
  ('monica.ibanez@prueba.test',    'Cómo formalizar tu emprendimiento', E'¿Cuánto cuesta registrar el negocio?\nEstoy viendo si me conviene formalizarme ahora o esperar unos meses.', interval '15 days')
) AS v (autor, actividad, texto, hace)
JOIN usuarios u ON u.correo = v.autor
LEFT JOIN actividades a ON a.titulo = v.actividad
WHERE NOT EXISTS (SELECT 1 FROM mensajes_foro m WHERE m.texto = v.texto);

-- ===== Respuestas =====
-- "pregunta" es la primera línea de la pregunta a la que responden (queda en el mismo foro que ella)
INSERT INTO mensajes_foro (texto, usuario_id, actividad_id, respuesta_a_id, created_at, updated_at)
SELECT v.texto, u.id, p.actividad_id, p.id, p.created_at + v.despues, p.created_at + v.despues
FROM (VALUES
  ('eudeniaflores@gmail.com',    '¡Bienvenidas al foro de Red Mujer!', E'¡Gracias! Qué bueno que ya esté listo para preguntar.', interval '2 hours'),
  ('moderadora@prueba.test',     '¿Cuándo es el próximo webinar?', E'Los webinars son los miércoles de 18:00 a 19:00. En "Actividades" ves la fecha exacta del de crédito y puedes inscribirte desde ahí.', interval '3 hours'),
  ('eudeniaflores@gmail.com',    '¿Cuándo es el próximo webinar?', E'¡Listo, ya me inscribí! Gracias.', interval '5 hours'),
  ('moderadora@prueba.test',     '¿Se puede participar si mi negocio es muy pequeño?', E'¡Claro, Elena! Las capacitaciones son para todas las emprendedoras, también las que trabajan solas. Inscríbete en "Actividades".', interval '4 hours'),
  ('lucia.mamani@prueba.test',   '¿Se puede participar si mi negocio es muy pequeño?', E'Yo empecé sola en mi tienda y me ayudó mucho venir. Anímate.', interval '1 day'),
  ('facilitador@prueba.test',    'Gracias por el taller', E'¡Qué bueno que te sirvió! El material de cada capacitación está en la tarjeta de la actividad, en "Ver material".', interval '6 hours'),
  ('marcela.rojas@prueba.test',  'Gracias por el taller', E'Si quieres, practica el ejercicio con una clienta real esta semana y cuéntanos cómo te fue.', interval '1 day'),
  ('facilitador@prueba.test',    '¿Qué documentos piden para un primer crédito?', E'Lo habitual es tu cédula, un comprobante de domicilio y algo que muestre tus ventas, como un cuaderno de ingresos. En el webinar lo vemos con más detalle.', interval '5 hours'),
  ('carmen.flores@prueba.test',  '¿Qué documentos piden para un primer crédito?', E'Perfecto, voy armando mi carpeta. ¡Gracias!', interval '9 hours'),
  ('marcela.rojas@prueba.test',  '¿Hay que llevar computadora?', E'No hace falta: proyectamos nosotras. Si quieres practicar, trae tu presentación en un pendrive o en tu correo.', interval '2 hours'),
  ('moderadora@prueba.test',     '¿Cuánto cuesta registrar el negocio?', E'Los costos cambian según el tipo de trámite. En la capacitación vimos los pasos y las instituciones donde consultar los montos actualizados. Revisa el material.', interval '6 hours')
) AS v (autor, pregunta, texto, despues)
JOIN usuarios u ON u.correo = v.autor
JOIN mensajes_foro p ON p.respuesta_a_id IS NULL AND split_part(p.texto, E'\n', 1) = v.pregunta
WHERE NOT EXISTS (SELECT 1 FROM mensajes_foro m WHERE m.texto = v.texto);
