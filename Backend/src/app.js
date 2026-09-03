import express from "express";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/auth.routes.js";
import reviewRoutes from "./routes/review.routes.js";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";

const app = express();

// Security Headers
app.use(helmet());

// Global Rate Limiting to prevent DoS
const globalLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // Limit each IP to 100 requests per window
    standardHeaders: true,
    legacyHeaders: false,
    message: { success: false, message: "Too many requests, please try again later." }
});

// Strict Rate Limiting for Auth Endpoints
const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 20, // Limit each IP to 20 auth requests per 15 minutes
    standardHeaders: true,
    legacyHeaders: false,
    message: { success: false, message: "Too many authentication attempts, please try again later." }
});

app.use(globalLimiter);

// Payload size limiting to prevent buffer overflow/DoS
app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ limit: "2mb", extended: true }));
app.use(cookieParser());    

const allowedOrigin = process.env.CLIENT_URL || "http://localhost:3000";
app.use(cors({
    origin: allowedOrigin,
    credentials: true
}));

app.use("/api/auth", authLimiter, authRoutes);
app.use("/api/review", reviewRoutes);

export default app;