const Ticket = require('../models/Ticket');

// @desc    Obtener todos los tickets
// @route   GET /api/tickets
// @access  Private
const obtenerTickets = async (req, res) => {
  try {
    const tickets = await Ticket.find()
      .populate('tecnico', 'nombre apellido cedula')
      .populate('cliente', 'nombre apellido cedula')
      .sort({ createdAt: -1 });
    
    res.json(tickets);
  } catch (error) {
    console.error('Error al obtener tickets:', error);
    res.status(500).json({
      mensaje: 'Error al obtener tickets'
    });
  }
};

// @desc    Obtener ticket por ID
// @route   GET /api/tickets/:id
// @access  Private
const obtenerTicketPorId = async (req, res) => {
  try {
    const ticket = await Ticket.findById(req.params.id)
      .populate('tecnico', 'nombre apellido cedula')
      .populate('cliente', 'nombre apellido cedula');

    if (!ticket) {
      return res.status(404).json({
        mensaje: 'Ticket no encontrado'
      });
    }

    res.json(ticket);
  } catch (error) {
    console.error('Error al obtener ticket:', error);
    res.status(500).json({
      mensaje: 'Error al obtener ticket'
    });
  }
};

// @desc    Crear ticket
// @route   POST /api/tickets
// @access  Private
const crearTicket = async (req, res) => {
  try {
    const { codigo, descripcion, tecnico, cliente } = req.body;

    const ticket = await Ticket.create({
      codigo,
      descripcion,
      tecnico,
      cliente
    });

    const ticketCompleto = await Ticket.findById(ticket._id)
      .populate('tecnico', 'nombre apellido cedula')
      .populate('cliente', 'nombre apellido cedula');

    res.status(201).json({
      mensaje: 'Ticket creado correctamente',
      exito: true,
      data: ticketCompleto
    });

  } catch (error) {
    console.error('Error al crear ticket:', error);
    res.status(500).json({
      mensaje: 'Error al crear ticket',
      exito: false
    });
  }
};

// @desc    Actualizar ticket
// @route   PUT /api/tickets/:id
// @access  Private
const actualizarTicket = async (req, res) => {
  try {
    const ticket = await Ticket.findById(req.params.id);

    if (!ticket) {
      return res.status(404).json({
        mensaje: 'Ticket no encontrado',
        exito: false
      });
    }

    const ticketActualizado = await Ticket.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )
      .populate('tecnico', 'nombre apellido cedula')
      .populate('cliente', 'nombre apellido cedula');

    res.json({
      mensaje: 'Ticket actualizado correctamente',
      exito: true,
      data: ticketActualizado
    });

  } catch (error) {
    console.error('Error al actualizar ticket:', error);
    res.status(500).json({
      mensaje: 'Error al actualizar ticket',
      exito: false
    });
  }
};

// @desc    Eliminar ticket
// @route   DELETE /api/tickets/:id
// @access  Private
const eliminarTicket = async (req, res) => {
  try {
    const ticket = await Ticket.findById(req.params.id);

    if (!ticket) {
      return res.status(404).json({
        mensaje: 'Ticket no encontrado',
        exito: false
      });
    }

    await Ticket.findByIdAndDelete(req.params.id);

    res.json({
      mensaje: 'Ticket eliminado correctamente',
      exito: true
    });

  } catch (error) {
    console.error('Error al eliminar ticket:', error);
    res.status(500).json({
      mensaje: 'Error al eliminar ticket',
      exito: false
    });
  }
};

module.exports = {
  obtenerTickets,
  obtenerTicketPorId,
  crearTicket,
  actualizarTicket,
  eliminarTicket
};