import express from "express";
import { register, login, logout, refresh, getUser, logoutAll } from "../controllers/auth.controller.js";
import authenticate from "../middlewares/auth.middleware.js";   

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/logout", logout);
router.get("/refresh", refresh)
router.get("/user", authenticate, getUser)
router.get("/logout-all", authenticate, logoutAll)

export default router;
