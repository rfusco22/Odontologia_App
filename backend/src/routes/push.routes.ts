import { Router } from 'express';
import { enviarNotificacionesFlexibles } from '../controllers/push.controller';
import { validarJWT } from '../middleware/auth.middleware';
import { checkRole } from '../middleware/role.middleware';

const router = Router();

// 🔒 Ruta protegida: Solo Odontólogos y Admins
router.post(
    '/enviar-flexible', 
    [
        validarJWT, 
        checkRole(['odontologo', 'admin'])
    ], 
    enviarNotificacionesFlexibles
);

export default router;