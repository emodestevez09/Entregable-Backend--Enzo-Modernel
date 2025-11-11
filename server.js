require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');

// Importar rutas
const authRoutes = require('./routes/authRoutes');
const taskRoutes = require('./routes/taskRoutes');

const app = express();

// Middleware para parsear JSON
app.use(express.json());

// Conexión a la base de datos
connectDB();

// Ruta de prueba
app.get('/', (req, res) => {
  res.send('✅ API funcionando correctamente');
});

// Rutas principales
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);

// Puerto del servidor
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Servidor corriendo en puerto ${PORT}`));