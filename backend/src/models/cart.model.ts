import mongoose, { Schema } from "mongoose";

const cartSchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: "User" },
    items: [
      {
        product: { type: Schema.Types.ObjectId, ref: "Product" },
        quantity: Number
      }
    ]
  },
  { timestamps: true }
);

export default mongoose.model("Cart", cartSchema);