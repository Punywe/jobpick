import { pool } from "../config/db.js";

export async function GetJob(req, res, next) {
  try {
    const userId = req.user?.user_id;

    if (!userId) {
      return res.status(401).json({
        message: "กรุณาเข้าสู่ระบบใหม่",
      });
    }

    const sql = `
      SELECT *
      FROM job
      ORDER BY job_create DESC, job_id DESC
      LIMIT $1
    `;

    const result = await pool.query(sql, [10]);

    return res.status(200).json({
      message: "ดึงรายการงานสำเร็จ",
      data: result.rows,
    });
  } catch (err) {
    next(err);
  }
}