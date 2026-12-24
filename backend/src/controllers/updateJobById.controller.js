import { pool } from "../config/db";
import { isNumber } from "../utils/validators.js";
import { insertAuditLog } from "../utils/insertLog.js";

export async function UpdateJob(req, res, next) {
    try {
        const { job_id, category_id, type_job_id, job_name, job_detail, job_price, job_limit_days} = req.body;
        const userId = user?.user_id;
        
        if(!userId){
            res.status(401).json({
                message: "กรุณาเข้าสู่ระบบใหม่"
            })
        };



        const sql = `
        UPDATE job
        SET
            category_id = $1,
            type_job_id = $2,
            job_name = $3,
            job_detail = $4,
            job_price = $5,
            job_limit_days = $6
        WHERE job_id = $7 AND user_id = $8
        RETURNING *
        `;

        

    } catch (err) {
        next(err)
    }
}