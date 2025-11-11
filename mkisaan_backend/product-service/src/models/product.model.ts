import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    price: { type: Number, required: true, min: 0 },
    unit: { type: String, default: "kg" }, // kg, ton, bag, etc.
    category: { type: String, default: "general" }, // grains, fruits, etc.
    images: [{ type: String }], // URLs like /uploads/filename.jpg
    ownerId: { type: String, required: true }, // from JWT
    ownerRole: { type: String, enum: ["farmer", "trader"], default: "farmer" }
  },
  { timestamps: true }
);

export default mongoose.model("Product", productSchema);