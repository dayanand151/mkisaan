import express from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import { requireAuth } from "../middleware/auth.ts";
import { createProduct, listProducts, getProduct } from "../controllers/products.controller.ts";

const router = express.Router();

// ensure uploads dir
const uploadsDir = path.join(process.cwd(), "uploads");
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir);

// multer disk storage
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadsDir),
  filename: (_req, file, cb) => {
    const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname || "").toLowerCase();
    cb(null, unique + ext);
  }
});
const upload = multer({ storage });

// Routes
router.get("/", listProducts);        // public list for now
router.get("/:id", getProduct);       // public get
router.post("/", requireAuth, upload.array("images", 4), createProduct); // auth required

export default router;