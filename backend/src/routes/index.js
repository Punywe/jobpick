import { Router } from "express";
import usersRoutes from "./users.routes.js";

import registerRoutes from "./register.routes.js";

const router = Router();

router.use("/users", usersRoutes);

router.use("/register", registerRoutes);

export default router;