import { pool } from "../config/db.js";

export async function getJobs(req, res, next) {
  try {
    const result = await pool.query(`
      SELECT
        j.job_id,
        j.job_name,
        j.job_price,
        j.job_limit_days,
        j.job_create,
        c.category_name,
        t.type_job_name,
        u.username
      FROM job j
      LEFT JOIN category c ON j.category_id = c.category_id
      LEFT JOIN type_job t ON j.type_job_id = t.type_job_id
      LEFT JOIN users u ON j.user_id = u.user_id
      ORDER BY j.job_id DESC
    `);
    res.json({ data: result.rows });
  } catch (err) {
    next(err);
  }
}