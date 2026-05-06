import mongoose, { Schema } from "mongoose";

const reviewSchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: "User" },
    product: { type: Schema.Types.ObjectId, ref: "Product" },
    rating: Number,
    comment: String
  },
  { timestamps: true }
);

export default mongoose.model("Review", reviewSchema);