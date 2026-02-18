import express from 'express';
import { 
    crearTecnico, 
    obtenerTecnicos, 
    obtenerTecnicoPorId, 
    actualizarTecnico, 
    eliminarTecnico 
} from '../controllers/tecnicoController.js';
import { validarTecnico, validarActualizarTecnico } from '../validators/tecnicoValidator.js';
import { verificarToken } from '../middlewares/auth.js';

const router = express.Router();

// Todas las rutas son privadas
router.use(verificarToken);

router.post('/crear', validarTecnico, crearTecnico);
router.get('/', obtenerTecnicos);
router.get('/:id', obtenerTecnicoPorId);
router.put('/actualizar/:id', validarActualizarTecnico, actualizarTecnico);
router.delete('/eliminar/:id', eliminarTecnico);

export default router;
