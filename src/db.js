const { Pool } = require('pg');
require('dotenv').config();

// Esto toma los datos de tu archivo .env
const pool = new Pool({
  user: 'postgres',      // ej: postgres
  host: 'localhost',
  database: process.env.DB_NAME, // Esto lo lee de tu .env
  password: process.env.DB_PASSWORD, // Esto lo lee de tu .env
  port: 5432,
});

module.exports = pool;