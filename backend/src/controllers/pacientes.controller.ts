import { Request, Response } from 'express';
import { db } from '../config/db';

export const getAllPacientes = async (req: Request, res: Response) => {
    try {
        const [rows] = await db.query('SELECT * FROM pacientes');
        res.json(rows);
    } catch (error) {
        console.error("ERROR SQL:", error); // Revisa qué sale aquí en la terminal
        res.status(500).json({ error: "No se pudieron obtener los pacientes" });
    }
};

export const getPacienteById = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        const [rows]: any = await db.query('SELECT * FROM pacientes WHERE id = ?', [id]);
        if (rows.length === 0) return res.status(404).json({ error: "Paciente no encontrado" });
        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({ error: "Error al buscar paciente" });
    }
};

export const crearPaciente = async (req: Request, res: Response) => {
    const { nombre, cedula, telefono } = req.body;
    
    try {
        // IMPORTANTE: Verifica que los nombres de las columnas (nombre, cedula, telefono) 
        // sean EXACTAMENTE iguales en tu phpMyAdmin
        const [result] = await db.query(
            'INSERT INTO pacientes (nombre, cedula, telefono) VALUES (?, ?, ?)', 
            [nombre, cedula, telefono]
        );
        
        res.status(201).json({ id: (result as any).insertId, nombre, cedula, telefono });
    } catch (error) {
        console.error("ERROR AL CREAR PACIENTE:", error); // Esto saldrá en tu terminal
        res.status(500).json({ error: "Error interno en la base de datos" });
    }
};