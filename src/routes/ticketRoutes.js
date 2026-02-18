const express = require('express');
const router = express.Router();
const {
  obtenerTickets,
  obtenerTicketPorId,
  crearTicket,
  actualizarTicket,
  eliminarTicket
} = require('../controllers/ticketController');
const { protegerRuta } = require('../middlewares/authMiddleware');

// Todas las rutas están protegidas
router.use(protegerRuta);

// Rutas de tickets
router.route('/')
  .get(obtenerTickets)
  .post(crearTicket);

router.route('/:id')
  .get(obtenerTicketPorId)
  .put(actualizarTicket)
  .delete(eliminarTicket);

module.exports = router;
