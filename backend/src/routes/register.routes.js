import { Router } from "express";
import { checkUsername, regisUser } from "../controllers/register.controller.js";

const router = Router();


router.post("/check-username", checkUsername);
router.post("/", regisUser);

export default router;