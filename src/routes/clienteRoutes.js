const express = require('express');
const router = express.Router();
const {
  obtenerClientes,
  obtenerClientePorId,
  crearCliente,
  actualizarCliente,
  eliminarCliente
} = require('../controllers/clienteController');
const { protegerRuta } = require('../middlewares/authMiddleware');

// Todas las rutas están protegidas
router.use(protegerRuta);

// Rutas de clientes
router.route('/')
  .get(obtenerClientes)
  .post(crearCliente);

router.route('/:id')
  .get(obtenerClientePorId)
  .put(actualizarCliente)
  .delete(eliminarCliente);

module.exports = router;