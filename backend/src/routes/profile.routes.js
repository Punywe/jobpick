import { Router } from "express";
import { GetProfile } from "../controllers/getProfile.controller.js";
import { verifyToken } from "../middleware/verifyToken.js";

const router = Router();

router.get("/",verifyToken,GetProfile);

export default router;