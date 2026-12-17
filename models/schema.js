// Import the package
import mongoose from "mongoose";

const usermodel = new mongoose.Schema({
    name: {type: String, required: true},
    email: {type: String, required: true, unique: true},
    password: {type: String, required: true},
    role: {type: String, required: true, enum: ["admin", "student"], default: "student"}
})

export const User = mongoose.model("users", usermodel);
