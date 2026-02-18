const mongoose = require('mongoose');

const ticketSchema = new mongoose.Schema({
  codigo: {
    type: Number,
    required: [true, 'El código es requerido']
  },
  descripcion: {
    type: String,
    trim: true
  },
  tecnico: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Tecnico',
    required: [true, 'El técnico es requerido']
  },
  cliente: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Cliente',
    required: [true, 'El cliente es requerido']
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Ticket', ticketSchema);