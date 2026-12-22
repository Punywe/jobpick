import { pool } from "../config/db";

export async function GetMyJob(req, res, next) {

    try {
        const userId = req.user?.user_id;

        if (!userId) {
            return res.status(401).json({
                message: "กรุณาเข้าสู่ระบบใหม่",
            });
        }

        const sql = `
            SELECT (category_id, type_job_id) 
            FROM job
            WHERE user_id = $1
        `;

        

    } catch (err) {
        next(err);
    }

}

