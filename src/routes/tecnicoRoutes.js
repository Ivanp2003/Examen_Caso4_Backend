const express = require('express');
const router = express.Router();
const {
  obtenerTecnicos,
  obtenerTecnicoPorId,
  crearTecnico,
  actualizarTecnico,
  eliminarTecnico
} = require('../controllers/tecnicoController');
const { protegerRuta } = require('../middlewares/authMiddleware');

// Todas las rutas están protegidas
router.use(protegerRuta);

// Rutas de técnicos
router.route('/')
  .get(obtenerTecnicos)
  .post(crearTecnico);

router.route('/:id')
  .get(obtenerTecnicoPorId)
  .put(actualizarTecnico)
  .delete(eliminarTecnico);

module.exports = router;
