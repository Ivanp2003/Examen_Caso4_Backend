const Usuario = require('../models/Usuario');
const jwt = require('jsonwebtoken');

// Generar JWT
const generarToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE
  });
};

// @desc    Login de usuario
// @route   POST /api/auth/login
// @access  Public
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validar que vengan los datos
    if (!email || !password) {
      return res.status(400).json({
        mensaje: 'Por favor ingrese email y password'
      });
    }

    // Buscar usuario por email
    const usuario = await Usuario.findOne({ email });

    if (!usuario) {
      return res.status(401).json({
        token: null,
        nombre: null,
        apellido: null,
        email: null,
        mensaje: 'Usuario o contraseña incorrectos.'
      });
    }

    // Verificar password
    const passwordCorrecto = await usuario.compararPassword(password);

    if (!passwordCorrecto) {
      return res.status(401).json({
        token: null,
        nombre: null,
        apellido: null,
        email: null,
        mensaje: 'Usuario o contraseña incorrectos.'
      });
    }

    // Generar token
    const token = generarToken(usuario._id);

    res.json({
      token,
      nombre: usuario.nombre,
      apellido: usuario.apellido,
      email: usuario.email,
      mensaje: 'Login exitoso'
    });

  } catch (error) {
    console.error('Error en login:', error);
    res.status(500).json({
      mensaje: 'Error en el servidor'
    });
  }
};

// @desc    Registrar usuario (opcional - para crear usuarios de prueba)
// @route   POST /api/auth/registro
// @access  Public
const registro = async (req, res) => {
  try {
    const { nombre, apellido, email, password } = req.body;

    // Verificar si el usuario ya existe
    const usuarioExiste = await Usuario.findOne({ email });

    if (usuarioExiste) {
      return res.status(400).json({
        mensaje: 'El usuario ya existe'
      });
    }

    // Crear usuario
    const usuario = await Usuario.create({
      nombre,
      apellido,
      email,
      password
    });

    const token = generarToken(usuario._id);

    res.status(201).json({
      token,
      nombre: usuario.nombre,
      apellido: usuario.apellido,
      email: usuario.email,
      mensaje: 'Usuario registrado exitosamente'
    });

  } catch (error) {
    console.error('Error en registro:', error);
    res.status(500).json({
      mensaje: 'Error en el servidor'
    });
  }
};

module.exports = {
  login,
  registro
};