import Ticket from '../models/Ticket.js';
import Tecnico from '../models/Tecnico.js';
import Cliente from '../models/Cliente.js';

export const crearTicket = async (req, res) => {
    try {
        const { codigo, descripcion, tecnico, cliente } = req.body;

        const ticketExistente = await Ticket.findOne({ codigo });
        if (ticketExistente) {
            return res.status(400).json({
                mensaje: 'Ya existe un ticket con este código'
            });
        }

        const tecnicoExistente = await Tecnico.findById(tecnico);
        if (!tecnicoExistente) {
            return res.status(404).json({
                mensaje: 'El técnico especificado no existe'
            });
        }

        const clienteExistente = await Cliente.findById(cliente);
        if (!clienteExistente) {
            return res.status(404).json({
                mensaje: 'El cliente especificado no existe'
            });
        }

        const ticket = new Ticket({
            codigo,
            descripcion,
            tecnico,
            cliente
        });

        await ticket.save();

        const ticketCompleto = await Ticket.findById(ticket._id)
            .populate('tecnico')
            .populate('cliente');

        res.status(201).json({
            mensaje: 'Ticket creado exitosamente',
            ticket: ticketCompleto
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({
                mensaje: 'Ya existe un ticket con este código'
            });
        }
        res.status(500).json({
            mensaje: 'Error al crear el ticket',
            error: error.message
        });
    }
};

export const obtenerTickets = async (req, res) => {
    try {
        const tickets = await Ticket.find()
            .populate('tecnico')
            .populate('cliente');
        
        res.status(200).json({
            mensaje: `Bienvenido - ${req.usuario.nombre} ${req.usuario.apellido}`,
            tickets
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al obtener los tickets',
            error: error.message
        });
    }
};

export const obtenerTicketPorId = async (req, res) => {
    try {
        const ticket = await Ticket.findById(req.params.id)
            .populate('tecnico')
            .populate('cliente');

        if (!ticket) {
            return res.status(404).json({
                mensaje: 'Ticket no encontrado'
            });
        }

        res.status(200).json({
            ticket
        });
    } catch (error) {
        if (error.kind === 'ObjectId') {
            return res.status(400).json({
                mensaje: 'ID de ticket inválido'
            });
        }
        res.status(500).json({
            mensaje: 'Error al obtener el ticket',
            error: error.message
        });
    }
};

export const actualizarTicket = async (req, res) => {
    try {
        const { codigo, descripcion, tecnico, cliente } = req.body;

        if (tecnico) {
            const tecnicoExistente = await Tecnico.findById(tecnico);
            if (!tecnicoExistente) {
                return res.status(404).json({
                    mensaje: 'El técnico especificado no existe'
                });
            }
        }

        if (cliente) {
            const clienteExistente = await Cliente.findById(cliente);
            if (!clienteExistente) {
                return res.status(404).json({
                    mensaje: 'El cliente especificado no existe'
                });
            }
        }

        const ticket = await Ticket.findByIdAndUpdate(
            req.params.id,
            { codigo, descripcion, tecnico, cliente },
            { returnDocument: 'after', runValidators: true }
        ).populate('tecnico').populate('cliente');

        if (!ticket) {
            return res.status(404).json({
                mensaje: 'Ticket no encontrado'
            });
        }

        res.status(200).json({
            mensaje: 'Ticket actualizado exitosamente',
            ticket
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({
                mensaje: 'Ya existe un ticket con este código'
            });
        }
        if (error.kind === 'ObjectId') {
            return res.status(400).json({
                mensaje: 'ID inválido'
            });
        }
        res.status(500).json({
            mensaje: 'Error al actualizar el ticket',
            error: error.message
        });
    }
};

export const eliminarTicket = async (req, res) => {
    try {
        const ticket = await Ticket.findByIdAndDelete(req.params.id);

        if (!ticket) {
            return res.status(404).json({
                mensaje: 'Ticket no encontrado'
            });
        }

        res.status(200).json({
            mensaje: 'Ticket eliminado exitosamente'
        });
    } catch (error) {
        if (error.kind === 'ObjectId') {
            return res.status(400).json({
                mensaje: 'ID de ticket inválido'
            });
        }
        res.status(500).json({
            mensaje: 'Error al eliminar el ticket',
            error: error.message
        });
    }
};
