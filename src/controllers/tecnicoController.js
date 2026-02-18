const Tecnico = require('../models/Tecnico');

// @desc    Obtener todos los técnicos
// @route   GET /api/tecnicos
// @access  Private
const obtenerTecnicos = async (req, res) => {
  try {
    const tecnicos = await Tecnico.find().sort({ createdAt: -1 });
    res.json(tecnicos);
  } catch (error) {
    console.error('Error al obtener técnicos:', error);
    res.status(500).json({
      mensaje: 'Error al obtener técnicos'
    });
  }
};

// @desc    Obtener técnico por ID
// @route   GET /api/tecnicos/:id
// @access  Private
const obtenerTecnicoPorId = async (req, res) => {
  try {
    const tecnico = await Tecnico.findById(req.params.id);

    if (!tecnico) {
      return res.status(404).json({
        mensaje: 'Técnico no encontrado'
      });
    }

    res.json(tecnico);
  } catch (error) {
    console.error('Error al obtener técnico:', error);
    res.status(500).json({
      mensaje: 'Error al obtener técnico'
    });
  }
};

// @desc    Crear técnico
// @route   POST /api/tecnicos
// @access  Private
const crearTecnico = async (req, res) => {
  try {
    const { nombre, apellido, cedula, fecha_nacimiento, genero, direccion, telefono, email } = req.body;

    // Verificar si ya existe un técnico con esa cédula
    const tecnicoExiste = await Tecnico.findOne({ cedula });

    if (tecnicoExiste) {
      return res.status(400).json({
        mensaje: 'Ya existe un técnico con esa cédula',
        exito: false
      });
    }

    const tecnico = await Tecnico.create({
      nombre,
      apellido,
      cedula,
      fecha_nacimiento,
      genero,
      direccion,
      telefono,
      email
    });

    res.status(201).json({
      mensaje: 'Técnico creado correctamente',
      exito: true,
      data: tecnico
    });

  } catch (error) {
    console.error('Error al crear técnico:', error);
    res.status(500).json({
      mensaje: 'Error al crear técnico',
      exito: false
    });
  }
};

// @desc    Actualizar técnico
// @route   PUT /api/tecnicos/:id
// @access  Private
const actualizarTecnico = async (req, res) => {
  try {
    const tecnico = await Tecnico.findById(req.params.id);

    if (!tecnico) {
      return res.status(404).json({
        mensaje: 'Técnico no encontrado',
        exito: false
      });
    }

    const tecnicoActualizado = await Tecnico.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.json({
      mensaje: 'Técnico actualizado correctamente',
      exito: true,
      data: tecnicoActualizado
    });

  } catch (error) {
    console.error('Error al actualizar técnico:', error);
    res.status(500).json({
      mensaje: 'Error al actualizar técnico',
      exito: false
    });
  }
};

// @desc    Eliminar técnico
// @route   DELETE /api/tecnicos/:id
// @access  Private
const eliminarTecnico = async (req, res) => {
  try {
    const tecnico = await Tecnico.findById(req.params.id);

    if (!tecnico) {
      return res.status(404).json({
        mensaje: 'Técnico no encontrado',
        exito: false
      });
    }

    await Tecnico.findByIdAndDelete(req.params.id);

    res.json({
      mensaje: 'Técnico eliminado correctamente',
      exito: true
    });

  } catch (error) {
    console.error('Error al eliminar técnico:', error);
    res.status(500).json({
      mensaje: 'Error al eliminar técnico',
      exito: false
    });
  }
};

module.exports = {
  obtenerTecnicos,
  obtenerTecnicoPorId,
  crearTecnico,
  actualizarTecnico,
  eliminarTecnico
};