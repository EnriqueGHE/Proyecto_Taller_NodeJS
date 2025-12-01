const express = require('express');
const jwt = require('jsonwebtoken');
const user = express.Router();
const db = require('../config/database');

const JWT_SECRET = 'NodeInfoTro';

// POST /user/login
// Manejo del inicio de sesión del Administrador
user.post("/login", async (req, res) => {
    // Los campos que esperamos son user_name y user_password para el login de Administradores
    const { user_name, user_password } = req.body;

    if (!user_name || !user_password) {
        return res.status(400).json({ code: 400, message: "Campos incompletos: user_name y user_password son requeridos." });
    }

    //  ALERTA DE SEGURIDAD
    const query = `SELECT * FROM administradores WHERE user_name = '${user_name}' AND user_password = '${user_password}';`;

    try {
        const rows = await db.query(query);

        if (rows.length === 1) {
            // Generación del Token JWT
            const token = jwt.sign({
                admin_id: rows[0].admin_id, // Usamos el ID del administrador
                user_name: rows[0].user_name,
                role: 'admin' // Agregamos un rol para futura autorización
            }, JWT_SECRET); // Usamos la clave secreta definida

            return res.status(200).json({ code: 200, message: "Autenticación exitosa", token: token });
        } else {
            return res.status(401).json({ code: 401, message: "Usuario y/o contraseña incorrectos" });
        }
    } catch (error) {
        console.error(error);
        return res.status(500).json({ code: 500, message: "Error interno del servidor" });
    }
});

module.exports = user;