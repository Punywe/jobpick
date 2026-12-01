import { pool } from "../config/db.js";

export async function getUsers(req, res, next) {
  try {
    const result = await pool.query(
      "SELECT user_id, username, email, role, user_status, create_at FROM users ORDER BY user_id DESC"
    );
    res.json({ data: result.rows });
  } catch (err) {
    next(err);
  }
}