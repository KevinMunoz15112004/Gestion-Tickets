import express from 'express';
import { 
    crearCliente, 
    obtenerClientes, 
    obtenerClientePorId, 
    actualizarCliente, 
    eliminarCliente 
} from '../controllers/clienteController.js';
import { validarCliente, validarActualizarCliente } from '../validators/clienteValidator.js';
import { verificarToken } from '../middlewares/auth.js';

const router = express.Router();

// Todas las rutas son privadas
router.use(verificarToken);

router.post('/crear', validarCliente, crearCliente);
router.get('/', obtenerClientes);
router.get('/:id', obtenerClientePorId);
router.put('/actualizar/:id', validarActualizarCliente, actualizarCliente);
router.delete('/eliminar/:id', eliminarCliente);

export default router;
