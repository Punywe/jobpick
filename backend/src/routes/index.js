import { Router } from "express";
import usersRoutes from "./users.routes.js";
import login from "./login.routes.js"
import registerRoutes from "./register.routes.js";
import insertjob from './insertjob.routes.js'
import insertCategory from './insertCategory.routes.js'
import getjob from './getJob.routes.js'
import profile from './profile.routes.js'

const router = Router();

router.use("/users", usersRoutes);
router.use("/login",login);
router.use("/register", registerRoutes);
router.use("/insertjob",insertjob);
router.use("/insertCategory",insertCategory);
router.use("/getjob",getjob);
router.use("/profile",profile);

export default router;