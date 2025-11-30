const express = require('express');
const app = express();
const postsRouter = require('./routes/api/posts'); // Ajusta la ruta según tu estructura de carpetas

// Middleware para JSON
app.use(express.json());

// Montamos el router
app.use('/api/posts', postsRouter);

// Middleware para 404
app.use((req, res, next) => {
  res.status(404).json({ message: 'Not Found' });
});

// Iniciar servidor
app.listen(3000, () => console.log('Servidor en http://localhost:3000'));
