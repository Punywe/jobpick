import { pool } from "../config/db.js";

export async function insertAuditLog({ userId, actionLog }) {
  try {
    if (!userId || typeof actionLog !== "string" || !actionLog.trim()) {
      return false;
    }

    const sql = `
      INSERT INTO audits_log (user_id, log_detail)
      VALUES ($1, $2)
    `;

    await pool.query(sql, [userId, actionLog.trim()]);
    return true;
  } catch (err) {
    console.error("Failed to insert audit log:", err);
    return false;
  }
}