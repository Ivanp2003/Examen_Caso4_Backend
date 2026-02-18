const jwt = require('jsonwebtoken');

const protegerRuta = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      // Obtener token del header
      token = req.headers.authorization.split(' ')[1];

      // Verificar token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Agregar usuario al request
      req.usuario = decoded;

      next();
    } catch (error) {
      console.error('Error en autenticación:', error.message);
      return res.status(401).json({
        mensaje: 'No autorizado, token inválido'
      });
    }
  }

  if (!token) {
    return res.status(401).json({
      mensaje: 'No autorizado, no hay token'
    });
  }
};

module.exports = { protegerRuta };