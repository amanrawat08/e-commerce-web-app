import mongoose, { Mongoose } from "mongoose";
import type { ISeller } from "../types/seller.interface.js";
const sellerSchema = new mongoose.Schema<ISeller>({
  name: {
    type: String,
    required: true,
  },
  shopName: {
    type: String,
    required: true,
    unique: true,
  },
  isApproved: {
    type: Boolean,
    default: false,
  },
});

export default mongoose.model("Seller", sellerSchema);
