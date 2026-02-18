import express from 'express';
import { 
    crearTicket, 
    obtenerTickets, 
    obtenerTicketPorId, 
    actualizarTicket, 
    eliminarTicket 
} from '../controllers/ticketController.js';
import { validarTicket, validarActualizarTicket } from '../validators/ticketValidator.js';
import { verificarToken } from '../middlewares/auth.js';

const router = express.Router();

// Todas las rutas son privadas
router.use(verificarToken);

router.post('/crear', validarTicket, crearTicket);
router.get('/', obtenerTickets);
router.get('/:id', obtenerTicketPorId);
router.put('/actualizar/:id', validarActualizarTicket, actualizarTicket);
router.delete('/eliminar/:id', eliminarTicket);

export default router;
