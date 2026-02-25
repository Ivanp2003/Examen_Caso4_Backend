const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // Seleccionar la URI de conexión según DB_ENV
    const dbEnv = process.env.DB_ENV || 'local';
    const mongoURI = dbEnv === 'atlas' 
      ? process.env.MONGODB_ATLAS 
      : process.env.MONGODB_LOCAL;
    
    await mongoose.connect(mongoURI);
    console.log(`✅ MongoDB conectado exitosamente (${dbEnv === 'atlas' ? 'Atlas' : 'Local'})`);
  } catch (error) {
    console.error('❌ Error al conectar MongoDB:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;