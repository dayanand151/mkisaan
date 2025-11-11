import type { Response } from "express";
import Product from "../models/product.model.ts";
import type { AuthedRequest } from "../middleware/auth.ts";

export async function createProduct(req: AuthedRequest, res: Response) {
  try {
    const { title, description, price, unit, category } = req.body;
    if (!title || price === undefined) {
      return res.status(400).json({ message: "title and price are required" });
    }

    const files = (req.files as Express.Multer.File[]) || [];
    const imageUrls = files.map((f) => `/uploads/${f.filename}`);

    const product = await Product.create({
      title,
      description,
      price: Number(price),
      unit: unit || "kg",
      category: category || "general",
      images: imageUrls,
      ownerId: req.user!.id,
      ownerRole: req.user!.role || "farmer"
    });

    return res.status(201).json({ message: "created", product });
  } catch (err) {
    console.error("createProduct", err);
    return res.status(500).json({ message: "Internal error" });
  }
}

export async function listProducts(_req: AuthedRequest, res: Response) {
  try {
    const items = await Product.find().sort({ createdAt: -1 }).limit(100);
    return res.json({ items });
  } catch (err) {
    console.error("listProducts", err);
    return res.status(500).json({ message: "Internal error" });
  }
}

export async function getProduct(req: AuthedRequest, res: Response) {
  try {
    const p = await Product.findById(req.params.id);
    if (!p) return res.status(404).json({ message: "Not found" });
    return res.json({ product: p });
  } catch (err) {
    console.error("getProduct", err);
    return res.status(500).json({ message: "Internal error" });
  }
}