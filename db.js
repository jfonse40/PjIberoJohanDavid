const mysql = require('mysql2');
require('dotenv').config();

function readConfig(env) {
    return {
        host: env.DB_HOST,
        user: env.DB_USER,
        password: env.DB_PASSWORD,
        database: env.DB_NAME
    };
}

function onConnect(err) {
    if (err) {
        console.error('Error al conectar con la base de datos', err);
        return;
    }
    console.log('Conexion exitosa!!');
}

const connection = mysql.createConnection(readConfig(process.env));
connection.connect(onConnect);

module.exports = connection;
