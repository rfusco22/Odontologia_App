import { Router } from 'express';
import authRoutes from './auth.routes';
import pacienteRoutes from './pacientes.routes';
import odontogramaRoutes from './odontograma.routes';
import citaRoutes from './citas.routes';
import usuariosRoutes from './usuarios.routes';

const router = Router();

// Prefijos para cada módulo
router.use('/auth', authRoutes);
router.use('/pacientes', pacienteRoutes);
router.use('/citas', citaRoutes);
router.use('/odontograma', odontogramaRoutes);
router.use('/usuarios', usuariosRoutes); // 👈 REGÍSTRALO AQUÍ

export default router;