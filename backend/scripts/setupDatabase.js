const { Client } = require('pg');
require('dotenv').config();

const config = {
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: 'postgres' // Connect to default database
};

async function createDatabase() {
    const client = new Client(config);
    try {
        await client.connect();
        console.log('Connected to postgres database');

        const res = await client.query(`SELECT 1 FROM pg_database WHERE datname = '${process.env.DB_NAME}'`);

        if (res.rowCount === 0) {
            console.log(`Database ${process.env.DB_NAME} not found. Creating...`);
            // FORCE create database cannot be run in a transaction block usually, but here we are in auto-commit mode default
            await client.query(`CREATE DATABASE "${process.env.DB_NAME}"`);
            console.log(`✅ Database ${process.env.DB_NAME} created successfully.`);
        } else {
            console.log(`ℹ️ Database ${process.env.DB_NAME} already exists.`);
        }
    } catch (err) {
        console.error('❌ Error creating database:', err);
        process.exit(1);
    } finally {
        await client.end();
    }
}

createDatabase();
