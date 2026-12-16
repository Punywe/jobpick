import { Router } from "express";
import { verifyToken } from "../middleware/verifyToken.js";
import { InsertCategory } from "../controllers/insertCategory.controller.js";

const router = Router();
router.post("/",verifyToken,InsertCategory);

export default router;