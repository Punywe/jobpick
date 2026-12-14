import { pool } from "../config/db.js";

export async function InsertJob(req, res, next) {
  try {
    // ดึงข้อมูลจาก req.user (ที่ได้จาก verifyToken middleware)
    const user_id = req.user?.user_id;

    if (!user_id) {
      return res.status(401).json({
        message: "ไม่พบข้อมูลผู้ใช้ กรุณาเข้าสู่ระบบใหม่",
      });
    }

    // (เสริม) เช็กใน DB อีกทีเผื่อบัญชีถูกลบหรือถูกระงับไปแล้ว
    const checkUser = await pool.query(
      "SELECT user_id, user_status FROM users WHERE user_id = $1",
      [user_id]
    );

    if (checkUser.rows.length === 0 || checkUser.rows[0].user_status !== "active") {
      return res.status(401).json({
        message: "บัญชีผู้ใช้ไม่ถูกต้องหรือถูกระงับ กรุณาเข้าสู่ระบบใหม่",
      });
    }
    // ... โค้ด INSERT ลงตาราง job ต่อตรงนี้ ...

    const {category, type_job, job_name, job_detail, job_price, job_limit_day} = req.body
  } catch (err) {
    next(err);
  }
}