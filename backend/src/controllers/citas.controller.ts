import { Request, Response } from 'express';
import { db } from '../config/db';

export const getAgendaByDate = async (req: Request, res: Response) => {
    const { fecha } = req.query; // Formato YYYY-MM-DD
    try {
        const query = `
            SELECT c.id, TIME_FORMAT(c.fecha_hora, '%H:%i') as hora, 
            p.nombre as paciente_nombre, p.id as paciente_id, c.motivo, c.estado 
            FROM citas c
            JOIN pacientes p ON c.paciente_id = p.id
            WHERE DATE(c.fecha_hora) = ?
            ORDER BY c.fecha_hora ASC`;
        const [rows] = await db.query(query, [fecha]);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: "Error al cargar la agenda" });
    }
};

// En el controlador del Backend para /hoy:
export const getCitasHoy = async (req: Request, res: Response) => {
  try {
    const query = `
      SELECT 
          c.id, 
          DATE_FORMAT(c.fecha_hora, '%H:%i') as hora, 
          p.nombre as paciente_nombre, 
          c.motivo,
          c.estado
       FROM citas c
       INNER JOIN pacientes p ON c.paciente_id = p.id
       WHERE DATE(c.fecha_hora) = CURDATE()  -- 1. Que sea hoy
       AND c.fecha_hora >= NOW()             -- 2. Que la hora no haya pasado
       AND c.estado = 'pendiente'            -- 3. Que no esté atendida
       ORDER BY c.fecha_hora ASC
    `;
    
    const [rows] = await db.query(query);
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al cargar citas de hoy" });
  }
};

export const updateCitaEstado = async (req: Request, res: Response) => {
    const { id } = req.params;
    const { estado } = req.body;
    try {
        await db.query('UPDATE citas SET estado = ? WHERE id = ?', [estado, id]);
        res.json({ message: "Estado actualizado" });
    } catch (error) {
        res.status(500).json({ error: "Error al actualizar cita" });
    }
};

export const getCitas = async (req: Request, res: Response) => {
    const { fecha } = req.query; // Recibimos "2026-04-03"

    try {
        // 1. Usamos DATE(fecha_hora) para ignorar la hora en la comparación
        // 2. Hacemos un JOIN con pacientes para traer el nombre (así no sale solo el ID)
        const [rows] = await db.query(
            `SELECT 
                c.id, 
                DATE_FORMAT(c.fecha_hora, '%H:%i') as hora, 
                p.nombre as paciente_nombre, 
                c.motivo, 
                c.estado 
             FROM citas c
             INNER JOIN pacientes p ON c.paciente_id = p.id
             WHERE DATE(c.fecha_hora) = ?`, 
            [fecha]
        );

        console.log(`✅ Citas encontradas para ${fecha}:`, rows.length);
        return res.json(rows);

    } catch (error) {
        console.error("❌ ERROR EN GET CITAS:", error);
        return res.status(500).json({ message: "Error consultando la base de datos" });
    }
};

export const createCita = async (req: Request, res: Response) => {
    const { paciente_id, odontologo_id, fecha_hora, motivo, estado } = req.body;

    try {
        // ✅ LIMPIEZA DE FECHA: Eliminamos la 'T' y la 'Z' para que MySQL no se confunda de día
        const cleanFechaHora = fecha_hora.replace('T', ' ').replace('Z', '').split('.')[0];
        
        console.log("💾 Intentando guardar cita:", cleanFechaHora);

        const query = `
            INSERT INTO citas (paciente_id, odontologo_id, fecha_hora, motivo, estado) 
            VALUES (?, ?, ?, ?, ?)
        `;

        const [result] = await db.query(query, [
            paciente_id, 
            odontologo_id || null, 
            cleanFechaHora, 
            motivo, 
            estado || 'pendiente'
        ]);
        
        res.status(201).json({ message: "Cita creada", id: (result as any).insertId });
    } catch (error: any) {
        console.error("❌ ERROR AL CREAR CITA:", error.message);
        res.status(500).json({ error: error.message });
    }
};