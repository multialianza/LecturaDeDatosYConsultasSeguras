// Importamos el pool de conexiones
const pool = require('./db/pool');

/* ===========================================================
PARTE 1 - OBTENER TODOS LOS USUARIOS
=========================================================== */

async function obtenerUsuarios() {
    try {
        // Ejecutamos consulta SELECT
        const resultado = await pool.query('SELECT * FROM usuarios');

        // Mostramos resultados
        console.log("📋 Lista de usuarios:");
        console.table(resultado.rows);

    } catch (error) {
        // Captura errores
        console.error("❌ Error al obtener usuarios:", error.message);
    }
}

/* ===========================================================
PARTE 2 - BUSCAR USUARIO POR EMAIL (SEGURO)
=========================================================== */

async function obtenerUsuarioPorEmail(email) {
    try {

        // Consulta parametrizada
        const consulta = 'SELECT * FROM usuarios WHERE email = $1';
        const valores = [email];

        // Ejecutamos consulta segura
        const resultado = await pool.query(consulta, valores);

        if (resultado.rows.length === 0) {
            console.log("⚠️ Usuario no encontrado");
        } else {
            console.log("✅ Usuario encontrado:");
            console.table(resultado.rows);
        }

    } catch (error) {
        console.error("❌ Error al buscar usuario:", error.message);
    }
}

/* ===========================================================
LLAMADAS DE PRUEBA
=========================================================== */

async function main() {
    await obtenerUsuarios();

    await obtenerUsuarioPorEmail('ana.garcia@example.com');
    await obtenerUsuarioPorEmail('noexiste@email.com');

    // Cerramos pool
    await pool.end();
}

main();