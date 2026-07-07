const express = require('express');
const cors = require('cors');
const app = express();
const pool = require('./src/db');
require('dotenv').config();

app.use(cors()); 
app.use(express.json());

app.get('/', (req, res) => {
  res.send('<h1>API de Autores Funcionando</h1>');
});

// GET: Obtener todos los autores
app.get('/autores', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM autores');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST: Agregar un nuevo autor
app.post('/autores', async (req, res) => {
  const { nombre, nacionalidad } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO autores (nombre, nacionalidad) VALUES ($1, $2) RETURNING *',
      [nombre, nacionalidad]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE: Eliminar un autor
app.delete('/autores/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query('DELETE FROM autores WHERE id = $1', [id]);
    res.json({ message: 'Autor eliminado exitosamente' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT: Editar un autor
app.put('/autores/:id', async (req, res) => {
  const { id } = req.params;
  const { nombre, nacionalidad } = req.body;
  try {
    const result = await pool.query(
      'UPDATE autores SET nombre = $1, nacionalidad = $2 WHERE id = $3 RETURNING *',
      [nombre, nacionalidad, id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3002;
app.listen(PORT, () => {
  console.log(`API Autores corriendo en puerto ${PORT}`);
});