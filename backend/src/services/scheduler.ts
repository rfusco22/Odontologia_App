import cron from 'node-cron';
import { db } from '../config/db'; // Asegúrate que tu conexión esté aquí
import { sendPushNotification } from './pushService';

export const initScheduler = () => {
    // Se ejecuta cada día a las 8:00 AM
    cron.schedule('0 8 * * *', async () => {
        console.log('🕒 Revisando citas para enviar recordatorios...');
        
        try {
            // Buscamos citas para mañana y traemos el token del usuario
            // Nota: Debes tener una columna 'push_token' en tu tabla de usuarios
            const query = `
                SELECT c.hora, u.push_token, u.nombre 
                FROM citas c 
                JOIN usuarios u ON c.usuario_id = u.id 
                WHERE c.fecha = CURDATE() + INTERVAL 1 DAY 
                AND u.push_token IS NOT NULL
            `;
            
            const [citas]: any = await db.query(query);

            for (const cita of citas) {
                await sendPushNotification(
                    cita.push_token,
                    `Hola ${cita.nombre} 👋`,
                    `Recuerda tu cita odontológica mañana a las ${cita.hora}. ¡Te esperamos!`
                );
            }
        } catch (error) {
            console.error('❌ Error en el scheduler:', error);
        }
    });
};