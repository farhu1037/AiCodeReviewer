import mongoose from "mongoose";
const { Schema, model } = mongoose;

const userSchema = new Schema({
    username: {
        type: String,
        required: [true, "username is required"]
    },
    email: {
        type: String,
        required: [true, "email is required"]
    },
    password: {
        type: String,
        required: [true, "password is required"]
    },
    // profilePicture: {
    //     type: String,
    //     required: [true, "profilePicture is required"]
    // }
});

const userModel = model("Users", userSchema);

export default userModel;