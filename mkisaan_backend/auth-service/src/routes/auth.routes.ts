import express from "express";
import { signup, login } from "../controllers/auth.controller.ts";
import { requestOtp, verifyOtp } from "../controllers/otp.controller.ts";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);

router.post("/request-otp", requestOtp); // { mobile, purpose, ... }
router.post("/verify-otp", verifyOtp);   // { mobile, otp }

export default router;