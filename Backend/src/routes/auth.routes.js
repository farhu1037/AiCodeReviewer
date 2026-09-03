import express from "express";
import { register, login, logout, refresh, getUser, logoutAll } from "../controllers/auth.controller.js";
import authenticate from "../middlewares/auth.middleware.js";
import { registrationValidation, loginValidation } from "../middlewares/validation.middleware.js";

const router = express.Router();

router.post("/register", registrationValidation, register);
router.post("/login", loginValidation, login);
router.get("/logout", authenticate, logout);
router.get("/refresh", refresh);
router.get("/user", authenticate, getUser);
router.get("/logout-all", authenticate, logoutAll)

export default router;
