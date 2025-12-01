const jwt = require('jsonwebtoken');

// Usamos la misma clave secreta que definimos en routes/user.js
const JWT_SECRET = 'NodeInfoTro';

module.exports = (req, res, next) => {
    try {
        // 1. Verificar si existe el encabezado de autorización
        if (!req.headers.authorization) {
            return res.status(401).json({ code: 401, message: "No se proporcionó token." });
        }

        // 2. Extraer el token
        const token = req.headers.authorization.split(" ")[1];

        // 3. Verificar y decodificar el token usando la clave
        const decoded = jwt.verify(token, JWT_SECRET);

        // 4. Adjuntar la información decodificada del administrador a la solicitud
        req.user = decoded;

        next();
    }
    catch(error) {
        console.error("Error de autenticación:", error.message);
        return res.status(401).json({ code: 401, message: "No tienes permiso o el token es inválido/expirado." });
    }
};