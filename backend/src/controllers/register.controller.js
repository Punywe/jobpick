import { pool } from "../config/db.js";
import { Hashpass } from "../utils/password.js";
import { insertAuditLog } from "../utils/insertLog.js";

export async function checkUsername(req, res, next) {
  try {
    // 1. ดึงค่า username ออกจาก req.body
    const { username } = req.body;

    // 2. เช็กก่อนว่าส่ง username มาไหม (กันค่าว่างหรือไม่ได้ส่งมา)
    if (!username || !username.trim()) {
      return res.status(400).json({
        message: "กรุณาระบุ username ก่อนตรวจสอบ",
      });
    }

    const cleanUsername = username.trim();

    // 3. สั่ง SQL ค้นหาในตาราง users โดยใช้ $1 และส่งค่าเป็น Array [cleanUsername]
    const sql = `
      SELECT user_id, username
      FROM users
      WHERE username = $1
    `;
    const result = await pool.query(sql, [cleanUsername]);

    // 4. ดูว่าเจอข้อมูลในฐานข้อมูลไหม (rows.length > 0 แปลว่ามีชื่อนี้อยู่แล้ว)
    if (result.rows.length > 0) {
      return res.status(409).json({
        available: false,
        message: "มีคนใช้ชื่อนี้แล้ว กรุณาเปลี่ยนชื่ออื่น",
      });
    }

    // 5. ถ้าไม่เจอเลย (rows.length === 0) แปลว่าชื่อนี้ว่าง ใช้ได้
    return res.status(200).json({
      available: true,
      message: "ชื่อนี้สามารถใช้งานได้",
    });
  } catch (err) {
    // หากเกิดข้อผิดพลาด เช่น DB หลุด หรือ SQL มีปัญหา ให้ส่งไปให้ Error Handler จัดการ
    next(err);
  }
}



export async function regisUser(req, res, next) {
  try {
    const { username, password, email, avatar_name, phone } = req.body;

    // 1. ตรวจสอบข้อมูลจำเป็น (Not Null ในตาราง users)
    if (
      typeof username !== "string" ||
      !username.trim() ||
      typeof password !== "string" ||
      !password ||
      typeof email !== "string" ||
      !email.trim()
    ) {
      return res.status(400).json({
        message: "กรุณากรอก username, password และ email ให้ครบถ้วน",
      });
    }

    const cleanUsername = username.trim();
    const cleanEmail = email.trim();
    const hashpassword = await Hashpass(password);

    // 2. เพิ่มข้อมูลผู้ใช้และคืนค่าแถวที่สร้าง (ไม่เอา password)
    const sql = `
      INSERT INTO users (username, password, email, avatar_name, phone)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING user_id, username, email, avatar_name, phone, create_at
    `;

    const result = await pool.query(sql, [
      cleanUsername,
      hashpassword,
      cleanEmail,
      typeof avatar_name === "string" && avatar_name.trim() ? avatar_name.trim() : null,
      typeof phone === "string" && phone.trim() ? phone.trim() : null,
    ]);

    const createdUser = result.rows[0];

    await insertAuditLog({
      userId: createdUser.user_id,
      actionLog: `สมัครสมาชิกใหม่: ผู้ใช้ ID ${createdUser.user_id} (${createdUser.username})`,
    });

    // 3. ส่งผลลัพธ์กลับไปพร้อมข้อมูลผู้ใช้ที่เพิ่งสร้าง (ไม่มี password)
    return res.status(201).json({
      message: "ลงทะเบียนสำเร็จ",
      data: createdUser,
    });
  } catch (err) {
    // 4. ดักจับกรณี username หรือ email ซ้ำ (รหัส Error 23505 ของ PostgreSQL)
    if (err.code === "23505") {
      return res.status(409).json({
        message: "username หรือ email นี้ถูกใช้งานแล้ว",
      });
    }
    next(err);
  }
}