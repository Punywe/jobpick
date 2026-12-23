import { Router } from "express";
import { GetJob } from "../controllers/getJob.controller.js";
import { GetMyJob } from "../controllers/getMyJob.controller.js";
import { verifyToken } from "../middleware/verifyToken.js";

const router = Router();
router.get("/",verifyToken,GetJob);
router.get("/getmyjob",verifyToken,GetMyJob);

export default router;