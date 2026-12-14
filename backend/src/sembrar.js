// Carga roles, permisos y cuentas de prueba. Todos los datos son INVENTADOS.
const bcrypt = require('bcryptjs');
const { sequelize, Usuario, Negocio, HistorialEtapa, Rol, Permiso } = require('./modelos');

const permisos = [
  ['actividades.gestionar', 'Crear y editar actividades'],
  ['asistencia.registrar', 'Marcar la asistencia'],
  ['foro.responder', 'Responder en el foro del curso'],
  ['foro.moderar', 'Ocultar mensajes del foro'],
  ['videos.gestionar', 'Subir y editar grabaciones'],
  ['reportes.ver', 'Ver reportes e indicadores'],
  ['reportes.exportar', 'Descargar datos personales (informe RSE)'],
  ['permisos.gestionar', 'Cambiar los permisos de cada rol'],
];

// Permisos con los que empieza cada rol (la administradora puede cambiarlos)
const roles = {
  administradora: permisos.map(([clave]) => clave),
  moderadora: ['actividades.gestionar', 'asistencia.registrar', 'foro.responder', 'foro.moderar', 'videos.gestionar'],
  facilitador: ['foro.responder'],
  analista: ['reportes.ver', 'reportes.exportar'],
  emprendedora: [],
};

const personas = [
  { rol: 'administradora', nombres: 'Ana', apellidos: 'Prueba', correo: 'admin@prueba.test' },
  { rol: 'moderadora', nombres: 'Maria', apellidos: 'Prueba', correo: 'moderadora@prueba.test' },
  { rol: 'facilitador', nombres: 'Luis', apellidos: 'Prueba', correo: 'facilitador@prueba.test' },
  { rol: 'analista', nombres: 'Carla', apellidos: 'Prueba', correo: 'analista@prueba.test' },
  { rol: 'emprendedora', nombres: 'Rosa', apellidos: 'Prueba', correo: 'emprendedora@prueba.test' },
];

async function sembrar() {
  if (!process.env.CLAVE_PRUEBA) {
    throw new Error('Falta CLAVE_PRUEBA en el archivo .env');
  }
  // sync = crea las tablas que todavía no existen
  await sequelize.sync();

  for (const [clave, descripcion] of permisos) {
    await Permiso.findOrCreate({ where: { clave }, defaults: { descripcion } });
  }

  for (const [nombre, claves] of Object.entries(roles)) {
    // findOrCreate = busca y, si no existe, lo crea
    const [rol, esNuevo] = await Rol.findOrCreate({ where: { nombre } });
    // Solo a un rol nuevo, para no borrar lo que cambió la administradora
    if (esNuevo) {
      await rol.setPermisos(await Permiso.findAll({ where: { clave: claves } }));
    }
  }

  const contrasena = await bcrypt.hash(process.env.CLAVE_PRUEBA, 10); // hash = cifrado
  for (const { rol, ...datos } of personas) {
    const [usuario] = await Usuario.findOrCreate({
      where: { correo: datos.correo },
      defaults: { ...datos, contrasena, aceptaDatos: true },
    });
    await usuario.addRole(await Rol.findOne({ where: { nombre: rol } }));

    if (rol === 'emprendedora') {
      const [negocio, esNuevo] = await Negocio.findOrCreate({
        where: { usuarioId: usuario.id },
        defaults: { nombre: 'Kiosco de prueba', rubro: 'Alimentos', cargo: 'Propietaria' },
      });
      if (esNuevo) {
        await HistorialEtapa.create({ negocioId: negocio.id, etapa: negocio.etapa });
      }
    }
  }
  console.log('Datos de prueba cargados.');
}

sembrar()
  .catch((error) => {
    console.error('No se pudo sembrar:', error.message);
    process.exitCode = 1;
  })
  .finally(() => sequelize.close());
