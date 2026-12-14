// middleware = revisión que pasa ANTES de llegar al controlador
const jwt = require('jsonwebtoken');

// Solo deja pasar a quien envía un token válido
const verificarSesion = (req, res, next) => {
  // Llega así: Authorization: Bearer <token>
  const token = (req.headers.authorization || '').replace('Bearer ', '');
  try {
    req.usuarioId = jwt.verify(token, process.env.JWT_SECRETO).usuarioId;
    next(); // next = puede continuar
  } catch (error) {
    res.status(401).json({ mensaje: 'Debe iniciar sesión' });
  }
};

module.exports = verificarSesion;
