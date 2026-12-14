import { Pool } from "pg";

// One connection pool for the whole backend.
// DATABASE_URL example: postgres://dukaan:dukaan@localhost:5432/dukaan
export const pool = new Pool({ connectionString: process.env.DATABASE_URL });

// Tiny helper: run one query, always get the rows back.
export async function q(sql, params = []) {
  const result = await pool.query(sql, params);
  return result.rows;
}

// Run several queries as one all-or-nothing transaction.
//   await tx(async (run) => { const rows = await run(sql, params); ... });
export async function tx(fn) {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const run = async (sql, params) => (await client.query(sql, params)).rows;
    const result = await fn(run);
    await client.query("COMMIT");
    return result;
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
}
