import pkg from "pg";
import dotenv from "dotenv";
dotenv.config();

const { Pool } = pkg;

export const pool = new Pool({
  user: process.env.PGUSER,
  host: process.env.PGHOST,
  database: process.env.PGDATABASE,
  password: process.env.PGPASSWORD,
  port: process.env.PGPORT,
});

// Test connection on startup
pool.connect()
  .then(c => { console.log("✅ Connected to Postgres"); c.release(); })
  .catch(err => console.error("❌ Postgres connection error:", err.message));
