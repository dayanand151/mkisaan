import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import productsRoutes from "./routes/products.routes.ts";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// static serving for uploaded images
const uploadsDir = path.join(process.cwd(), "uploads");
app.use("/uploads", express.static(uploadsDir));

const PORT = process.env.PORT || 4002;
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/mkisaan_products";

mongoose
  .connect(MONGO_URI)
  .then(() => console.log("✅ MongoDB connected (product-service)"))
  .catch((e) => console.error("Mongo error:", e));

app.use("/api/products", productsRoutes);

app.get("/", (_, res) => res.send("Product Service running"));
app.listen(PORT, () => console.log(`🚀 Product Service: http://localhost:${PORT}`));