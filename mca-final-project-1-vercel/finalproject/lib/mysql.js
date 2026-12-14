/**
 * Future MySQL adapter.
 * This module intentionally does not connect during the demo deployment.
 * Add MYSQL_HOST, MYSQL_PORT, MYSQL_DATABASE, MYSQL_USER and MYSQL_PASSWORD
 * to the Vercel project, then import this pool from API handlers when DB work begins.
 */
import mysql from 'mysql2/promise';

let pool;
export function getPool() {
  if (!process.env.MYSQL_HOST || !process.env.MYSQL_DATABASE || !process.env.MYSQL_USER) {
    throw new Error('MySQL is not configured. Set the MYSQL_* environment variables before enabling database features.');
  }
  if (!pool) {
    pool = mysql.createPool({
      host: process.env.MYSQL_HOST,
      port: Number(process.env.MYSQL_PORT || 3306),
      database: process.env.MYSQL_DATABASE,
      user: process.env.MYSQL_USER,
      password: process.env.MYSQL_PASSWORD || '',
      waitForConnections: true,
      connectionLimit: 5,
      queueLimit: 0,
      ssl: process.env.MYSQL_SSL === 'true' ? { rejectUnauthorized: true } : undefined
    });
  }
  return pool;
}
