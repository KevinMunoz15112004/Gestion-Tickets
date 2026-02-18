import express from 'express';
import cors from 'cors';
import authRoutes from './routes/authRoutes.js';
import tecnicoRoutes from './routes/tecnicoRoutes.js';
import clienteRoutes from './routes/clienteRoutes.js';
import ticketRoutes from './routes/ticketRoutes.js';

const app = express();

// Middleware para parsear JSON
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rutas de la API
app.use('/api/auth', authRoutes);
app.use('/api/tecnicos', tecnicoRoutes);
app.use('/api/clientes', clienteRoutes);
app.use('/api/tickets', ticketRoutes);

// Ruta raíz
app.get('/', (req, res) => {
    res.json({
        mensaje: 'API de Gestión de Tickets de Asistencia Técnica',
        version: '1.0.0',
        endpoints: {
            auth: '/api/auth',
            tecnicos: '/api/tecnicos',
            clientes: '/api/clientes',
            tickets: '/api/tickets'
        }
    });
});

// Manejo de rutas no encontradas
app.use((req, res) => {
    res.status(404).json({
        mensaje: 'Ruta no encontrada'
    });
});

export default app;
