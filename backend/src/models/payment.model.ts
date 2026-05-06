import mongoose, { Schema } from "mongoose";

const paymentSchema = new Schema(
  {
    order: { type: Schema.Types.ObjectId, ref: "Order" },
    paymentId: String,
    amount: Number,
    status: String,
    method: String
  },
  { timestamps: true }
);

export default mongoose.model("Payment", paymentSchema);