import mongoose from 'mongoose';

const tecnicoSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: true,
        trim: true
    },
    apellido: {
        type: String,
        required: true,
        trim: true
    },
    cedula: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    fecha_nacimiento: {
        type: Date,
        required: true
    },
    genero: {
        type: String,
        required: true,
        enum: ['Masculino', 'Femenino', 'Otro']
    },
    direccion: {
        type: String,
        required: true,
        trim: true
    },
    telefono: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    }
}, {
    timestamps: true
});

const Tecnico = mongoose.model('Tecnico', tecnicoSchema);

export default Tecnico;
