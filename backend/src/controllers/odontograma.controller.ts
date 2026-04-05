import { Request, Response } from 'express';
import { db } from '../config/db';

export const saveOdontograma = async (req: Request, res: Response) => {
    const { paciente_id, dientes } = req.body; 
    
    try {
        if (!dientes || dientes.length === 0) {
            return res.status(400).json({ error: "No hay datos de dientes para guardar" });
        }

        // 1. Preparamos los valores exactamente como los pide la tabla
        const values = dientes.map((d: any) => [
            paciente_id, 
            d.numero, 
            d.estado, 
            d.notas || ''
        ]);

        // 2. CORRECCIÓN DE SINTAXIS: 
        // Para inserts masivos en mysql2, se usa: INSERT INTO ... VALUES ?
        // El ON DUPLICATE KEY UPDATE es vital para que si el diente ya existe, se actualice.
        const query = `
            INSERT INTO odontogramas (paciente_id, diente_numero, estado, notas) 
            VALUES ? 
            ON DUPLICATE KEY UPDATE 
                estado = VALUES(estado), 
                notas = VALUES(notas),
                fecha_actualizacion = NOW()`;

        // 🦷 IMPORTANTE: Pasamos [values] entre corchetes para que sea un array de filas
        await db.query(query, [values]);

        console.log(`✅ Odontograma del paciente ${paciente_id} sincronizado (${dientes.length} dientes)`);
        res.json({ message: "Odontograma sincronizado con éxito" });

    } catch (error: any) {
        console.error("❌ ERROR EN ODONTOGRAMA:", error.message);
        res.status(500).json({ 
            error: "Error al guardar odontograma",
            details: error.message 
        });
    }
};

export const getOdontogramaByPaciente = async (req: Request, res: Response) => {
    const { pacienteId } = req.params;
    try {
        const [rows] = await db.query(
            'SELECT * FROM odontogramas WHERE paciente_id = ?', 
            [pacienteId]
        );
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: "Error al cargar odontograma" });
    }
};