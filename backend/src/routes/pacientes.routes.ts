import { Router } from 'express';
import { getAllPacientes, getPacienteById, crearPaciente } from '../controllers/pacientes.controller';
import { verificarToken } from '../middleware/auth.middleware'; // <--- IMPORTANTE

const router = Router();

router.get('/', getAllPacientes);
router.get('/:id', getPacienteById);
router.post('/', crearPaciente);

export default router;