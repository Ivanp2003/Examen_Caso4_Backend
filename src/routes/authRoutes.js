const express = require('express');
const router = express.Router();
const { login, registro } = require('../controllers/authController');

// Ruta de login
router.post('/login', login);

// Ruta de registro (opcional - para crear usuarios)
router.post('/registro', registro);

module.exports = router;