// Paquete 1 Acceso y perfil | Casos de uso: CU-01, CU-02, CU-03 (cerrar sesión, CU-04, se hace en el navegador)
// Registro, inicio de sesión y perfil
const bcrypt = require('bcryptjs'); // cifra contraseñas
const jwt = require('jsonwebtoken'); // crea el "pase" de la sesión (token)
const sequelize = require('../config/baseDatos');
const { usuarios, roles, usuarios_roles, roles_permisos, permisos } = require('../config/modelos');

// Crea la cuenta de una emprendedora
const postRegistro = async (req, res) => {
  try {
    const datos = req.body || {};
    const { nombres, apellidos, correo, contrasena, aceptaDatos } = datos;

    if (!nombres || !apellidos || !correo || !contrasena) {
      return res.status(400).json({ mensaje: 'Faltan nombres, apellidos, correo o contraseña' });
    }
    if (contrasena.length < 8) {
      return res.status(400).json({ mensaje: 'La contraseña debe tener al menos 8 caracteres' });
    }
    if (aceptaDatos !== true) {
      return res.status(400).json({ mensaje: 'Debe aceptar el uso de sus datos' });
    }

    const contrasenaCifrada = await bcrypt.hash(contrasena, 10);

    // transaction = o se guarda todo (cuenta y rol) o no se guarda nada
    await sequelize.transaction(async (t) => {
      const nuevo = await usuarios.create({
        nombres,
        apellidos,
        correo: correo.trim().toLowerCase(),
        contrasena: contrasenaCifrada,
        aceptaDatos: true,
        // datos del informe de RSE (opcionales)
        ci: datos.ci || null,
        celular: datos.celular,
        rangoEdad: datos.rangoEdad,
        departamento: datos.departamento,
        zona: datos.zona,
        gradoInstruccion: datos.gradoInstruccion,
        relacionBanco: datos.relacionBanco,
        ocupacion: datos.ocupacion,
        participoAntes: datos.participoAntes === true,
      }, { transaction: t });

      // Quien se registra sola SIEMPRE es emprendedora
      const rol = await roles.findOne({ where: { nombre: 'emprendedora' }, transaction: t });
      await usuarios_roles.create({ usuarioId: nuevo.id, rolId: rol.id }, { transaction: t });
    });

    res.status(201).json({ mensaje: 'Cuenta creada' });
  } catch (error) {
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(409).json({ mensaje: 'Ese correo o carnet ya está registrado' });
    }
    console.error(error.message);
    res.status(500).json({ mensaje: 'No se pudo crear la cuenta' });
  }
};

// Inicia sesión y devuelve el token
const postSesion = async (req, res) => {
  try {
    const { correo, contrasena } = req.body || {};
    if (!correo || !contrasena) {
      return res.status(400).json({ mensaje: 'Escriba su correo y contraseña' });
    }

    const usuario = await usuarios.findOne({ where: { correo: correo.trim().toLowerCase() } });
    // compare = revisa si la contraseña coincide con la cifrada
    const coincide = usuario && await bcrypt.compare(contrasena, usuario.contrasena);
    if (!coincide) {
      return res.status(401).json({ mensaje: 'Correo o contraseña incorrectos' });
    }

    // El token dura 7 días: así la sesión se mantiene abierta
    const token = jwt.sign({ usuarioId: usuario.id }, process.env.JWT_SECRETO, { expiresIn: '7d' });
    res.json({ token, nombres: usuario.nombres });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ mensaje: 'No se pudo iniciar sesión' });
  }
};

// Datos, roles y permisos de la persona que inició sesión
const getPerfil = async (req, res) => {
  try {
    const usuario = await usuarios.findByPk(req.usuarioId, {
      attributes: { exclude: ['contrasena'] }, // la contraseña nunca se envía
    });
    if (!usuario) {
      return res.status(404).json({ mensaje: 'Usuario no encontrado' });
    }

    const susRoles = await usuarios_roles.findAll({
      where: { usuarioId: usuario.id },
      include: [{ model: roles, as: 'rol' }],
    });
    const susPermisos = await roles_permisos.findAll({
      where: { rolId: susRoles.map((r) => r.rolId) },
      include: [{ model: permisos, as: 'permiso' }],
    });

    res.json({
      usuario,
      roles: susRoles.map((r) => r.rol.nombre),
      // Set = quita los repetidos
      permisos: [...new Set(susPermisos.map((p) => p.permiso.clave))],
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ mensaje: 'No se pudo obtener el perfil' });
  }
};

module.exports = { postRegistro, postSesion, getPerfil };
