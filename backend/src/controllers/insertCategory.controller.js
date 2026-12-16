import { pool } from "../config/db.js";

export async function insertCategory(req, res, next) {
  try {
    const { category_name } = req.body;

    if (typeof category_name !== "string" || !category_name.trim()) {
      return res.status(400).json({
        message: "กรุณากรอกหมวดหมู่งาน",
      });
    }

    const cleanName = category_name.trim();

    const sql = `
      INSERT INTO category (category_name)
      VALUES ($1)
      RETURNING *
    `;

    const result = await pool.query(sql, [cleanName]);

    return res.status(201).json({
      message: "เพิ่มหมวดหมู่งานสำเร็จ",
      data: result.rows[0],
    });
  } catch (err) {
    if (err.code === "23505") {
      return res.status(409).json({
        message: "มีหมวดหมู่งานนี้อยู่แล้ว",
      });
    }
    next(err);
  }
}