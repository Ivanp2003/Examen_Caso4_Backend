require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/database');

// Importar rutas
const authRoutes = require('./routes/authRoutes');
const clienteRoutes = require('./routes/clienteRoutes');
const tecnicoRoutes = require('./routes/tecnicoRoutes');
const ticketRoutes = require('./routes/ticketRoutes');

// Conectar a MongoDB
connectDB();

// Crear aplicación Express
const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Ruta de bienvenida
app.get('/', (req, res) => {
  res.json({
    mensaje: '🎫 API Sistema de Gestión de Tickets - ESFTEC',
    version: '1.0.0',
    endpoints: {
      auth: {
        'POST /api/auth/register': 'Registrar nuevo usuario',
        'POST /api/auth/login': 'Iniciar sesión',
        'GET /api/auth/perfil': 'Obtener perfil de usuario'
      },
      clientes: {
        'GET /api/clientes': 'Listar todos los clientes',
        'GET /api/clientes/:id': 'Obtener cliente por ID',
        'POST /api/clientes': 'Crear nuevo cliente',
        'PUT /api/clientes/:id': 'Actualizar cliente',
        'DELETE /api/clientes/:id': 'Eliminar cliente'
      },
      tecnicos: {
        'GET /api/tecnicos': 'Listar todos los técnicos',
        'GET /api/tecnicos/:id': 'Obtener técnico por ID',
        'POST /api/tecnicos': 'Crear nuevo técnico',
        'PUT /api/tecnicos/:id': 'Actualizar técnico',
        'DELETE /api/tecnicos/:id': 'Eliminar técnico'
      },
      tickets: {
        'GET /api/tickets': 'Listar todos los tickets',
        'GET /api/tickets/:id': 'Obtener ticket por ID',
        'POST /api/tickets': 'Crear nuevo ticket',
        'PUT /api/tickets/:id': 'Actualizar ticket',
        'DELETE /api/tickets/:id': 'Eliminar ticket',
        'PUT /api/tickets/:id/estado': 'Cambiar estado del ticket'
      }
    },
    database: {
      connection: process.env.DB_ENV === 'atlas' ? 'MongoDB Atlas' : 'MongoDB Local',
      environment: process.env.NODE_ENV || 'development'
    }
  });
});

// Rutas de la API
app.use('/api/auth', authRoutes);
app.use('/api/clientes', clienteRoutes);
app.use('/api/tecnicos', tecnicoRoutes);
app.use('/api/tickets', ticketRoutes);

// Manejo de rutas no encontradas
app.use((req, res) => {
  res.status(404).json({
    mensaje: 'Ruta no encontrada'
  });
});

// Manejo de errores
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    mensaje: 'Error en el servidor',
    error: process.env.NODE_ENV === 'development' ? err.message : {}
  });
});

// Puerto
const PORT = process.env.PORT || 5000;

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en puerto ${PORT}`);
  console.log(`📡 Entorno: ${process.env.NODE_ENV || 'development'}`);
});