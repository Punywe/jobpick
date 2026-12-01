import { Router } from "express";
import usersRoutes from "./users.routes.js";
import jobsRoutes from "./jobs.routes.js";
import registerRoutes from "./register.routs.js";

const router = Router();

router.use("/users", usersRoutes);
router.use("/jobs", jobsRoutes);
router.use("/register",registerRoutes);

export default router;