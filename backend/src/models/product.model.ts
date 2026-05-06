import mongoose, { Schema } from "mongoose";
import type { IProduct } from "../types/product.interface.js";

const ProductSchema = new mongoose.Schema<IProduct>({
    name:{
        type:String,
        required:true,
    },
    description:{
        type:String,

    },
    price:{type:Number, required:true},
    seller:{type:Schema.Types.ObjectId, ref:"Seller"},
    stock:{type:Number, default:0},
    rating:{type:Number, default:0},
    numReviews:{type:Number, default:0},
    isApproved:{type:Boolean, default:false}
},
{
    timestamps:true
}
);


export default mongoose.model("Product", ProductSchema);