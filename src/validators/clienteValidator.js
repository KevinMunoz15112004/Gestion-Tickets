import { body, validationResult } from 'express-validator';

export const validarCliente = [
    body('cedula')
        .notEmpty().withMessage('La cédula es obligatoria')
        .trim()
        .isLength({ min: 6 }).withMessage('La cédula debe tener al menos 6 caracteres'),
    body('nombre')
        .notEmpty().withMessage('El nombre es obligatorio')
        .trim()
        .isLength({ min: 2 }).withMessage('El nombre debe tener al menos 2 caracteres'),
    body('apellido')
        .notEmpty().withMessage('El apellido es obligatorio')
        .trim()
        .isLength({ min: 2 }).withMessage('El apellido debe tener al menos 2 caracteres'),
    body('ciudad')
        .notEmpty().withMessage('La ciudad es obligatoria')
        .trim(),
    body('email')
        .notEmpty().withMessage('El email es obligatorio')
        .isEmail().withMessage('Debe proporcionar un email válido')
        .normalizeEmail(),
    body('direccion')
        .notEmpty().withMessage('La dirección es obligatoria')
        .trim(),
    body('telefono')
        .notEmpty().withMessage('El teléfono es obligatorio')
        .trim(),
    body('fecha_nacimiento')
        .notEmpty().withMessage('La fecha de nacimiento es obligatoria')
        .isISO8601().withMessage('Debe proporcionar una fecha válida (formato: YYYY-MM-DD)'),
    body('dependencia')
        .notEmpty().withMessage('La dependencia es obligatoria')
        .trim(),
    (req, res, next) => {
        const errores = validationResult(req);
        if (!errores.isEmpty()) {
            return res.status(400).json({
                mensaje: 'Errores de validación',
                errores: errores.array()
            });
        }
        next();
    }
];

export const validarActualizarCliente = [
    body('cedula')
        .optional()
        .trim()
        .isLength({ min: 6 }).withMessage('La cédula debe tener al menos 6 caracteres'),
    body('nombre')
        .optional()
        .trim()
        .isLength({ min: 2 }).withMessage('El nombre debe tener al menos 2 caracteres'),
    body('apellido')
        .optional()
        .trim()
        .isLength({ min: 2 }).withMessage('El apellido debe tener al menos 2 caracteres'),
    body('ciudad')
        .optional()
        .trim(),
    body('email')
        .optional()
        .isEmail().withMessage('Debe proporcionar un email válido')
        .normalizeEmail(),
    body('direccion')
        .optional()
        .trim(),
    body('telefono')
        .optional()
        .trim(),
    body('fecha_nacimiento')
        .optional()
        .isISO8601().withMessage('Debe proporcionar una fecha válida (formato: YYYY-MM-DD)'),
    body('dependencia')
        .optional()
        .trim(),
    (req, res, next) => {
        const errores = validationResult(req);
        if (!errores.isEmpty()) {
            return res.status(400).json({
                mensaje: 'Errores de validación',
                errores: errores.array()
            });
        }
        next();
    }
];
