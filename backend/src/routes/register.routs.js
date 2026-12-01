import { Router } from "express";
import { checkUsername } from "../controllers/register.controller.js";

const router = Router();

// ยิงไปที่ POST /api/users/check-username
router.post("/check-username", checkUsername);

export default router;