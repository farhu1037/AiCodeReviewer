import jwt from "jsonwebtoken";
import config from "../config/config.js";
import sessionModel from "../models/session.model.js";

const authenticate = async (req, res, next) => {
    try {
        const authHeader = req.headers?.authorization;

        if (!authHeader) {
            return res.status(401).json({ success: false, message: "Unauthorized" });
        }

        const token = authHeader.split(" ")[1];

        if (!token) {
            return res.status(401).json({ success: false, message: "Unauthorized" });
        }

        const decoded = jwt.verify(token, config.JWT_SECRET);

        if (decoded.sessionId) {
            const session = await sessionModel.findById(decoded.sessionId);
            if (!session || session.revoked) {
                return res.status(401).json({ success: false, message: "Session revoked or expired" });
            }
        }

        req.user = decoded;
        next();
    } catch (e) {
        return res.status(401).json({ success: false, message: "Unauthorized" });
    }
};

export default authenticate;