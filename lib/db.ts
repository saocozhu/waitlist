import { Pool } from "pg";

declare global {
  // eslint-disable-next-line no-var
  var __saoco_pool: Pool | undefined;
}

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  // Keeping throw to surface missing config early in server envs.
  throw new Error("DATABASE_URL is not set");
}

const pool =
  global.__saoco_pool ||
  new Pool({
    connectionString,
    ssl: {
      rejectUnauthorized: false,
    },
  });

if (!global.__saoco_pool) {
  global.__saoco_pool = pool;
}

export async function ensureWaitlistTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS waitlist_entries (
      id SERIAL PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
  `);
}

export async function addEmail(email: string) {
  await ensureWaitlistTable();
  return pool.query(
    `INSERT INTO waitlist_entries(email)
     VALUES ($1)
     ON CONFLICT (email) DO NOTHING
     RETURNING id, email, created_at;`,
    [email]
  );
}

export { pool };

