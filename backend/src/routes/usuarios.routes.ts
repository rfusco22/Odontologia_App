import { Router } from 'express';
import { db } from '../config/db'; 

const router = Router();

// 1. Estadísticas (DEBE IR PRIMERO)
router.get('/stats/summary', async (req, res) => {
  try {
    const [userCount]: any = await db.query('SELECT COUNT(*) as total FROM usuarios');
    const [citaCount]: any = await db.query('SELECT COUNT(*) as total FROM citas'); 

    res.json({
      totalUsuarios: userCount[0]?.total || 0,
      totalCitasSemana: citaCount[0]?.total || 0
    });
  } catch (error) {
    console.error("❌ ERROR EN SQL STATS:", error);
    res.status(500).json({ error: "Falla en la base de datos stats" });
  }
});

// 2. 🔥 ESTA ES LA QUE TE FALTABA (Traer todos los usuarios)
// Sin esto, la pantalla de "Gestión de Personal" da 404
router.get('/', async (req, res) => {
    try {
        const [rows]: any = await db.query('SELECT id, nombre, email, rol FROM usuarios');
        res.json(rows);
    } catch (error) {
        console.error("❌ ERROR EN GET USUARIOS:", error);
        res.status(500).json({ error: "No se pudieron obtener los usuarios" });
    }
});

// 3. Eliminar un usuario
router.delete('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        await db.query('DELETE FROM usuarios WHERE id = ?', [id]);
        res.json({ message: "Usuario eliminado correctamente" });
    } catch (error) {
        res.status(500).json({ error: "No se pudo eliminar el usuario" });
    }
});

// 4. Actualizar usuario
router.put('/:id', async (req, res) => {
    const { id } = req.params;
    const { nombre, email, rol } = req.body;
    
    try {
        await db.query(
            'UPDATE usuarios SET nombre = ?, email = ?, rol = ? WHERE id = ?',
            [nombre, email, rol, id]
        );
        res.json({ message: "Usuario actualizado" });
    } catch (error) {
        res.status(500).json({ error: "Error al actualizar" });
    }
});

router.get('/sistema/estado', async (req, res) => {
    try {
        // Test rápido de conexión a la base de datos
        // Si 'db' no está bien importado, aquí dará el Error 500
        await db.query('SELECT 1'); 
        
        const uptimeSeconds = process.uptime();
        const days = Math.floor(uptimeSeconds / (3600 * 24));
        const hours = Math.floor((uptimeSeconds % (3600 * 24)) / 3600);
        const minutes = Math.floor((uptimeSeconds % 3600) / 60);

        res.json({
            status: 'Online',
            dbStatus: 'Conectado',
            uptime: `${days}d, ${hours}h, ${minutes}m`,
            port: process.env.PORT || '3000',
            version: '1.4.2-stable'
        });
    } catch (error) {
        console.error("❌ Error en el monitor de sistema:", error);
        // Enviamos un 500 con el mensaje de error para debuguear en el móvil
        res.status(500).json({ error: error.message });
    }
});

// ✅ Ruta para que el móvil registre su token
router.post('/update-push-token', async (req, res) => {
    const { userId, token } = req.body;
    try {
        await db.query('UPDATE usuarios SET push_token = ? WHERE id = ?', [token, userId]);
        res.json({ message: "Token vinculado con éxito" });
    } catch (error) {
        res.status(500).json({ error: "Error al vincular token" });
    }
});

export default router;