import express from 'express';
import { registrarUsuario, iniciarSesion, obtenerPerfil } from '../controllers/authController.js';
import { validarRegistro, validarLogin } from '../validators/authValidator.js';
import { verificarToken } from '../middlewares/auth.js';

const router = express.Router();

// Rutas públicas
router.post('/registro', validarRegistro, registrarUsuario);
router.post('/login', validarLogin, iniciarSesion);

// Rutas privadas
router.get('/perfil', verificarToken, obtenerPerfil);

export default router;
