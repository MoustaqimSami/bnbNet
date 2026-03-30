import mysql from "mysql2/promise";
import fs from "fs";

let sslConfig = undefined;
if (process.env.MYSQL_SSL_CA) {
  try {
    sslConfig = { ca: fs.readFileSync(process.env.MYSQL_SSL_CA) };
  } catch (err) {
    console.error("Failed to read SSL CA file:", err.message);
  }
}

export const connectDB = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  connectTimeout: 5000,
  ssl: sslConfig
});

