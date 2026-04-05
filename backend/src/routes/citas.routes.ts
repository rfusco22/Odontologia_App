import { Router } from 'express';
import { getAgendaByDate, getCitas, updateCitaEstado } from '../controllers/citas.controller';
import { getCitasHoy } from '../controllers/citas.controller';
import { createCita } from '../controllers/citas.controller';


const router = Router();

router.get('/agenda', getAgendaByDate);
router.put('/:id/estado', updateCitaEstado);
router.get('/hoy', getCitasHoy);
router.get('/', getCitas);
router.post('/', createCita);    // 👈 ¡ESTA ES LA QUE TE FALTA PARA EL BOTÓN AZUL!

export default router;