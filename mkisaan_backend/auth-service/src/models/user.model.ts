import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true, trim: true },
    lastName:  { type: String, required: true, trim: true },
    email:     { type: String, required: true, unique: true, lowercase: true, trim: true },
    mobile:    { type: String, required: true, unique: true, trim: true },
    role:      { type: String, enum: ["farmer", "trader"], default: "farmer" },
    passwordHash: { type: String, required: true },
    verified:  { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);