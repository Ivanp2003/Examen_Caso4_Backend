const Cliente = require('../models/Cliente');

// @desc    Obtener todos los clientes
// @route   GET /api/clientes
// @access  Private
const obtenerClientes = async (req, res) => {
  try {
    const clientes = await Cliente.find().sort({ createdAt: -1 });
    res.json(clientes);
  } catch (error) {
    console.error('Error al obtener clientes:', error);
    res.status(500).json({
      mensaje: 'Error al obtener clientes'
    });
  }
};

// @desc    Obtener cliente por ID
// @route   GET /api/clientes/:id
// @access  Private
const obtenerClientePorId = async (req, res) => {
  try {
    const cliente = await Cliente.findById(req.params.id);

    if (!cliente) {
      return res.status(404).json({
        mensaje: 'Cliente no encontrado'
      });
    }

    res.json(cliente);
  } catch (error) {
    console.error('Error al obtener cliente:', error);
    res.status(500).json({
      mensaje: 'Error al obtener cliente'
    });
  }
};

// @desc    Crear cliente
// @route   POST /api/clientes
// @access  Private
const crearCliente = async (req, res) => {
  try {
    const { cedula, nombre, apellido, ciudad, email, direccion, telefono, fecha_nacimiento, dependencia } = req.body;

    // Verificar si ya existe un cliente con esa cédula
    const clienteExiste = await Cliente.findOne({ cedula });

    if (clienteExiste) {
      return res.status(400).json({
        mensaje: 'Ya existe un cliente con esa cédula',
        exito: false
      });
    }

    const cliente = await Cliente.create({
      cedula,
      nombre,
      apellido,
      ciudad,
      email,
      direccion,
      telefono,
      fecha_nacimiento,
      dependencia
    });

    res.status(201).json({
      mensaje: 'Cliente creado correctamente',
      exito: true,
      data: cliente
    });

  } catch (error) {
    console.error('Error al crear cliente:', error);
    res.status(500).json({
      mensaje: 'Error al crear cliente',
      exito: false
    });
  }
};

// @desc    Actualizar cliente
// @route   PUT /api/clientes/:id
// @access  Private
const actualizarCliente = async (req, res) => {
  try {
    const cliente = await Cliente.findById(req.params.id);

    if (!cliente) {
      return res.status(404).json({
        mensaje: 'Cliente no encontrado',
        exito: false
      });
    }

    const clienteActualizado = await Cliente.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.json({
      mensaje: 'Cliente actualizado correctamente',
      exito: true,
      data: clienteActualizado
    });

  } catch (error) {
    console.error('Error al actualizar cliente:', error);
    res.status(500).json({
      mensaje: 'Error al actualizar cliente',
      exito: false
    });
  }
};

// @desc    Eliminar cliente
// @route   DELETE /api/clientes/:id
// @access  Private
const eliminarCliente = async (req, res) => {
  try {
    const cliente = await Cliente.findById(req.params.id);

    if (!cliente) {
      return res.status(404).json({
        mensaje: 'Cliente no encontrado',
        exito: false
      });
    }

    await Cliente.findByIdAndDelete(req.params.id);

    res.json({
      mensaje: 'Cliente eliminado correctamente',
      exito: true
    });

  } catch (error) {
    console.error('Error al eliminar cliente:', error);
    res.status(500).json({
      mensaje: 'Error al eliminar cliente',
      exito: false
    });
  }
};

module.exports = {
  obtenerClientes,
  obtenerClientePorId,
  crearCliente,
  actualizarCliente,
  eliminarCliente
};