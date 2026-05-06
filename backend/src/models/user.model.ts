import mongoose from "mongoose";
import type { IUSer } from "../types/user.interface.js"; 

const userSchema = new mongoose.Schema<IUSer>(
  {
    name: { type: String, require: true },
    password: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    role: { type: String, enum: ["user", "admin", "seller"], default: "user" },
    isBlocked: { type: Boolean , default:false},
  },
  { timestamps: true },
);


export default mongoose.model("User", userSchema);