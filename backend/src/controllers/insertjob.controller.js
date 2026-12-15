import { pool } from "../config/db.js";

export async function InsertJob(req, res, next) {
  try {
    // 1. ดึงข้อมูลจาก req.user (ที่ได้จาก verifyToken middleware)
    const user_id = req.user?.user_id;

    if (!user_id) {
      return res.status(401).json({
        message: "ไม่พบข้อมูลผู้ใช้ กรุณาเข้าสู่ระบบใหม่",
      });
    }

    // 2. เช็กใน DB อีกทีเผื่อบัญชีถูกลบหรือถูกระงับไปแล้ว
    const checkUser = await pool.query(
      "SELECT user_id, user_status FROM users WHERE user_id = $1",
      [user_id]
    );

    if (
      checkUser.rows.length === 0 ||
      checkUser.rows[0].user_status !== "active"
    ) {
      return res.status(401).json({
        message: "บัญชีผู้ใช้ไม่ถูกต้องหรือถูกระงับ กรุณาเข้าสู่ระบบใหม่",
      });
    }

    // 3. รับและตรวจความครบถ้วนของข้อมูลงาน
    const {
      category,
      type_job,
      job_name,
      job_detail,
      job_price,
      job_limit_day,
    } = req.body;

    const data = {
      category,
      type_job,
      job_name,
      job_detail,
      job_price,
      job_limit_day,
    };

    const hasEmptyField = Object.values(data).some(
      (val) => val === undefined || val === null || String(val).trim() === ""
    );

    if (hasEmptyField) {
      return res.status(400).json({
        message: "กรุณากรอกข้อมูลงานให้ครบถ้วน",
      });
    }

    // 4. Map ชื่อหมวดหมู่ -> category_id
    const get_category_sql = `
      SELECT category_id
      FROM category
      WHERE category_name = $1
    `;
    const result_category = await pool.query(get_category_sql, [
      String(category).trim(),
    ]);

    if (result_category.rows.length === 0) {
      return res.status(400).json({
        message: "ไม่พบหมวดหมู่งานที่เลือก",
      });
    }

    // 5. Map ชื่อประเภทงาน -> type_job_id
    const get_type_job_sql = `
      SELECT type_job_id
      FROM type_job
      WHERE type_job_name = $1
    `;
    const result_type_job = await pool.query(get_type_job_sql, [
      String(type_job).trim(),
    ]);

    if (result_type_job.rows.length === 0) {
      return res.status(400).json({
        message: "ไม่พบประเภทงานที่เลือก",
      });
    }

    const category_id = result_category.rows[0].category_id;
    const type_job_id = result_type_job.rows[0].type_job_id;

    // 6. บันทึกข้อมูลงานลงตาราง job
    const sql = `
      INSERT INTO job (
        category_id,
        type_job_id,
        user_id,
        job_name,
        job_detail,
        job_price,
        job_limit_day
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING *
    `;

    const result = await pool.query(sql, [
      category_id,
      type_job_id,
      user_id,
      String(job_name).trim(),
      String(job_detail).trim(),
      Number(job_price),
      Number(job_limit_day),
    ]);

    return res.status(201).json({
      message: "เพิ่มงานสำเร็จ",
      data: result.rows[0],
    });
  } catch (err) {
    next(err);
  }
}