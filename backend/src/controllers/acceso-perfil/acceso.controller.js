// Paquete 1 Acceso y perfil | Casos de uso: CU-01, CU-02, CU-03, CU-05, CU-06 (datos personales) (cerrar sesión, CU-04, se hace en el navegador)
// Registro, inicio de sesión y perfil
const bcrypt = require('bcryptjs'); // cifra contraseñas
const jwt = require('jsonwebtoken'); // crea el "pase" de la sesión (token)
const sequelize = require('../../config/baseDatos');
const { usuarios, roles, usuarios_roles, roles_permisos, permisos } = require('../../config/modelos');
const enviarCorreo = require('../../utils/enviarCorreo');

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

// Edita los datos personales de la persona que inició sesión
const putPerfil = async (req, res) => {
  try {
    const usuario = await usuarios.findByPk(req.usuarioId);
    if (!usuario) {
      return res.status(404).json({ mensaje: 'Usuario no encontrado' });
    }

    const d = req.body || {};
    // Si el dato no viene, se queda el que ya tenía
    const nuevo = (valor, actual) => (valor === undefined ? actual : valor);

    if (d.nombres !== undefined && !String(d.nombres).trim()) {
      return res.status(400).json({ mensaje: 'Los nombres no pueden quedar vacíos' });
    }
    if (d.apellidos !== undefined && !String(d.apellidos).trim()) {
      return res.status(400).json({ mensaje: 'Los apellidos no pueden quedar vacíos' });
    }

    await usuario.update({
      nombres: nuevo(d.nombres, usuario.nombres),
      apellidos: nuevo(d.apellidos, usuario.apellidos),
      ci: d.ci === undefined ? usuario.ci : (d.ci || null), // vacío = sin carnet
      celular: nuevo(d.celular, usuario.celular),
      rangoEdad: nuevo(d.rangoEdad, usuario.rangoEdad),
      departamento: nuevo(d.departamento, usuario.departamento),
      zona: nuevo(d.zona, usuario.zona),
      gradoInstruccion: nuevo(d.gradoInstruccion, usuario.gradoInstruccion),
      relacionBanco: nuevo(d.relacionBanco, usuario.relacionBanco),
      ocupacion: nuevo(d.ocupacion, usuario.ocupacion),
      participoAntes: d.participoAntes === undefined ? usuario.participoAntes : d.participoAntes === true,
    });

    // La contraseña nunca se envía
    const { contrasena, ...datos } = usuario.toJSON();
    res.json(datos);
  } catch (error) {
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(409).json({ mensaje: 'Ese carnet ya está registrado' });
    }
    console.error(error.message);
    res.status(500).json({ mensaje: 'No se pudo actualizar el perfil' });
  }
};

// Pide recuperar la contraseña: envía un enlace al correo
const postRecuperar = async (req, res) => {
  try {
    const { correo } = req.body || {};
    if (!correo) {
      return res.status(400).json({ mensaje: 'Escriba su correo' });
    }

    const usuario = await usuarios.findOne({ where: { correo: correo.trim().toLowerCase() } });
    if (usuario) {
      // El enlace se firma con la contraseña actual: al cambiarla, el enlace deja de servir (solo vale una vez)
      const token = jwt.sign({ usuarioId: usuario.id }, process.env.JWT_SECRETO + usuario.contrasena, { expiresIn: '1h' });
      const enlace = (process.env.URL_FRONT || 'http://localhost:5173') + '/restablecer?token=' + token;
      await enviarCorreo(
        usuario.correo,
        'Recuperar su contraseña - Red Mujer',
        'Para elegir una contraseña nueva ingrese a este enlace (vale 1 hora):\n' + enlace,
      );
    }

    // La respuesta es la misma exista o no el correo, para no revelar quién tiene cuenta
    res.json({ mensaje: 'Si el correo está registrado, enviamos un enlace para cambiar la contraseña' });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ mensaje: 'No se pudo enviar el enlace' });
  }
};

// Guarda la contraseña nueva usando el enlace que llegó al correo
const postRestablecer = async (req, res) => {
  try {
    const { token, contrasena } = req.body || {};
    if (!token || !contrasena) {
      return res.status(400).json({ mensaje: 'Faltan el enlace o la contraseña nueva' });
    }
    if (contrasena.length < 8) {
      return res.status(400).json({ mensaje: 'La contraseña debe tener al menos 8 caracteres' });
    }

    // decode solo lee de quién es el token; la firma se revisa después con verify
    const datos = jwt.decode(token);
    const usuario = datos && datos.usuarioId ? await usuarios.findByPk(datos.usuarioId) : null;
    if (!usuario) {
      return res.status(400).json({ mensaje: 'El enlace no es válido' });
    }

    try {
      jwt.verify(token, process.env.JWT_SECRETO + usuario.contrasena);
    } catch (error) {
      return res.status(400).json({ mensaje: 'El enlace venció o ya se usó' });
    }

    await usuario.update({ contrasena: await bcrypt.hash(contrasena, 10) });
    res.json({ mensaje: 'Contraseña actualizada' });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ mensaje: 'No se pudo cambiar la contraseña' });
  }
};

module.exports = { postRegistro, postSesion, getPerfil, putPerfil, postRecuperar, postRestablecer };
