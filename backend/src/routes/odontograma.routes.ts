import { Router } from 'express';
import { saveOdontograma, getOdontogramaByPaciente } from '../controllers/odontograma.controller';

const router = Router();

router.post('/guardar', saveOdontograma);
router.get('/:pacienteId', getOdontogramaByPaciente);

export default router;