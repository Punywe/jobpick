import { Router } from "express";
import usersRoutes from "./users.routes.js";
import login from "./login.routes.js"
import registerRoutes from "./register.routes.js";

const router = Router();

router.use("/users", usersRoutes);
router.use("/login",login);
router.use("/register", registerRoutes);

export default router;