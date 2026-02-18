import Tecnico from '../models/Tecnico.js';

export const crearTecnico = async (req, res) => {
    try {
        const { nombre, apellido, cedula, fecha_nacimiento, genero, direccion, telefono, email } = req.body;

        const tecnicoExistente = await Tecnico.findOne({ $or: [{ cedula }, { email }] });
        if (tecnicoExistente) {
            return res.status(400).json({
                mensaje: 'Ya existe un técnico con esta cédula o email'
            });
        }

        const tecnico = new Tecnico({
            nombre,
            apellido,
            cedula,
            fecha_nacimiento,
            genero,
            direccion,
            telefono,
            email
        });

        await tecnico.save();

        res.status(201).json({
            mensaje: 'Técnico creado exitosamente',
            tecnico
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({
                mensaje: 'Ya existe un técnico con esta cédula o email'
            });
        }
        res.status(500).json({
            mensaje: 'Error al crear el técnico',
            error: error.message
        });
    }
};

export const obtenerTecnicos = async (req, res) => {
    try {
        const tecnicos = await Tecnico.find();
        res.status(200).json({
            mensaje: `Bienvenido - ${req.usuario.nombre} ${req.usuario.apellido}`,
            tecnicos
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al obtener los técnicos',
            error: error.message
        });
    }
};

export const obtenerTecnicoPorId = async (req, res) => {
    try {
        const tecnico = await Tecnico.findById(req.params.id);

        if (!tecnico) {
            return res.status(404).json({
                mensaje: 'Técnico no encontrado'
            });
        }

        res.status(200).json({
            tecnico
        });
    } catch (error) {
        if (error.kind === 'ObjectId') {
            return res.status(400).json({
                mensaje: 'ID de técnico inválido'
            });
        }
        res.status(500).json({
            mensaje: 'Error al obtener el técnico',
            error: error.message
        });
    }
};

export const actualizarTecnico = async (req, res) => {
    try {
        const { nombre, apellido, cedula, fecha_nacimiento, genero, direccion, telefono, email } = req.body;

        const tecnico = await Tecnico.findByIdAndUpdate(
            req.params.id,
            { nombre, apellido, cedula, fecha_nacimiento, genero, direccion, telefono, email },
            { returnDocument: 'after', runValidators: true }
        );

        if (!tecnico) {
            return res.status(404).json({
                mensaje: 'Técnico no encontrado'
            });
        }

        res.status(200).json({
            mensaje: 'Técnico actualizado exitosamente',
            tecnico
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({
                mensaje: 'Ya existe un técnico con esta cédula o email'
            });
        }
        if (error.kind === 'ObjectId') {
            return res.status(400).json({
                mensaje: 'ID de técnico inválido'
            });
        }
        res.status(500).json({
            mensaje: 'Error al actualizar el técnico',
            error: error.message
        });
    }
};

export const eliminarTecnico = async (req, res) => {
    try {
        const tecnico = await Tecnico.findByIdAndDelete(req.params.id);

        if (!tecnico) {
            return res.status(404).json({
                mensaje: 'Técnico no encontrado'
            });
        }

        res.status(200).json({
            mensaje: 'Técnico eliminado exitosamente'
        });
    } catch (error) {
        if (error.kind === 'ObjectId') {
            return res.status(400).json({
                mensaje: 'ID de técnico inválido'
            });
        }
        res.status(500).json({
            mensaje: 'Error al eliminar el técnico',
            error: error.message
        });
    }
};
