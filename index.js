// index.js
const morgan = require('morgan');
const express = require('express');
const app = express();

// Routes
const empleados = require('./routes/empleados');
const user = require('./routes/user');

// Middleware
const auth = require('./middleware/auth');
const notFound = require('./middleware/notFound');
const index = require('./middleware/index');
// Cors suele ser necesario si conectas con un frontend aparte,
// pero por ahora usaremos lo que tienes.

app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Ruta de bienvenida
app.get("/", index);

// 1. Rutas Públicas (Login / Signin)
app.use("/user", user);

// 2. Middleware de Autenticación
// Todo lo que esté debajo de esta línea requiere Token JWT
app.use(auth);

// 3. Rutas Privadas (Gestión de RRHH)
// Cambiamos "/pokemon" por "/empleados"
app.use("/empleados", empleados);

// Fallback para rutas no encontradas
app.use(notFound);

app.listen(process.env.PORT || 3000, () => {
    console.log('Server is running on port 3000');
});