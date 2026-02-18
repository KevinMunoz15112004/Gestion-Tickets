# Sistema de Gestion de Tickets de Asistencia Tecnica

Backend desarrollado en Node.js con Express y MongoDB para la gestion de tickets de asistencia tecnica.

## Caracteristicas

- Autenticacion con JWT
- CRUD completo de Tecnicos, Clientes y Tickets
- Validacion de datos con express-validator
- Encriptacion de contraseñas con bcrypt
- Arquitectura MVC
- Modulos ES

## Tecnologias

- Node.js
- Express.js
- MongoDB con Mongoose
- JWT (jsonwebtoken)
- bcrypt
- express-validator

## Instalacion

1. Clonar el repositorio

2. Instalar dependencias:
```bash
npm install
```

3. Configurar variables de entorno en el archivo `.env`:
```
PORT=3000
MONGODB_URI=mongodb://localhost:27017/gestion_tickets
JWT_SECRET=tu_clave_secreta_super_segura_cambiala_en_produccion
```

4. Asegurarse de tener MongoDB instalado y ejecutandose

5. Iniciar el servidor:
```bash
npm start
```

## Estructura del Proyecto

```
src/
├── config/
│   └── database.js          # Configuracion de MongoDB
├── controllers/
│   ├── authController.js    # Logica de autenticacion
│   ├── clienteController.js # Logica de clientes
│   ├── tecnicoController.js # Logica de tecnicos
│   └── ticketController.js  # Logica de tickets
├── middlewares/
│   └── auth.js              # Middleware de autenticacion JWT
├── models/
│   ├── Usuario.js           # Modelo de usuario
│   ├── Cliente.js           # Modelo de cliente
│   ├── Tecnico.js           # Modelo de tecnico
│   └── Ticket.js            # Modelo de ticket
├── routes/
│   ├── authRoutes.js        # Rutas de autenticacion
│   ├── clienteRoutes.js     # Rutas de clientes
│   ├── tecnicoRoutes.js     # Rutas de tecnicos
│   └── ticketRoutes.js      # Rutas de tickets
├── validators/
│   ├── authValidator.js     # Validaciones de autenticacion
│   ├── clienteValidator.js  # Validaciones de clientes
│   ├── tecnicoValidator.js  # Validaciones de tecnicos
│   └── ticketValidator.js   # Validaciones de tickets
├── app.js                   # Configuracion de Express y rutas
└── index.js                 # Punto de entrada del servidor
```

## Modelos de Datos

### Usuario
- nombre: String (requerido)
- apellido: String (requerido)
- email: String (requerido, unico)
- password: String (requerido, encriptado)

### Tecnico
- nombre: String (requerido)
- apellido: String (requerido)
- cedula: String (requerido, unico)
- fecha_nacimiento: Date (requerido)
- genero: String (requerido, valores: Masculino, Femenino, Otro)
- direccion: String (requerido)
- telefono: String (requerido)
- email: String (requerido, unico)

### Cliente
- cedula: String (requerido, unico)
- nombre: String (requerido)
- apellido: String (requerido)
- ciudad: String (requerido)
- email: String (requerido, unico)
- direccion: String (requerido)
- telefono: String (requerido)
- fecha_nacimiento: Date (requerido)
- dependencia: String (requerido)

### Ticket
- codigo: String (requerido, unico)
- descripcion: String (requerido)
- tecnico: ObjectId (referencia a Tecnico, requerido)
- cliente: ObjectId (referencia a Cliente, requerido)

## Endpoints de la API

### Autenticacion (Publicas)

#### Registrar Usuario
```
POST /api/auth/registro
Content-Type: application/json

{
  "nombre": "Juan",
  "apellido": "Perez",
  "email": "juan@example.com",
  "password": "password123"
}
```

#### Iniciar Sesion
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "juan@example.com",
  "password": "password123"
}
```

#### Obtener Perfil (Privada)
```
GET /api/auth/perfil
Authorization: Bearer <token>
```

### Tecnicos (Todas privadas - requieren token)

#### Crear Tecnico
```
POST /api/tecnicos
Authorization: Bearer <token>
Content-Type: application/json

{
  "nombre": "Maria",
  "apellido": "Garcia",
  "cedula": "1234567890",
  "fecha_nacimiento": "1990-05-15",
  "genero": "Femenino",
  "direccion": "Calle Principal 123",
  "telefono": "0991234567",
  "email": "maria@example.com"
}
```

#### Obtener Todos los Tecnicos
```
GET /api/tecnicos
Authorization: Bearer <token>
```

#### Obtener Tecnico por ID
```
GET /api/tecnicos/:id
Authorization: Bearer <token>
```

#### Actualizar Tecnico
```
PUT /api/tecnicos/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "telefono": "0999876543"
}
```

#### Eliminar Tecnico
```
DELETE /api/tecnicos/:id
Authorization: Bearer <token>
```

### Clientes (Todas privadas - requieren token)

#### Crear Cliente
```
POST /api/clientes
Authorization: Bearer <token>
Content-Type: application/json

{
  "cedula": "0987654321",
  "nombre": "Carlos",
  "apellido": "Lopez",
  "ciudad": "Quito",
  "email": "carlos@example.com",
  "direccion": "Av. Amazonas 456",
  "telefono": "0987654321",
  "fecha_nacimiento": "1985-08-20",
  "dependencia": "Ventas"
}
```

#### Obtener Todos los Clientes
```
GET /api/clientes
Authorization: Bearer <token>
```

#### Obtener Cliente por ID
```
GET /api/clientes/:id
Authorization: Bearer <token>
```

#### Actualizar Cliente
```
PUT /api/clientes/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "ciudad": "Guayaquil"
}
```

#### Eliminar Cliente
```
DELETE /api/clientes/:id
Authorization: Bearer <token>
```

### Tickets (Todas privadas - requieren token)

#### Crear Ticket
```
POST /api/tickets
Authorization: Bearer <token>
Content-Type: application/json

{
  "codigo": "TICKET-001",
  "descripcion": "Problema con la impresora que no imprime documentos",
  "tecnico": "60d5ec49f1b2c8b1f8c8e8a1",
  "cliente": "60d5ec49f1b2c8b1f8c8e8a2"
}
```

#### Obtener Todos los Tickets
```
GET /api/tickets
Authorization: Bearer <token>
```

#### Obtener Ticket por ID
```
GET /api/tickets/:id
Authorization: Bearer <token>
```

#### Actualizar Ticket
```
PUT /api/tickets/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "descripcion": "Problema resuelto, impresora funcionando correctamente"
}
```

#### Eliminar Ticket
```
DELETE /api/tickets/:id
Authorization: Bearer <token>
```

## Validaciones

- Todos los campos requeridos son validados
- Los emails deben tener formato valido
- Las contraseñas deben tener minimo 6 caracteres
- Las cedulas deben tener minimo 6 caracteres
- Las descripciones de tickets deben tener minimo 10 caracteres
- Las fechas deben estar en formato ISO8601 (YYYY-MM-DD)
- El genero debe ser: Masculino, Femenino u Otro
- Los IDs de tecnico y cliente en tickets deben ser ObjectId validos de MongoDB

## Manejo de Errores

El sistema maneja los siguientes codigos de error:

- **400 Bad Request**: Errores de validacion o datos duplicados
- **401 Unauthorized**: No autenticado o token invalido
- **404 Not Found**: Recurso no encontrado
- **500 Internal Server Error**: Errores del servidor

## Seguridad

- Las contraseñas se encriptan con bcrypt antes de guardarlas
- Los tokens JWT tienen una expiracion de 7 dias
- Las rutas privadas requieren autenticacion valida
- Se validan todos los datos de entrada con express-validator

## Notas

- El sistema usa Modulos ES (import/export)
- No se incluyen datos de prueba
- MongoDB debe estar ejecutandose antes de iniciar el servidor
- Recordar cambiar JWT_SECRET en produccion
