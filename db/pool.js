// CONEXIÓN A POSTGRESQL

// Importamos Pool del paquete pg
const { Pool } = require('pg');

// Cargamos variables de entorno
require('dotenv').config();

// Creamos pool de conexiones
const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_DATABASE,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
});

// Exportamos pool para usar en otros archivos
module.exports = pool;