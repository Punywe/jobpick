import { pool } from "../config/db.js";

export async function GetMyJob(req, res, next) {
  try {
    const userId = req.user?.user_id;

    if (!userId) {
      return res.status(401).json({
        message: "กรุณาเข้าสู่ระบบใหม่",
      });
    }

    const sql = `
      SELECT
        job.job_id,
        job.job_create,
        job.job_name,
        job.job_detail,
        job.job_price,
        job.job_limit_days,
        category.category_name,
        type_job.type_job_name
      FROM job
      INNER JOIN category
        ON job.category_id = category.category_id
      INNER JOIN type_job
        ON job.type_job_id = type_job.type_job_id
      WHERE job.user_id = $1
      ORDER BY job.job_create DESC, job.job_id DESC
    `;

    const result = await pool.query(sql, [userId]);

    return res.status(200).json({
      message: "ดึงรายการงานของฉันสำเร็จ",
      data: result.rows,
    });
  } catch (err) {
    next(err);
  }
}