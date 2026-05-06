import mongoose, { Schema } from "mongoose";

const orderSchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: "User" },

    items: [
      {
        product: { type: Schema.Types.ObjectId, ref: "Product" },
        seller: { type: Schema.Types.ObjectId, ref: "Seller" },
        quantity: Number,
        price: Number
      }
    ],

    shippingAddress: {
      address: String,
      city: String,
      postalCode: String,
      country: String
    },

    totalAmount: Number,

    paymentStatus: {
      type: String,
      enum: ["pending", "paid", "failed"],
      default: "pending"
    },

    orderStatus: {
      type: String,
      enum: ["pending", "shipped", "delivered", "cancelled"],
      default: "pending"
    }
  },
  { timestamps: true }
);

export default mongoose.model("Order", orderSchema);