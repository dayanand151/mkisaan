import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import authRoutes from "./routes/auth.routes.ts";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4001;

mongoose
  .connect(process.env.MONGO_URI || "mongodb://localhost:27017/mkisaan_auth")
  .then(() => console.log("✅ MongoDB connected (auth-service)"))
  .catch((err) => console.error("MongoDB error:", err));

app.use("/api/auth", authRoutes);

app.get("/", (_, res) => res.send("Auth Service running"));

app.listen(PORT, () => console.log(`Auth Service: http://localhost:${PORT}`));