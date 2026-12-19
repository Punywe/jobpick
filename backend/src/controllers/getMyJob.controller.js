import { pool } from "../config/db";

export async function GetMyJob(req, res, next) {

    try {
        const userId = req.user?.user_id;

        if (!userId) {
            return res.status(401).json({
                message: "กรุณาเข้าสู่ระบบใหม่",
            });
        }

    } catch (err) {

    }

}

