# Backend - Sistema de Gestión de Tickets

Sistema desarrollado con Node.js y Express para gestionar tickets de soporte técnico, caso de estudio de práctica

## 🚀 Tecnologías
- Node.js
- Express.js
- MongoDB con Mongoose
- JWT para autenticación
- bcryptjs para encriptación
- CORS para comunicación frontend-backend
- dotenv para variables de entorno

## 📋 Características
- Autenticación con JWT
- CRUD completo de Clientes, Técnicos y Tickets
- Arquitectura MVC
- Middleware de autenticación
- Validaciones y manejo de errores
- API RESTful

## 📦 Endpoints API

### Autenticación
```
POST /api/auth/login    - Iniciar sesión
POST /api/auth/registro - Registro de usuarios
```

### Clientes (requiere autenticación)
```
GET    /api/clientes        - Listar todos
GET    /api/clientes/{id}   - Buscar por ID
POST   /api/clientes        - Crear nuevo
PUT    /api/clientes/{id}   - Actualizar
DELETE /api/clientes/{id}   - Eliminar
```

### Técnicos (requiere autenticación)
```
GET    /api/tecnicos        - Listar todos
GET    /api/tecnicos/{id}   - Buscar por ID
POST   /api/tecnicos        - Crear nuevo
PUT    /api/tecnicos/{id}   - Actualizar
DELETE /api/tecnicos/{id}   - Eliminar
```

### Tickets (requiere autenticación)
```
GET    /api/tickets        - Listar todos
GET    /api/tickets/{id}   - Buscar por ID
POST   /api/tickets        - Crear nuevo
PUT    /api/tickets/{id}   - Actualizar
DELETE /api/tickets/{id}   - Eliminar
```

## ⚙️ Configuración e Instalación

### Prerrequisitos
- Node.js (v14 o superior)
- MongoDB
- npm o yarn

### Base de Datos
1. Instalar y configurar MongoDB
2. Crear la base de datos (se creará automáticamente con el nombre configurado)

### Configuración
1. Clonar el repositorio
2. Instalar dependencias:
```bash
npm install
```

3. Crear archivo `.env` en la raíz del proyecto:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/gestion_tickets_db
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=7d
NODE_ENV=development
```

### Ejecución
```bash
# Modo desarrollo
npm run dev

# Modo producción
npm start
```

El servidor iniciará en `http://localhost:5000`

## 🔐 Usuario de Prueba
Para crear un usuario de prueba, puedes usar el endpoint de registro:
```bash
POST /api/auth/registro
{
  "nombre": "Admin",
  "email": "admin@sistema.com",
  "password": "admin123",
  "rol": "admin"
}
```

Luego inicia sesión con:
```bash
POST /api/auth/login
{
  "email": "admin@sistema.com",
  "password": "admin123"
}
```

## 📁 Estructura del Proyecto
```
backend/
├── src/
│   ├── config/
│   │   └── database.js      # Configuración de MongoDB
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── clienteController.js
│   │   ├── tecnicoController.js
│   │   └── ticketController.js
│   ├── middlewares/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── Usuario.js
│   │   ├── Cliente.js
│   │   ├── Tecnico.js
│   │   └── Ticket.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── clienteRoutes.js
│   │   ├── tecnicoRoutes.js
│   │   └── ticketRoutes.js
│   └── server.js            # Archivo principal
├── .env                     # Variables de entorno (no subir a git)
├── .gitignore
├── package.json
└── README.md
```

## 🔧 Variables de Entorno
- `PORT`: Puerto del servidor (default: 5000)
- `MONGODB_URI`: URL de conexión a MongoDB
- `JWT_SECRET`: Clave secreta para JWT
- `JWT_EXPIRE`: Tiempo de expiración del token
- `NODE_ENV`: Entorno (development/production)

## 📝 Notas
- Este proyecto es parte de un trabajo académico
- Todas las rutas excepto `/api/auth/login` y `/api/auth/registro` requieren autenticación
- El token JWT debe enviarse en el header `Authorization: Bearer <token>`
- La base de datos se creará automáticamente en el primer uso
