import mongoose from "mongoose"
import { Schema, model } from "mongoose"

const sessionSchema = new Schema({
    refreshTokenHash: {
        type: String,
        required: [true, "Refresh token is required"],
        unique: true
    },
    user: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    userAgent: {
        type: String,
        required: [true, "User agent is required"]
    },
    ip: {
        type: String,
        required: [true, "IP address is required"]
    },
    revoked: {
        type: Boolean,
        default: false
    }
})

const sessionModel = model("Session", sessionSchema);
export default sessionModel;