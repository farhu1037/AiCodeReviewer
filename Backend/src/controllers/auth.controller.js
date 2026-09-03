import userModel from "../models/auth.model.js";
import sessionModel from "../models/session.model.js"
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import config from "../config/config.js";
import crypto from "crypto"

const isProduction = process.env.NODE_ENV === "production";

const COOKIE_OPTIONS = {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "strict" : "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
};


const register = async (req, res) => {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
        return res.status(400).json({ success: false, message: "Username, email, and password are required" });
    }

    const isUserRegistered = await userModel.findOne({
        $or: [{ email }, { username }]
    });

    if (isUserRegistered) {
        return res.status(409).json({ success: false, message: "User already registered" });
    }

    const hash = await bcrypt.hash(password, 10);

    const user = await userModel.create({
        username,
        email,
        password: hash
    });

    const refreshToken = jwt.sign({ id: user._id }, config.JWT_SECRET, { expiresIn: "7d" });

    const refreshTokenHash = crypto.createHash("sha256").update(refreshToken).digest("hex");    

    const session = await sessionModel.create({
        refreshTokenHash,
        user: user._id,
        userAgent: req.headers["user-agent"],
        ip: req.ip,
    })

    const accessToken = jwt.sign({ id: user._id, sessionId: session._id }, config.JWT_SECRET, { expiresIn: "15m" });

    res.cookie("refreshToken", refreshToken, COOKIE_OPTIONS);

    return res.status(201).json({
        success: true,
        message: "User registered successfully",
        user: { username: user.username, email: user.email },
        accessToken
    });
};

const login = async (req, res) => {
    const { email, username, password } = req.body;
    const identifier = email || username;

    if (!identifier || !password) {
        return res.status(400).json({ success: false, message: "Email or username and password are required" });
    }

    const user = await userModel.findOne({
        $or: [{ email: identifier }, { username: identifier }]
    });

    if (!user) {
        return res.status(401).json({ success: false, message: "Invalid credentials" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
        return res.status(401).json({ success: false, message: "Invalid credentials" });
    }

    const refreshToken = jwt.sign({ id: user._id }, config.JWT_SECRET, { expiresIn: "7d" });

    const refreshTokenHash = crypto.createHash("sha256").update(refreshToken).digest("hex");

    const session = await sessionModel.create({
        refreshTokenHash,
        user: user._id,
        userAgent: req.headers["user-agent"],
        ip: req.ip,
    });

    const accessToken = jwt.sign({ id: user._id, sessionId: session._id }, config.JWT_SECRET, { expiresIn: "15m" });

    res.cookie("refreshToken", refreshToken, COOKIE_OPTIONS);

    return res.status(200).json({
        success: true,
        message: "User logged in successfully",
        user: { username: user.username, email: user.email },
        accessToken
    });
};

const getUser = async (req, res) => {
    const user = await userModel.findById(req.user.id);
    if (!user) {
        return res.status(404).json({ success: false, message: "User not found" });
    }
    return res.status(200).json({
        success: true,
        user: { username: user.username, email: user.email }
    });
};

const refresh = async (req, res) => {
    const refreshToken = req.cookies?.refreshToken;

    if (!refreshToken) {
        return res.status(401).json({ success: false, message: "Refresh token is required" });
    }

    try {
        const decoded = jwt.verify(refreshToken, config.JWT_SECRET);

        const refreshTokenHash = crypto.createHash("sha256").update(refreshToken).digest("hex");

        const session = await sessionModel.findOne({
            refreshTokenHash,
            revoked: false
        })

        if (!session) {
            return res.status(401).json({ success: false, message: "Invalid token" });
        }   

        const accessToken = jwt.sign({ id: decoded.id, sessionId: session._id }, config.JWT_SECRET, { expiresIn: "15m" });
        
        const newRefreshToken = jwt.sign({ id: decoded.id }, config.JWT_SECRET, { expiresIn: "7d" });

        const newRefreshTokenHash = crypto.createHash("sha256").update(newRefreshToken).digest("hex");

        await session.updateOne({
            refreshTokenHash: newRefreshTokenHash,
            revoked: false
        })

        // sessionModel.refreshTokenHash = newRefreshTokenHash;
        // await sessionModel.save();  

        

        res.cookie("refreshToken", newRefreshToken, COOKIE_OPTIONS);

        return res.status(200).json({
            success: true,
            message: "Token rotated successfully",
            accessToken
        });
    } catch (e) {
        return res.status(401).json({ success: false, message: "Unauthorized or invalid refresh token" });
    }
};

const logout = async (req, res) => {
    const refreshToken = req.cookies?.refreshToken;

    if (!refreshToken) {
        return res.status(401).json({ success: false, message: "Refresh token is required" });
    }

    const refreshTokenHash = crypto.createHash("sha256").update(refreshToken).digest("hex");

    const session = await sessionModel.findOne({
        refreshTokenHash,
        revoked: false
    })

    if (!session) {
        return res.status(401).json({ success: false, message: "Invalid token" });
    }

    await session.updateOne({
        revoked: true
    })
    res.clearCookie("refreshToken", {
        httpOnly: true,
        secure: isProduction,
        sameSite: isProduction ? "strict" : "lax"
    });

    return res.status(200).json({
        success: true,
        message: "User logged out successfully"
    });
};

const logoutAll = async (req, res) => {
    const refreshToken = req.cookies?.refreshToken;

    if(!refreshToken){
        return res.status(401).json({ success: false, message: "Refresh token is required" });
    }

    try {
        const decoded = jwt.verify(refreshToken, config.JWT_SECRET); 

        await sessionModel.updateMany({
            user: decoded.id,
            revoked: false
        }, { $set: { revoked: true } });

        res.clearCookie("refreshToken", {
            httpOnly: true,
            secure: isProduction,
            sameSite: isProduction ? "strict" : "lax"
        });

    return res.status(200).json({
        success: true,
        message: "User logged out successfully"
    });

    } catch (e) {
        return res.status(401).json({ success: false, message: "Unauthorized or invalid refresh token" });
    }
}

export { register, login, refresh, logout, getUser, logoutAll };     