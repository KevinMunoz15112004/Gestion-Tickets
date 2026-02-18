import Cliente from '../models/Cliente.js';

export const crearCliente = async (req, res) => {
    try {
        const { cedula, nombre, apellido, ciudad, email, direccion, telefono, fecha_nacimiento, dependencia } = req.body;

        const clienteExistente = await Cliente.findOne({ $or: [{ cedula }, { email }] });
        if (clienteExistente) {
            return res.status(400).json({
                mensaje: 'Ya existe un cliente con esta cédula o email'
            });
        }

        const cliente = new Cliente({
            cedula,
            nombre,
            apellido,
            ciudad,
            email,
            direccion,
            telefono,
            fecha_nacimiento,
            dependencia
        });

        await cliente.save();

        res.status(201).json({
            mensaje: 'Cliente creado exitosamente',
            cliente
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({
                mensaje: 'Ya existe un cliente con esta cédula o email'
            });
        }
        res.status(500).json({
            mensaje: 'Error al crear el cliente',
            error: error.message
        });
    }
};

export const obtenerClientes = async (req, res) => {
    try {
        const clientes = await Cliente.find();
        res.status(200).json({
            mensaje: `Bienvenido - ${req.usuario.nombre} ${req.usuario.apellido}`,
            clientes
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al obtener los clientes',
            error: error.message
        });
    }
};

export const obtenerClientePorId = async (req, res) => {
    try {
        const cliente = await Cliente.findById(req.params.id);

        if (!cliente) {
            return res.status(404).json({
                mensaje: 'Cliente no encontrado'
            });
        }

        res.status(200).json({
            cliente
        });
    } catch (error) {
        if (error.kind === 'ObjectId') {
            return res.status(400).json({
                mensaje: 'ID de cliente inválido'
            });
        }
        res.status(500).json({
            mensaje: 'Error al obtener el cliente',
            error: error.message
        });
    }
};

export const actualizarCliente = async (req, res) => {
    try {
        const { cedula, nombre, apellido, ciudad, email, direccion, telefono, fecha_nacimiento, dependencia } = req.body;

        const cliente = await Cliente.findByIdAndUpdate(
            req.params.id,
            { cedula, nombre, apellido, ciudad, email, direccion, telefono, fecha_nacimiento, dependencia },
            { returnDocument: 'after', runValidators: true }
        );

        if (!cliente) {
            return res.status(404).json({
                mensaje: 'Cliente no encontrado'
            });
        }

        res.status(200).json({
            mensaje: 'Cliente actualizado exitosamente',
            cliente
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({
                mensaje: 'Ya existe un cliente con esta cédula o email'
            });
        }
        if (error.kind === 'ObjectId') {
            return res.status(400).json({
                mensaje: 'ID de cliente inválido'
            });
        }
        res.status(500).json({
            mensaje: 'Error al actualizar el cliente',
            error: error.message
        });
    }
};

export const eliminarCliente = async (req, res) => {
    try {
        const cliente = await Cliente.findByIdAndDelete(req.params.id);

        if (!cliente) {
            return res.status(404).json({
                mensaje: 'Cliente no encontrado'
            });
        }

        res.status(200).json({
            mensaje: 'Cliente eliminado exitosamente'
        });
    } catch (error) {
        if (error.kind === 'ObjectId') {
            return res.status(400).json({
                mensaje: 'ID de cliente inválido'
            });
        }
        res.status(500).json({
            mensaje: 'Error al eliminar el cliente',
            error: error.message
        });
    }
};
