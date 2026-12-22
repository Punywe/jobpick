import { pool } from "../config/db.js";

export async function findTypeIdByName(typeName) {
  if (typeof typeName !== "string" || !typeName.trim()) {
    return null;
  }

  const { rows } = await pool.query(
    "SELECT type_job_id FROM type_job WHERE type_job_name = $1",
    [typeName.trim()]
  );

  return rows[0]?.type_job_id ?? null;
}

export async function findTypeNameById(type_job_id) {
  const id = Number(type_job_id);

  if (!Number.isInteger(id) || id <= 0) {
    return null;
  }

  const { rows } = await pool.query(
    "SELECT type_job_name FROM type_job WHERE type_job_id = $1",
    [id]
  );

  return rows[0]?.type_job_name ?? null;
}