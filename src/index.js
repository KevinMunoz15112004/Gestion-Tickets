import dotenv from 'dotenv';
import app from './app.js';
import { conectarDB } from './config/database.js';

// Configurar variables de entorno
dotenv.config();

// Puerto del servidor
const PORT = process.env.PORT || 3000;

// Conectar a la base de datos e iniciar el servidor
const iniciarServidor = async () => {
    try {
        await conectarDB();
        
        app.listen(PORT, () => {
            console.log(`Servidor ejecutándose en el puerto ${PORT}`);
        });
    } catch (error) {
        console.error('Error al iniciar el servidor:', error.message);
        process.exit(1);
    }
};

iniciarServidor();
