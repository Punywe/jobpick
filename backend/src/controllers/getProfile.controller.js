import { pool } from "../config/db.js";

export async function GetProfile(req, res, next) {
  try {
    const userId = req.user?.user_id;

    if (!userId) {
      return res.status(401).json({
        message: "กรุณาเข้าสู่ระบบใหม่",
      });
    }

    const sql = `
      SELECT user_id, username, email, avatar_name, phone, role, user_status, create_at
      FROM users
      WHERE user_id = $1
    `;

    const result = await pool.query(sql, [userId]);

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "ไม่พบข้อมูลผู้ใช้",
      });
    }

    return res.status(200).json({
      message: "ดึงข้อมูลโปรไฟล์สำเร็จ",
      data: result.rows[0],
    });
  } catch (err) {
    next(err);
  }
}