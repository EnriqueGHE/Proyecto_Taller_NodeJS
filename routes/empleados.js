const express = require('express');
const empleados = express.Router();
const db = require('../config/database');

// POST /empleados/ - Agregar Empleado
empleados.post("/", async (req, res, next) => {
    // Mapeo de campos de Empleado (Esquema SQL)
    const { nombre, apellidos, telefono, correo, direccion } = req.body;

    if (nombre && apellidos && telefono && correo && direccion) {
        let query = "INSERT INTO empleados (nombre, apellidos, telefono, correo, direccion) ";
        query += `VALUES('${nombre}', '${apellidos}', '${telefono}', '${correo}', '${direccion}');`;

        try {
            const rows = await db.query(query);

            if (rows.affectedRows === 1) {
                return res.status(201).json({ code: 201, message: "Empleado insertado correctamente." });
            }
            return res.status(500).json({ code: 500, message: "Ocurrió un error al insertar el empleado." });
        } catch (error) {
            console.error(error);
            return res.status(500).json({ code: 500, message: "Error interno del servidor." });
        }
    }
    return res.status(400).json({ code: 400, message: "Campos incompletos. Se requieren todos los datos del empleado." });
});

// DELETE /empleados/:id - Eliminar Empleado (D)
empleados.delete("/:id", async (req, res, next) => {
    const query = `DELETE FROM empleados WHERE empleado_id = ${req.params.id};`; // Usamos empleado_id

    try {
        const rows = await db.query(query);

        if (rows.affectedRows === 1) {
            return res.status(200).json({ code: 200, message: "Empleado borrado correctamente" });
        }
        return res.status(404).json({ code: 404, message: "Empleado no encontrado" });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ code: 500, message: "Error al borrar." });
    }
});

// PUT /empleados/:id - Actualizar TODOS los campos (U - completo)
empleados.put("/:id", async (req, res, next) => {
    const { nombre, apellidos, telefono, correo, direccion } = req.body;

    if (nombre && apellidos && telefono && correo && direccion) {
        let query = `UPDATE empleados SET nombre='${nombre}', apellidos='${apellidos}', telefono='${telefono}', correo='${correo}', direccion='${direccion}' WHERE empleado_id=${req.params.id};`;

        try {
            const rows = await db.query(query);

            if (rows.affectedRows === 1) {
                return res.status(200).json({ code: 200, message: "Empleado actualizado correctamente (PUT)" });
            }
            return res.status(404).json({ code: 404, message: "Empleado no encontrado" });
        } catch (error) {
            console.error(error);
            return res.status(500).json({ code: 500, message: "Error al actualizar." });
        }
    }
    return res.status(400).json({ code: 400, message: "Campos incompletos (PUT). Se requieren todos los datos." });
});

// PATCH /empleados/:id - Actualizar UN solo campo (U - parcial)
empleados.patch("/:id", async (req, res, next) => {
    // Esta lógica es más compleja en la vida real, pero aquí solo actualizaremos si al menos un campo existe.
    // Solo un campo de ejemplo: nombre.
    if (req.body.nombre) {
        let query = `UPDATE empleados SET nombre = '${req.body.nombre}' WHERE empleado_id = ${req.params.id};`;

        try {
            const rows = await db.query(query);

            if (rows.affectedRows === 1) {
                return res.status(200).json({ code: 200, message: "Nombre de Empleado actualizado correctamente (PATCH)" });
            }
            return res.status(404).json({ code: 404, message: "Empleado no encontrado" });
        } catch (error) {
            console.error(error);
            return res.status(500).json({ code: 500, message: "Error al aplicar PATCH." });
        }
    }
    return res.status(400).json({ code: 400, message: "Campos incompletos para PATCH. Se requiere al menos 'nombre'." });
});

// GET /empleados/ - Obtener TODOS los Empleados (R - todos)
empleados.get('/', async (req, res, next) => {
    try {
        const empleadosList = await db.query("SELECT * FROM empleados");
        return res.status(200).json({ code: 200, message: empleadosList });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ code: 500, message: "Error al obtener la lista de empleados." });
    }
});

// GET /empleados/:id - Obtener Empleado por ID
empleados.get('/:id', async (req, res, next) => {
    try {
        const query = `SELECT * FROM empleados WHERE empleado_id = ${req.params.id};`;
        const empleado = await db.query(query);

        if (empleado.length > 0) {
            return res.status(200).json({ code: 200, message: empleado[0] });
        }
        return res.status(404).json({ code: 404, message: "Empleado no encontrado por ID." });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ code: 500, message: "Error al buscar por ID." });
    }
});

// GET /empleados/:name - Obtener Empleado por Nombre
empleados.get('/:name', async (req, res, next) => {
    const name = req.params.name;
    const query = `SELECT * FROM empleados WHERE nombre LIKE '%${name}%';`;

    try {
        const empleadosEncontrados = await db.query(query);

        if (empleadosEncontrados.length > 0) {
            return res.status(200).json({ code: 200, message: empleadosEncontrados });
        }
        return res.status(404).json({ code: 404, message: "Empleado no encontrado por nombre." });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ code: 500, message: "Error al buscar por nombre." });
    }
});

module.exports = empleados;