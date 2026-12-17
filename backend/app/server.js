import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import bcrypt from 'bcrypt';
import userRouter from './routes/UsersRoutes.js';
import housesRouter from './routes/HousesRoutes.js';
import sequelize from './config/database.js';
import { User, House } from './models/index.js';
//---------
const app = express();
dotenv.config();
//---------

app.set('port', process.env.PORT);
//---------

app.use(cors({
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
    credentials:true,
    allowedHeaders: ['Content-Type', 'Authorization']
}));
//---------

app.use((req, res, next) => {
    res.header('Cache-Control','no-store, no-cache, must-revalidate, proxy-ravalidate');
    res.header('Pragma','no-cache');
    res.header('Expires','0');
    next();
});
//---------

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
//---------

app.use('/auth',userRouter);
app.use('/users',userRouter);
app.use('/houses',housesRouter);
//---------

async function inicializarBaseDeDatos() {
  try {
    await sequelize.authenticate();
    console.log('Conexión con PostgreSQL establecida con éxito.');
    
    await sequelize.sync(); 
    console.log('¡La tabla de Usuarios ha sido creada con éxito!');

    const testUser = await User.findOne({ where: { email: 'juan@gmail.com' } });
    if (!testUser) {
    const hashedPassword = await bcrypt.hash('123456789', 10);
    await User.create({
    id: 12345678,
    name: 'Usuario Prueba',
    email: 'juan@gmail.com',
    password: hashedPassword,
    privilege: 'administrador',
    IsActive: true
  });
  console.log('Usuario de prueba creado:juan@gmail.com / 123456789');
    }


  } catch (error) {
    console.error('No se pudo conectar o crear la tabla:', error);
  }
}

inicializarBaseDeDatos();
//----------
app.listen(app.get('port'),() =>{
    console.log(`Servidor corriendo en el puerto ${app.get('port')}`);
});
