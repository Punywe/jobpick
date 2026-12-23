import { pool } from "../config/db.js";
import { insertAuditLog } from "../utils/insertLog.js";

export async function InsertCategory(req, res, next) {
  let cleanName = "";
  let userID = null;

  try {
    userID = req.user?.user_id;

    if (!userID) {
      return res.status(401).json({
        message: "ไม่พบข้อมูลผู้ใช้ กรุณาเข้าสู่ระบบใหม่",
      });
    }

    const { category_name } = req.body;

    if (typeof category_name !== "string" || !category_name.trim()) {
      return res.status(400).json({
        message: "กรุณากรอกหมวดหมู่งาน",
      });
    }

    cleanName = category_name.trim();

    const sql = `
      INSERT INTO category (category_name)
      VALUES ($1)
      RETURNING *
    `;

    const result = await pool.query(sql, [cleanName]);

    await insertAuditLog({
      userId: userID,
      actionLog: `สร้างหมวดหมู่งาน: ${cleanName} สำเร็จ โดยผู้ใช้ ID: ${userID}`,
    });

    return res.status(201).json({
      message: "เพิ่มหมวดหมู่งานสำเร็จ",
      data: result.rows[0],
    });
  } catch (err) {
    if (err.code === "23505") {
      await insertAuditLog({
        userId: userID,
        actionLog: `สร้างหมวดหมู่งาน: ${cleanName} ไม่สำเร็จ (ชื่อซ้ำ) โดยผู้ใช้ ID: ${userID}`,
      });

      return res.status(409).json({
        message: "มีหมวดหมู่งานนี้อยู่แล้ว",
      });
    }

    if (userID) {
      await insertAuditLog({
        userId: userID,
        actionLog: `สร้างหมวดหมู่งาน: ${cleanName || "-"} ไม่สำเร็จ (ระบบขัดข้อง) โดยผู้ใช้ ID: ${userID}`,
      });
    }

    next(err);
  }
}