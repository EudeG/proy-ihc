-- Semilla (seed) para probar y mostrar el sistema: usuarias, negocios, actividades, inscripciones y foros.
-- Todos los datos son INVENTADOS. Ejecutar DESPUÉS de base_datos.sql, 02_materiales.sql y 03_metas.sql.
-- Se puede ejecutar más de una vez: lo que ya existe no se repite.
-- Las fechas de las actividades son relativas a hoy (unas ya pasaron y otras vienen), así que siempre se ven al día.
-- Todas las usuarias nuevas usan la misma contraseña que emprendedora@prueba.test (se copia de esa cuenta).

-- ===== Usuarias nuevas (emprendedoras y una facilitadora) =====
INSERT INTO usuarios (nombres, apellidos, correo, contrasena, ci, celular, rango_edad, departamento, zona, grado_instruccion, relacion_banco, ocupacion, participo_antes, acepta_datos)
SELECT v.nombres, v.apellidos, v.correo, (SELECT contrasena FROM usuarios WHERE correo = 'emprendedora@prueba.test'),
       v.ci, v.celular, v.rango_edad, 'Santa Cruz', v.zona, v.grado, v.relacion, v.ocupacion, v.participo, true
FROM (VALUES
  ('Lucía',    'Mamani Quispe',  'lucia.mamani@prueba.test',    '9000001', '70010001', '26 a 35 años', 'Plan 3000',     'Técnico',      'Cliente',                    'Comerciante',  true),
  ('Valeria',  'Suárez Roca',    'valeria.suarez@prueba.test',  '9000002', '70010002', '18 a 25 años', 'Equipetrol',    'Universitario','Sin relación con el banco',  'Diseñadora',   false),
  ('Carmen',   'Flores Justiniano','carmen.flores@prueba.test', '9000003', '70010003', '46 a 55 años', 'Los Lotes',     'Secundaria',   'Cliente',                    'Cocinera',     true),
  ('Daniela',  'Vaca Peña',      'daniela.vaca@prueba.test',    '9000004', '70010004', '26 a 35 años', 'Villa 1ro de Mayo','Universitario','Cliente',                  'Estilista',    false),
  ('Patricia', 'Choque Rivero',  'patricia.choque@prueba.test', '9000005', '70010005', '36 a 45 años', 'Plan 3000',     'Secundaria',   'Sin relación con el banco',  'Costurera',    false),
  ('Gabriela', 'Terrazas Egüez', 'gabriela.terrazas@prueba.test','9000006','70010006', '36 a 45 años', 'Urbari',        'Posgrado',     'Funcionaria o funcionario',  'Consultora',   true),
  ('Sofía',    'Rojas Medina',   'sofia.rojas@prueba.test',     '9000007', '70010007', '18 a 25 años', 'Barrio Hamacas','Universitario','Sin relación con el banco',  'Repostera',    false),
  ('Elena',    'Cuéllar Arce',   'elena.cuellar@prueba.test',   '9000008', '70010008', '56 años o más','Barrio Lindo',  'Primaria',     'Cliente',                    'Vendedora',    true),
  ('Mónica',   'Ibáñez Salvatierra','monica.ibanez@prueba.test','9000009', '70010009', '26 a 35 años', 'Equipetrol Norte','Técnico',    'Cliente',                    'Artesana',     false),
  ('Rocío',    'Gutiérrez Parada','rocio.gutierrez@prueba.test','9000010', '70010010', '36 a 45 años', 'Pampa de la Isla','Técnico',    'Sin relación con el banco',  'Peluquera',    false),
  ('Marcela',  'Rojas Antelo',   'marcela.rojas@prueba.test',   '9000011', '70010011', '36 a 45 años', 'Las Palmas',    'Posgrado',     'Funcionaria o funcionario',  'Capacitadora', true)
) AS v (nombres, apellidos, correo, ci, celular, rango_edad, zona, grado, relacion, ocupacion, participo)
ON CONFLICT DO NOTHING;

INSERT INTO usuarios_roles (usuario_id, rol_id)
SELECT u.id, r.id
FROM usuarios u
JOIN roles r ON r.nombre = CASE WHEN u.correo = 'marcela.rojas@prueba.test' THEN 'facilitador' ELSE 'emprendedora' END
WHERE u.correo IN (
  'lucia.mamani@prueba.test', 'valeria.suarez@prueba.test', 'carmen.flores@prueba.test', 'daniela.vaca@prueba.test',
  'patricia.choque@prueba.test', 'gabriela.terrazas@prueba.test', 'sofia.rojas@prueba.test', 'elena.cuellar@prueba.test',
  'monica.ibanez@prueba.test', 'rocio.gutierrez@prueba.test', 'marcela.rojas@prueba.test'
)
ON CONFLICT DO NOTHING;

-- ===== Negocios (con límite de 15: micro = sola o con familia, pequeña = turnos o empleados, PyME = más de 15) =====
INSERT INTO negocios (nombre, rubro, cargo, empleados, tiene_turnos, formalizado, tiene_credito, interesa_credito, etapa, usuario_id)
SELECT v.nombre, v.rubro, v.cargo, v.empleados, v.turnos, v.formalizado, v.tiene_credito, v.interesa, v.etapa::"enum_negocios_etapa", u.id
FROM (VALUES
  ('lucia.mamani@prueba.test',      'Abarrotes Doña Lucía',      'Comercio',    'Propietaria', 0,  false, false, false, true,  'micro'),
  ('valeria.suarez@prueba.test',    'Valeria Diseño',            'Servicios',   'Fundadora',   0,  false, false, false, false, 'micro'),
  ('carmen.flores@prueba.test',     'Sabores de Carmen',         'Alimentos',   'Propietaria', 3,  true,  true,  true,  true,  'pequena'),
  ('daniela.vaca@prueba.test',      'Estilo Daniela',            'Belleza',     'Propietaria', 2,  true,  false, false, true,  'pequena'),
  ('patricia.choque@prueba.test',   'Confecciones Choque',       'Textil',      'Dueña',       6,  true,  true,  true,  true,  'pequena'),
  ('gabriela.terrazas@prueba.test', 'Terrazas Consultores',      'Servicios',   'Gerente',     18, true,  true,  true,  false, 'pyme'),
  ('sofia.rojas@prueba.test',       'Dulces Sofi',               'Alimentos',   'Propietaria', 0,  false, false, false, true,  'micro'),
  ('elena.cuellar@prueba.test',     'Puesto Elena',              'Comercio',    'Propietaria', 0,  false, false, false, false, 'micro'),
  ('monica.ibanez@prueba.test',     'Artesanías Mónica',         'Artesanía',   'Propietaria', 4,  false, false, false, true,  'pequena'),
  ('rocio.gutierrez@prueba.test',   'Peluquería Rocío',          'Belleza',     'Propietaria', 2,  true,  false, false, false, 'pequena')
) AS v (correo, nombre, rubro, cargo, empleados, turnos, formalizado, tiene_credito, interesa, etapa)
JOIN usuarios u ON u.correo = v.correo
WHERE NOT EXISTS (SELECT 1 FROM negocios n WHERE n.usuario_id = u.id);

-- Historial: cada negocio empieza en micro; los que hoy son pequeña o PyME muestran cómo crecieron
INSERT INTO historial_etapas (etapa, negocio_id, created_at, updated_at)
SELECT e.etapa::"enum_historial_etapas_etapa", n.id, now() - e.hace, now() - e.hace
FROM negocios n
JOIN (VALUES ('micro', interval '120 days'), ('pequena', interval '45 days'), ('pyme', interval '10 days')) AS e (etapa, hace)
  ON e.etapa = 'micro'
  OR (e.etapa = 'pequena' AND n.etapa IN ('pequena', 'pyme'))
  OR (e.etapa = 'pyme' AND n.etapa = 'pyme')
WHERE NOT EXISTS (SELECT 1 FROM historial_etapas h WHERE h.negocio_id = n.id);

-- ===== Actividades =====
-- lunes = capacitaciones presenciales (19:00 a 22:00), miércoles = webinars virtuales (18:00 a 19:00).
-- "dia" cuenta desde el próximo lunes: 0 = ese lunes, -7 = el lunes anterior, 2 = el miércoles siguiente.
INSERT INTO actividades (titulo, tipo, tematica, modalidad, fecha_inicio, fecha_fin, cupo, lugar, facilitador_id)
SELECT v.titulo, v.tipo::"enum_actividades_tipo", v.tematica, v.modalidad::"enum_actividades_modalidad",
       ((b.lunes + v.dia) + v.hora_ini) AT TIME ZONE 'America/La_Paz',
       ((b.lunes + v.dia) + v.hora_fin) AT TIME ZONE 'America/La_Paz',
       v.cupo, v.lugar, (SELECT id FROM usuarios WHERE correo = v.facilitador)
FROM (SELECT date_trunc('week', (now() AT TIME ZONE 'America/La_Paz') + interval '1 day')::date AS lunes) AS b,
(VALUES
  ('Finanzas básicas para tu negocio',                   'capacitacion', 'Finanzas',       'presencial', -35, time '19:00', time '22:00', 30,   'Sala de capacitación Banco Económico, Santa Cruz', 'facilitador@prueba.test'),
  ('Cómo vender más por WhatsApp Business',              'webinar',      'Marketing',      'virtual',    -33, time '18:00', time '19:00', NULL, 'https://meet.google.com/abc-defg-hij',                'marcela.rojas@prueba.test'),
  ('Costos y precios: cuánto cobrar por lo que vendes',  'capacitacion', 'Finanzas',       'presencial', -21, time '19:00', time '22:00', 25,   'Sala de capacitación Banco Económico, Santa Cruz', 'facilitador@prueba.test'),
  ('Fotografía de producto con tu celular',              'webinar',      'Marketing',      'virtual',    -19, time '18:00', time '19:00', NULL, 'https://meet.google.com/klm-nopq-rst',                'marcela.rojas@prueba.test'),
  ('Cómo formalizar tu emprendimiento',                  'capacitacion', 'Legal',          'presencial', -14, time '19:00', time '22:00', 30,   'Sala de capacitación Banco Económico, Santa Cruz', 'marcela.rojas@prueba.test'),
  ('Facturación y obligaciones tributarias básicas',     'webinar',      'Legal',          'virtual',    -12, time '18:00', time '19:00', NULL, 'https://meet.google.com/uvw-xyza-bcd',                'facilitador@prueba.test'),
  ('Atención al cliente que fideliza',                   'capacitacion', 'Ventas',         'presencial', -7,  time '19:00', time '22:00', 30,   'Sala de capacitación Banco Económico, Santa Cruz', 'facilitador@prueba.test'),
  ('Liderazgo y trabajo en equipo',                      'capacitacion', 'Liderazgo',      'presencial', 0,   time '19:00', time '22:00', 8,    'Sala de capacitación Banco Económico, Santa Cruz', 'marcela.rojas@prueba.test'),
  ('Introducción al crédito para emprendedoras',         'webinar',      'Finanzas',       'virtual',    2,   time '18:00', time '19:00', NULL, 'https://meet.google.com/efg-hijk-lmn',                'facilitador@prueba.test'),
  ('Presentaciones de venta que convencen',              'capacitacion', 'Ventas',         'presencial', 7,   time '19:00', time '22:00', 30,   'Sala de capacitación Banco Económico, Santa Cruz', 'marcela.rojas@prueba.test'),
  ('Inteligencia artificial para tu negocio',            'webinar',      'Tecnología',     'virtual',    9,   time '18:00', time '19:00', NULL, 'https://meet.google.com/opq-rstu-vwx',                'facilitador@prueba.test'),
  ('Planificación del año para tu negocio',              'capacitacion', 'Gestión',        'presencial', 14,  time '19:00', time '22:00', 30,   'Sala de capacitación Banco Económico, Santa Cruz', 'marcela.rojas@prueba.test')
) AS v (titulo, tipo, tematica, modalidad, dia, hora_ini, hora_fin, cupo, lugar, facilitador)
WHERE NOT EXISTS (SELECT 1 FROM actividades a WHERE a.titulo = v.titulo);

-- Programa largo con Unifranz (ellos llevan material, evaluación y asistencia; aquí solo se anotan las inscritas)
INSERT INTO actividades (titulo, tipo, tematica, modalidad, fecha_inicio, fecha_fin, cupo, lugar, facilitador_id)
SELECT 'Programa de Educación Financiera (Unifranz)', 'programa', 'Finanzas', 'virtual',
       ((b.lunes - 28) + time '19:00') AT TIME ZONE 'America/La_Paz',
       ((b.lunes + 49) + time '21:00') AT TIME ZONE 'America/La_Paz',
       40, 'Plataforma virtual de Unifranz', NULL
FROM (SELECT date_trunc('week', (now() AT TIME ZONE 'America/La_Paz') + interval '1 day')::date AS lunes) AS b
WHERE NOT EXISTS (SELECT 1 FROM actividades WHERE titulo = 'Programa de Educación Financiera (Unifranz)');

-- ===== Inscripciones =====
-- Capacitaciones y webinars (menos "Liderazgo", que se llena aparte): las ya realizadas tienen asistencia; las próximas, no.
WITH e AS (
  SELECT u.id, row_number() OVER (ORDER BY u.id) AS n
  FROM usuarios u JOIN usuarios_roles ur ON ur.usuario_id = u.id JOIN roles r ON r.id = ur.rol_id
  WHERE r.nombre = 'emprendedora'
), a AS (
  SELECT id, fecha_inicio, row_number() OVER (ORDER BY fecha_inicio) AS m
  FROM actividades
  WHERE tipo <> 'programa' AND titulo <> 'Liderazgo y trabajo en equipo'
    AND titulo IN (
      'Finanzas básicas para tu negocio', 'Cómo vender más por WhatsApp Business', 'Costos y precios: cuánto cobrar por lo que vendes',
      'Fotografía de producto con tu celular', 'Cómo formalizar tu emprendimiento', 'Facturación y obligaciones tributarias básicas',
      'Atención al cliente que fideliza', 'Introducción al crédito para emprendedoras', 'Presentaciones de venta que convencen',
      'Inteligencia artificial para tu negocio', 'Planificación del año para tu negocio')
)
INSERT INTO inscripciones (usuario_id, actividad_id, asistio, culmino)
SELECT e.id, a.id, (a.fecha_inicio < now() AND (e.n + a.m) % 5 <> 0), false
FROM e, a
WHERE (e.n + a.m) % 4 <> 0
ON CONFLICT DO NOTHING;

-- "Liderazgo y trabajo en equipo" tiene cupo de 8: se inscriben 8 y queda llena
INSERT INTO inscripciones (usuario_id, actividad_id, asistio, culmino)
SELECT e.id, a.id, false, false
FROM (
  SELECT u.id FROM usuarios u JOIN usuarios_roles ur ON ur.usuario_id = u.id JOIN roles r ON r.id = ur.rol_id
  WHERE r.nombre = 'emprendedora' ORDER BY u.id LIMIT 8
) AS e, actividades a
WHERE a.titulo = 'Liderazgo y trabajo en equipo'
ON CONFLICT DO NOTHING;

-- Programa de Unifranz: 6 inscritas; nadie culmina todavía (Unifranz entrega los resultados al terminar)
INSERT INTO inscripciones (usuario_id, actividad_id, asistio, culmino)
SELECT e.id, a.id, false, false
FROM (
  SELECT u.id FROM usuarios u JOIN usuarios_roles ur ON ur.usuario_id = u.id JOIN roles r ON r.id = ur.rol_id
  WHERE r.nombre = 'emprendedora' ORDER BY u.id LIMIT 6
) AS e, actividades a
WHERE a.titulo = 'Programa de Educación Financiera (Unifranz)'
ON CONFLICT DO NOTHING;

-- ===== Foros =====
-- Cada pregunta es un mensaje sin "respuesta_a_id"; el título que se ve es su primera línea.
-- actividad vacía = foro general; con título de actividad = foro de esa actividad.
INSERT INTO mensajes_foro (texto, usuario_id, actividad_id, created_at, updated_at)
SELECT v.texto, u.id, a.id, now() - v.hace, now() - v.hace
FROM (VALUES
  ('lucia.mamani@prueba.test',   NULL::text, E'¿Cómo recibo mi certificado?\nAsistí a dos capacitaciones y quisiera saber cuándo me llega el certificado y a qué correo.', interval '9 days'),
  ('emprendedora@prueba.test',   NULL,       E'¿Los webinars quedan grabados?\nNo pude conectarme el miércoles y quiero repasar lo que se explicó.', interval '6 days'),
  ('valeria.suarez@prueba.test', NULL,       E'Consejos para empezar a vender por internet\nTengo un emprendimiento de diseño y no sé por dónde empezar: ¿redes sociales, página web o WhatsApp?', interval '4 days'),
  ('carmen.flores@prueba.test',  NULL,       E'¿Habrá más talleres presenciales el próximo mes?\nMe sirvieron mucho los de finanzas y quisiera inscribirme a otros.', interval '2 days'),
  ('patricia.choque@prueba.test','Costos y precios: cuánto cobrar por lo que vendes', E'No me sale el costo de mi producto\nSumé los materiales pero no sé cómo contar mi tiempo de trabajo. ¿Lo incluyo en el precio?', interval '19 days'),
  ('sofia.rojas@prueba.test',    'Fotografía de producto con tu celular', E'¿Qué luz recomiendan para fotos de comida?\nMis fotos salen oscuras en la tarde, ¿conviene usar luz natural o una lámpara?', interval '17 days'),
  ('monica.ibanez@prueba.test',  'Liderazgo y trabajo en equipo', E'¿Debo llevar algún material?\nVoy a asistir a la capacitación del lunes y quisiera saber si debo llevar algo.', interval '1 day')
) AS v (autor, actividad, texto, hace)
JOIN usuarios u ON u.correo = v.autor
LEFT JOIN actividades a ON a.titulo = v.actividad
WHERE NOT EXISTS (SELECT 1 FROM mensajes_foro m WHERE m.texto = v.texto);

-- Respuestas: "pregunta" es la primera línea de la pregunta a la que responden
INSERT INTO mensajes_foro (texto, usuario_id, actividad_id, respuesta_a_id, created_at, updated_at)
SELECT v.texto, u.id, p.actividad_id, p.id, p.created_at + v.despues, p.created_at + v.despues
FROM (VALUES
  ('moderadora@prueba.test',      '¿Cómo recibo mi certificado?', E'Hola Lucía, el certificado se envía por correo después de que registramos tu asistencia con la lista firmada. Puede tardar unos días; revisa también la carpeta de spam.', interval '3 hours'),
  ('lucia.mamani@prueba.test',    '¿Cómo recibo mi certificado?', E'¡Gracias, María! Reviso mi correo.', interval '5 hours'),
  ('moderadora@prueba.test',      '¿Los webinars quedan grabados?', E'Sí, todos los webinars se graban. Los encuentras en la opción "Webinars grabados" del menú y puedes verlos cuando quieras.', interval '2 hours'),
  ('emprendedora@prueba.test',    '¿Los webinars quedan grabados?', E'¡Qué bien! Ya los estoy viendo.', interval '1 day'),
  ('facilitador@prueba.test',     'Consejos para empezar a vender por internet', E'Te recomiendo empezar por WhatsApp Business: arma un catálogo con fotos claras y precios. Cuando tengas pedidos constantes, suma una página en Instagram o Facebook.', interval '5 hours'),
  ('daniela.vaca@prueba.test',    'Consejos para empezar a vender por internet', E'A mí me sirvió mucho publicar historias todos los días mostrando cómo trabajo. La gente confía más cuando ve el proceso.', interval '1 day'),
  ('moderadora@prueba.test',      '¿Habrá más talleres presenciales el próximo mes?', E'Sí, Carmen. Las capacitaciones presenciales son los lunes de 19:00 a 22:00 y los webinars, los miércoles de 18:00 a 19:00. Mira la opción "Actividades" para inscribirte.', interval '4 hours'),
  ('facilitador@prueba.test',     'No me sale el costo de mi producto', E'Sí, tu tiempo también tiene un costo. Calcula cuánto quieres ganar por hora, multiplícalo por las horas que te toma hacer el producto y súmalo a los materiales.', interval '2 hours'),
  ('patricia.choque@prueba.test', 'No me sale el costo de mi producto', E'Gracias, ahora sí me cuadran los números.', interval '1 day'),
  ('marcela.rojas@prueba.test',   '¿Qué luz recomiendan para fotos de comida?', E'La luz natural cerca de una ventana es la mejor. Evita el sol directo y no uses el flash; un papel blanco al otro lado sirve para suavizar las sombras.', interval '6 hours'),
  ('moderadora@prueba.test',      '¿Debo llevar algún material?', E'Solo tu cuaderno y muchas ganas de participar. Nosotras ponemos el resto.', interval '3 hours')
) AS v (autor, pregunta, texto, despues)
JOIN usuarios u ON u.correo = v.autor
JOIN mensajes_foro p ON p.respuesta_a_id IS NULL AND split_part(p.texto, E'\n', 1) = v.pregunta
WHERE NOT EXISTS (SELECT 1 FROM mensajes_foro m WHERE m.texto = v.texto);
