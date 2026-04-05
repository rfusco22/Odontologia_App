import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

export const db = mysql.createPool({
  host: process.env.DB_HOST || '66.45.253.54',
  user: process.env.DB_USER || 'prealcac_riccardo',
  password: process.env.DB_PASSWORD || '19Ric19car2.',
  database: process.env.DB_NAME || 'prealcac_odontologia',
});