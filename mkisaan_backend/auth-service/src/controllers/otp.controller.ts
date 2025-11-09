import type { Request, Response } from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import User from "../models/user.model.ts";
import crypto from "crypto";
import dotenv from "dotenv";

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET || "devsecret";
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "1d";

// In-memory OTP store for dev
const OTP_STORE = new Map<string, { otp: string; expiresAt: number; userId?: string }>();
const OTP_TTL_MS = 5 * 60 * 1000;

function genOtp() {
  return (Math.floor(1000 + Math.random() * 9000)).toString();
}

export async function requestOtp(req: Request, res: Response) {
  try {
    const { mobile, firstName, lastName, email, role, purpose } = req.body;
    if (!mobile || !purpose) return res.status(400).json({ message: "mobile and purpose required" });

    let user = await User.findOne({ mobile });

    if (purpose === "signup") {
      if (!firstName || !lastName || !email) {
        return res.status(400).json({ message: "firstName, lastName, email required for signup" });
      }
      if (!user) {
        const randomPassword = crypto.randomBytes(8).toString("hex");
        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(randomPassword, salt);
        user = await User.create({
          firstName,
          lastName,
          email: email.toLowerCase(),
          mobile,
          role: role === "trader" ? "trader" : "farmer",
          passwordHash,
          verified: false,
        });
      }
    } else {
      if (!user) return res.status(404).json({ message: "User not found for this mobile. Please signup first." });
    }

    const otp = genOtp();
    const expiresAt = Date.now() + OTP_TTL_MS;
    OTP_STORE.set(mobile, { otp, expiresAt, userId: user!._id.toString() });

    console.log(`[DEV-OTP] ${mobile} -> ${otp}`);
    return res.json({ message: "OTP generated (dev)", otp, expiresAt });
  } catch (err) {
    console.error("requestOtp error:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
}

export async function verifyOtp(req: Request, res: Response) {
  try {
    const { mobile, otp } = req.body;
    if (!mobile || !otp) return res.status(400).json({ message: "mobile and otp required" });

    const rec = OTP_STORE.get(mobile);
    if (!rec) return res.status(400).json({ message: "No OTP requested for this mobile" });
    if (Date.now() > rec.expiresAt) {
      OTP_STORE.delete(mobile);
      return res.status(400).json({ message: "OTP expired" });
    }
    if (rec.otp !== otp) return res.status(400).json({ message: "Invalid OTP" });

    const user = await User.findById(rec.userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    if (!user.verified) {
      user.verified = true;
      await user.save();
    }

    const token = jwt.sign({ id: user._id, email: user.email, role: user.role }, JWT_SECRET, {
      expiresIn: JWT_EXPIRES_IN,
    });

    OTP_STORE.delete(mobile);

    return res.json({
      message: "OTP verified",
      token,
      user: {
        id: user._id, firstName: user.firstName, lastName: user.lastName,
        email: user.email, mobile: user.mobile, role: user.role, verified: user.verified
      },
    });
  } catch (err) {
    console.error("verifyOtp error:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
}