import { pool } from "../config/db.js";
import { findCategoryIdByName } from "../utils/mapCategory.js";
import { findTypeIdByName } from "../utils/mapTypeJob.js";
import { insertAuditLog } from "../utils/insertLog.js";

async function safeAuditLog(userId, actionLog) {
  if (!userId) return;
  try {
    await insertAuditLog({ userId, actionLog });
  } catch {
    // ไม่ให้การบันทึก log ล้มเหลวมาทับ response/error หลัก
  }
}

export async function InsertJob(req, res, next) {
  let userID = null;
  let cleanJobName = "-";

  try {
    userID = req.user?.user_id ?? null;

    if (!userID) {
      return res.status(401).json({
        message: "ไม่พบข้อมูลผู้ใช้ กรุณาเข้าสู่ระบบใหม่",
      });
    }

    const {
      category_name,
      type_job_name,
      job_name,
      job_detail,
      job_price,
      job_limit_day,
    } = req.body;

    if (typeof job_name === "string" && job_name.trim()) {
      cleanJobName = job_name.trim();
    }

    const data = {
      category_name,
      type_job_name,
      job_name,
      job_detail,
      job_price,
      job_limit_day,
    };

    const hasEmptyField = Object.values(data).some(
      (val) => val === undefined || val === null || String(val).trim() === ""
    );

    if (hasEmptyField) {
      await safeAuditLog(
        userID,
        `สร้างงานไม่สำเร็จ (ข้อมูลไม่ครบ): ${cleanJobName} โดยผู้ใช้ ID: ${userID}`
      );
      return res.status(400).json({
        message: "กรุณากรอกข้อมูลงานให้ครบถ้วน",
      });
    }

    const parsedPrice = Number(job_price);
    const parsedLimitDays = Number(job_limit_day);

    if (
      typeof job_price === "boolean" ||
      typeof job_limit_day === "boolean" ||
      !Number.isFinite(parsedPrice) ||
      parsedPrice < 0 ||
      !Number.isInteger(parsedLimitDays) ||
      parsedLimitDays <= 0
    ) {
      await safeAuditLog(
        userID,
        `สร้างงานไม่สำเร็จ (ราคา/จำนวนวันไม่ถูกต้อง): ${cleanJobName} โดยผู้ใช้ ID: ${userID}`
      );
      return res.status(400).json({
        message: "กรุณาระบุราคาและจำนวนวันให้ถูกต้อง",
      });
    }

    const category_id = await findCategoryIdByName(category_name);
    if (!category_id) {
      await safeAuditLog(
        userID,
        `สร้างงานไม่สำเร็จ (ไม่พบหมวดหมู่ ${category_name}): ${cleanJobName} โดยผู้ใช้ ID: ${userID}`
      );
      return res.status(400).json({
        message: "ไม่พบหมวดหมู่งานที่เลือก",
      });
    }

    const type_job_id = await findTypeIdByName(type_job_name);
    if (!type_job_id) {
      await safeAuditLog(
        userID,
        `สร้างงานไม่สำเร็จ (ไม่พบประเภทงาน ${type_job_name}): ${cleanJobName} โดยผู้ใช้ ID: ${userID}`
      );
      return res.status(400).json({
        message: "ไม่พบประเภทงานที่เลือก",
      });
    }

    const cleanJobDetail = String(job_detail).trim();

    const sql = `
      INSERT INTO job (
        category_id,
        type_job_id,
        user_id,
        job_name,
        job_detail,
        job_price,
        job_limit_days
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING *
    `;

    const result = await pool.query(sql, [
      category_id,
      type_job_id,
      userID,
      cleanJobName,
      cleanJobDetail,
      parsedPrice,
      parsedLimitDays,
    ]);

    await safeAuditLog(
      userID,
      `สร้างงานใหม่: ${cleanJobName} โดยผู้ใช้ ID: ${userID}`
    );

    return res.status(201).json({
      message: "เพิ่มงานสำเร็จ",
      data: result.rows[0],
    });
  } catch (err) {
    await safeAuditLog(
      userID,
      `สร้างงานไม่สำเร็จ (ระบบขัดข้อง ${err.code || "ERR"}): ${cleanJobName} โดยผู้ใช้ ID: ${userID}`
    );
    next(err);
  }
}