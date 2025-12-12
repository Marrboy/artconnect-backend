require('dotenv').config();
const { Sequelize } = require('sequelize');

// Inisialisasi Sequelize
const sequelize = new Sequelize(
    process.env.DB_NAME || 'artspace_db',
    process.env.DB_USER || 'postgres',
    process.env.DB_PASS || 'password',
    {
        host: process.env.DB_HOST || 'localhost',
        dialect: 'postgres',
        logging: false
    }
);

module.exports = sequelize;