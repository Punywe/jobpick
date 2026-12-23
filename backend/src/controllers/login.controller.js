import jwt from "jsonwebtoken";
import { pool } from "../config/db.js";
import { Verifypass } from "../utils/password.js";
import { insertAuditLog } from "../utils/insertLog.js";

export async function Login(req, res, next) {
    try {
        const { username, password } = req.body;

        // 1. ตรวจว่ากรอกครบไหม
        if (
            typeof username !== "string" ||
            !username.trim() ||
            typeof password !== "string" ||
            !password
        ) {
            return res.status(400).json({
                message: "กรุณากรอก username และ password ให้ครบถ้วน",
            });
        }

        // 2. ดึงข้อมูลผู้ใช้ (รวม password ที่ hash ไว้ใน DB)
        const sql = `
      SELECT user_id, username, password, email, avatar_name, role, user_status
      FROM users
      WHERE username = $1
    `;
        const result = await pool.query(sql, [username.trim()]);
        const user = result.rows[0];

        // 3. เทียบรหัสผ่านด้วย Verifypass (ใช้ข้อความกลางๆ ทั้งกรณีไม่เจอ user และรหัสไม่ตรง)
        const isMatch = user ? await Verifypass(password, user.password) : false;
        if (!user || !isMatch) {
            return res.status(401).json({
                message: "username หรือ password ไม่ถูกต้อง",
            });
        }

        // 4. เช็กสถานะบัญชี (ถ้ามีคอลัมน์ user_status)
        if (user.user_status && user.user_status !== "active") {
            return res.status(403).json({
                message: "บัญชีนี้ไม่สามารถเข้าใช้งานได้",
            });
        }

        // สร้าง JWT โดยใส่ข้อมูลที่จำเป็น (ไม่ใส่ password ลงไป)
        const token = jwt.sign(
            {
                user_id: user.user_id,
                username: user.username,
                role: user.role,
            },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN || "1d" }
        );

        await insertAuditLog({
            userId: user.user_id,
            actionLog: `ผู้ใช้ ID: ${user.user_id} (${user.username}) เข้าสู่ระบบ`,
        });
        
        // 5. ส่งข้อมูลกลับโดยไม่แนบ password
        return res.status(200).json({
            message: "เข้าสู่ระบบสำเร็จ",
            token,
            data: {
                user_id: user.user_id,
                username: user.username,
                email: user.email,
                avatar_name: user.avatar_name,
                role: user.role,
                user_status: user.user_status,
            },
        });
    } catch (err) {

        await insertAuditLog({
            userId: user.user_id,
            actionLog: `ผู้ใช้ ID: ${user.user_id} (${user.username}) เข้าสู่ระบบไม่สำเร็จ ${err.code || "ERR"}`,
        })
        
        next(err);
    }
}