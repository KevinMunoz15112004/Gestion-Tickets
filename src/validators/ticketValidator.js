import { body, validationResult } from 'express-validator';

export const validarTicket = [
    body('codigo')
        .notEmpty().withMessage('El código es obligatorio')
        .trim(),
    body('descripcion')
        .notEmpty().withMessage('La descripción es obligatoria')
        .trim()
        .isLength({ min: 10 }).withMessage('La descripción debe tener al menos 10 caracteres'),
    body('tecnico')
        .notEmpty().withMessage('El técnico es obligatorio')
        .isMongoId().withMessage('El ID del técnico no es válido'),
    body('cliente')
        .notEmpty().withMessage('El cliente es obligatorio')
        .isMongoId().withMessage('El ID del cliente no es válido'),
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

export const validarActualizarTicket = [
    body('codigo')
        .optional()
        .trim(),
    body('descripcion')
        .optional()
        .trim()
        .isLength({ min: 10 }).withMessage('La descripción debe tener al menos 10 caracteres'),
    body('tecnico')
        .optional()
        .isMongoId().withMessage('El ID del técnico no es válido'),
    body('cliente')
        .optional()
        .isMongoId().withMessage('El ID del cliente no es válido'),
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
