require('dotenv').config()
const express =require('express')
const Sequelize = require('./db')
const PORT = process.env.PORT || 5000
const models = require('./models/models')
const cors = require('cors')
const fileUpload = require('express-fileupload')
const router = require('./routes/index')
const errorHandler = require('./middleware/ErrorHandlingMiddleware')
const path = require('path')

const app = express()
app.use(cors({
    origin: ['http://localhost:3000'],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE']
}))
app.use(express.json());
app.use(express.urlencoded({ extended: true }));  // Добавь эту строку
app.use(fileUpload());
app.use('/static', express.static(path.resolve(__dirname, 'static')));
app.use('/api', router);

//Обработка ошибок, конечный Middleware
app.use(errorHandler)

const start = async() => {
    try{
        Sequelize.authenticate()
        await Sequelize.sync()
        app.listen(PORT, () => console.log(`Сервер запустился на http://localhost:${PORT}`));
    }catch(e){
        console.error('Ошибка запуска сервера:', e);
    }
}

start()
