import { Router } from "express";
import {verifyToken} from "../middleware/verifyToken.js";
import {InsertJob} from "../controllers/insertjob.controller.js";

const router = Router();
router.post("/",verifyToken,InsertJob);

export default router;