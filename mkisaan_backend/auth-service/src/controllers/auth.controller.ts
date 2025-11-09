import type { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/user.model.ts";
import crypto from "crypto";
import dotenv from "dotenv";

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET || "devsecret";
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "1d";

export async function signup(req: Request, res: Response) {
  try {
    const { firstName, lastName, email, mobile, role } = req.body;
    if (!firstName || !lastName || !email || !mobile) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const byEmail  = await User.findOne({ email: email.toLowerCase() });
    const byMobile = await User.findOne({ mobile });
    if (byEmail)  return res.status(400).json({ message: "Email already registered" });
    if (byMobile) return res.status(400).json({ message: "Mobile already registered" });

    const randomPassword = crypto.randomBytes(8).toString("hex");
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(randomPassword, salt);

    const user = await User.create({
      firstName,
      lastName,
      email: email.toLowerCase(),
      mobile,
      role: role === "trader" ? "trader" : "farmer",
      passwordHash,
      verified: false,
    });

    const token = jwt.sign({ id: user._id, email: user.email, role: user.role }, JWT_SECRET, {
      expiresIn: JWT_EXPIRES_IN,
    });

    return res.status(201).json({
      message: "Signup successful",
      user: {
        id: user._id, firstName, lastName, email: user.email, mobile, role: user.role, verified: user.verified
      },
      token,
    });
  } catch (err) {
    console.error("Signup error:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
}

export async function login(req: Request, res: Response) {
  try {
    const { emailOrMobile, password } = req.body;
    if (!emailOrMobile || !password) return res.status(400).json({ message: "Missing credentials" });

    const user = await User.findOne({
      $or: [{ email: emailOrMobile.toLowerCase() }, { mobile: emailOrMobile }],
    });
    if (!user) return res.status(404).json({ message: "User not found" });

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) return res.status(401).json({ message: "Invalid credentials" });

    const token = jwt.sign({ id: user._id, email: user.email, role: user.role }, JWT_SECRET, {
      expiresIn: JWT_EXPIRES_IN,
    });

    return res.json({
      message: "Login successful",
      token,
      user: {
        id: user._id, firstName: user.firstName, lastName: user.lastName,
        email: user.email, mobile: user.mobile, role: user.role, verified: user.verified
      },
    });
  } catch (err) {
    console.error("Login error:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
  
}