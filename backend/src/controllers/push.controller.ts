// backend/src/controllers/push.controller.ts
import { Request, Response } from 'express';
import { db } from '../config/db';
import { sendPushNotification } from '../services/pushService';

export const enviarNotificacionesFlexibles = async (req: Request, res: Response) => {
    const { destinatarios, titulo, mensaje, enviarATodos } = req.body;
    // destinatarios: [1, 5, 12] -> Array de IDs

    try {
        let tokens: string[] = [];

        if (enviarATodos) {
            // 📢 CASO 1: ENVIAR A TODOS
            const [users]: any = await db.query('SELECT push_token FROM usuarios WHERE push_token IS NOT NULL');
            tokens = users.map((u: any) => u.push_token);
        } else if (Array.isArray(destinatarios) && destinatarios.length > 0) {
            // 👥 CASO 2: SELECCIÓN ESPECÍFICA (Uno o Varios)
            const [users]: any = await db.query(
                'SELECT push_token FROM usuarios WHERE id IN (?) AND push_token IS NOT NULL',
                [destinatarios]
            );
            tokens = users.map((u: any) => u.push_token);
        }

        if (tokens.length === 0) {
            return res.status(404).json({ msg: 'No se encontraron tokens válidos' });
        }

        // 🚀 ENVIAR EN BLOQUE
        // Modificamos ligeramente el servicio para aceptar un array de tokens
        for (const token of tokens) {
            await sendPushNotification(token, titulo, mensaje);
        }

        res.json({ msg: `Notificación enviada a ${tokens.length} dispositivos` });
    } catch (error) {
        console.error(error);
        res.status(500).json({ msg: 'Error en el envío masivo' });
    }
};